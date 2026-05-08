import os
import stripe

from datetime import timedelta
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity,
)
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

from models import db, User, WaitlistEntry, DemoBooking

load_dotenv()

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

# ── Config ───────────────────────────────────────────────────────────────────
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get(
    'DATABASE_URL', 'sqlite:///scriptpilot.db'
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'change-me-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=7)

stripe.api_key = os.environ.get('STRIPE_SECRET_KEY', '')

STRIPE_PRICE_IDS = {
    'pro': os.environ.get('STRIPE_PRICE_PRO', ''),
    'team': os.environ.get('STRIPE_PRICE_TEAM', ''),
}
STRIPE_WEBHOOK_SECRET = os.environ.get('STRIPE_WEBHOOK_SECRET', '')
APP_URL = os.environ.get('APP_URL', 'http://localhost:5000')

db.init_app(app)
JWTManager(app)

with app.app_context():
    db.create_all()


# ── Landing page ─────────────────────────────────────────────────────────────
@app.route('/')
def index():
    return send_from_directory('.', 'Script Pilot Landing.html')


# ── Waitlist ──────────────────────────────────────────────────────────────────
@app.route('/api/waitlist', methods=['POST'])
def waitlist_signup():
    data = request.get_json(silent=True) or {}
    email = (data.get('email') or '').strip().lower()
    if not email or '@' not in email:
        return jsonify(error='A valid email is required.'), 400
    if WaitlistEntry.query.filter_by(email=email).first():
        return jsonify(message="You're already on the waitlist!"), 200
    db.session.add(WaitlistEntry(email=email))
    db.session.commit()
    return jsonify(message="You're on the waitlist!"), 201


# ── Auth ──────────────────────────────────────────────────────────────────────
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json(silent=True) or {}
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''
    if not email or '@' not in email:
        return jsonify(error='A valid email is required.'), 400
    if len(password) < 8:
        return jsonify(error='Password must be at least 8 characters.'), 400
    if User.query.filter_by(email=email).first():
        return jsonify(error='That email is already registered.'), 409
    user = User(email=email, password_hash=generate_password_hash(password))
    db.session.add(user)
    db.session.commit()
    token = create_access_token(identity=user.id)
    return jsonify(token=token, user=user.to_dict()), 201


@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''
    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify(error='Invalid email or password.'), 401
    token = create_access_token(identity=user.id)
    return jsonify(token=token, user=user.to_dict())


@app.route('/api/auth/me', methods=['GET'])
@jwt_required()
def me():
    user = db.session.get(User, get_jwt_identity())
    if not user:
        return jsonify(error='User not found.'), 404
    return jsonify(user=user.to_dict())


# ── Demo booking ──────────────────────────────────────────────────────────────
@app.route('/api/demo', methods=['POST'])
def book_demo():
    data = request.get_json(silent=True) or {}
    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    company = (data.get('company') or '').strip()
    message = (data.get('message') or '').strip()
    if not name:
        return jsonify(error='Name is required.'), 400
    if not email or '@' not in email:
        return jsonify(error='A valid email is required.'), 400
    booking = DemoBooking(name=name, email=email, company=company, message=message)
    db.session.add(booking)
    db.session.commit()
    return jsonify(message="Demo booked! We'll be in touch within 24 hours.", id=booking.id), 201


# ── Stripe checkout ───────────────────────────────────────────────────────────
@app.route('/api/checkout', methods=['POST'])
@jwt_required()
def create_checkout():
    user = db.session.get(User, get_jwt_identity())
    if not user:
        return jsonify(error='User not found.'), 404

    data = request.get_json(silent=True) or {}
    plan = data.get('plan')
    if plan not in STRIPE_PRICE_IDS:
        return jsonify(error='Plan must be "pro" or "team".'), 400
    price_id = STRIPE_PRICE_IDS[plan]
    if not price_id:
        return jsonify(error='Stripe is not configured yet.'), 503

    if not user.stripe_customer_id:
        customer = stripe.Customer.create(
            email=user.email,
            metadata={'user_id': user.id},
        )
        user.stripe_customer_id = customer.id
        db.session.commit()

    session = stripe.checkout.Session.create(
        customer=user.stripe_customer_id,
        payment_method_types=['card'],
        mode='subscription',
        line_items=[{'price': price_id, 'quantity': 1}],
        success_url=f'{APP_URL}/?checkout=success',
        cancel_url=f'{APP_URL}/#pricing',
        metadata={'user_id': user.id, 'plan': plan},
    )
    return jsonify(url=session.url)


# ── Stripe webhook ────────────────────────────────────────────────────────────
@app.route('/api/webhooks/stripe', methods=['POST'])
def stripe_webhook():
    payload = request.get_data()
    sig = request.headers.get('Stripe-Signature', '')
    try:
        event = stripe.Webhook.construct_event(payload, sig, STRIPE_WEBHOOK_SECRET)
    except (ValueError, stripe.error.SignatureVerificationError):
        return jsonify(error='Invalid signature.'), 400

    etype = event['type']
    obj = event['data']['object']

    if etype == 'checkout.session.completed':
        _on_checkout_completed(obj)
    elif etype in ('customer.subscription.updated', 'customer.subscription.deleted'):
        _on_subscription_change(obj)

    return jsonify(ok=True)


def _on_checkout_completed(session):
    meta = session.get('metadata') or {}
    user_id = meta.get('user_id')
    plan = meta.get('plan', 'free')
    if not user_id:
        return
    user = db.session.get(User, int(user_id))
    if user:
        user.plan = plan
        user.stripe_subscription_id = session.get('subscription')
        db.session.commit()


def _on_subscription_change(subscription):
    customer_id = subscription.get('customer')
    user = User.query.filter_by(stripe_customer_id=customer_id).first()
    if not user:
        return
    if subscription.get('status') not in ('active', 'trialing'):
        user.plan = 'free'
        user.stripe_subscription_id = None
        db.session.commit()


if __name__ == '__main__':
    app.run(debug=True)
