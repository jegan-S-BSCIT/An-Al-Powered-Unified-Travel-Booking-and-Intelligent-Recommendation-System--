"""
==========================================================
  SANJAY TRAVEL HUB - Production Backend (Flask)
  AI-Powered Unified Travel Booking System
==========================================================
"""
from flask import Flask, jsonify, request, redirect
from datetime import datetime, timedelta
import os
import json
import uuid
import hashlib
import random
from dotenv import load_dotenv
import requests

load_dotenv()
FLASK_PORT = int(os.getenv('FLASK_PORT', 5001))

app = Flask(__name__, static_folder='.', static_url_path='', template_folder='.')

# =====================
# CORS
# =====================
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# =====================
# IN-MEMORY DATABASE
# =====================
DB = {
    'users': {},
    'bookings': {},
    'payments': {},
}

# Seed default admin user
default_user_id = 'USR_DEFAULT'
DB['users'][default_user_id] = {
    'id': default_user_id,
    'fullName': 'Sanjay Traveler',
    'email': 'sanjay@travel.com',
    'password': hashlib.sha256('password123'.encode()).hexdigest(),
    'phone': '+91 98765 43210',
    'role': 'user',
    'preferences': {'budget': 'medium', 'transport': 'flight'},
    'createdAt': datetime.now().isoformat()
}

# Seed some bookings for the default user
seed_bookings = [
    {
        'booking_id': 'BK20260101001',
        'userId': default_user_id,
        'transport_type': 'Flight',
        'operator': 'Air India',
        'source': 'Delhi',
        'destination': 'Mumbai',
        'journey_date': '2026-03-10',
        'booking_date': '2026-02-20',
        'departure_time': '10:00 AM',
        'arrival_time': '12:30 PM',
        'duration': '2h 30m',
        'seat_no': '12A',
        'price': 4500,
        'payment_status': 'Completed',
        'booking_status': 'Confirmed',
        'payment_method': 'UPI',
        'transaction_id': 'TXN20260220001'
    },
    {
        'booking_id': 'BK20260102002',
        'userId': default_user_id,
        'transport_type': 'Train',
        'operator': 'Indian Railways',
        'source': 'Mumbai',
        'destination': 'Goa',
        'journey_date': '2026-04-15',
        'booking_date': '2026-02-18',
        'departure_time': '06:00 AM',
        'arrival_time': '02:00 PM',
        'duration': '8h 00m',
        'seat_no': 'B2-45',
        'price': 1200,
        'payment_status': 'Completed',
        'booking_status': 'Completed',
        'payment_method': 'Card',
        'transaction_id': 'TXN20260218002'
    },
    {
        'booking_id': 'BK20260103003',
        'userId': default_user_id,
        'transport_type': 'Bus',
        'operator': 'Volvo Travels',
        'source': 'Chennai',
        'destination': 'Bangalore',
        'journey_date': '2026-05-20',
        'booking_date': '2026-02-15',
        'departure_time': '10:00 PM',
        'arrival_time': '06:00 AM',
        'duration': '8h 00m',
        'seat_no': '7',
        'price': 850,
        'payment_status': 'Completed',
        'booking_status': 'Confirmed',
        'payment_method': 'Wallet',
        'transaction_id': 'TXN20260215003'
    }
]
for b in seed_bookings:
    DB['bookings'][b['booking_id']] = b

# =====================
# TRANSPORT DATABASE (Rich Mock Data)
# =====================
TRANSPORT_DATA = {
    'flight': [
        {"id": "FL001", "type": "flight", "operator": "Air India", "flight_no": "AI-302", "from": "Mumbai", "to": "Delhi", "departure": "06:00 AM", "arrival": "08:15 AM", "duration": "2h 15m", "price": 3499, "rating": 4.5, "reviews": 2340, "class": "Economy", "stops": 0, "baggage": "15kg", "meals": True, "refundable": True},
        {"id": "FL002", "type": "flight", "operator": "IndiGo", "flight_no": "6E-1024", "from": "Mumbai", "to": "Delhi", "departure": "09:30 AM", "arrival": "11:45 AM", "duration": "2h 15m", "price": 2899, "rating": 4.3, "reviews": 4200, "class": "Economy", "stops": 0, "baggage": "15kg", "meals": False, "refundable": False},
        {"id": "FL003", "type": "flight", "operator": "Vistara", "flight_no": "UK-944", "from": "Mumbai", "to": "Delhi", "departure": "02:00 PM", "arrival": "04:15 PM", "duration": "2h 15m", "price": 4199, "rating": 4.7, "reviews": 1890, "class": "Economy", "stops": 0, "baggage": "20kg", "meals": True, "refundable": True},
        {"id": "FL004", "type": "flight", "operator": "SpiceJet", "flight_no": "SG-718", "from": "Mumbai", "to": "Delhi", "departure": "07:00 PM", "arrival": "09:20 PM", "duration": "2h 20m", "price": 2499, "rating": 4.0, "reviews": 3100, "class": "Economy", "stops": 0, "baggage": "15kg", "meals": False, "refundable": False},
        {"id": "FL005", "type": "flight", "operator": "Air India", "flight_no": "AI-680", "from": "Delhi", "to": "Goa", "departure": "08:00 AM", "arrival": "10:30 AM", "duration": "2h 30m", "price": 4999, "rating": 4.6, "reviews": 1560, "class": "Economy", "stops": 0, "baggage": "20kg", "meals": True, "refundable": True},
        {"id": "FL006", "type": "flight", "operator": "IndiGo", "flight_no": "6E-2102", "from": "Delhi", "to": "Goa", "departure": "12:30 PM", "arrival": "03:15 PM", "duration": "2h 45m", "price": 3599, "rating": 4.2, "reviews": 2890, "class": "Economy", "stops": 1, "baggage": "15kg", "meals": False, "refundable": False},
        {"id": "FL007", "type": "flight", "operator": "Vistara", "flight_no": "UK-810", "from": "Bangalore", "to": "Mumbai", "departure": "10:00 AM", "arrival": "11:45 AM", "duration": "1h 45m", "price": 3099, "rating": 4.8, "reviews": 2100, "class": "Economy", "stops": 0, "baggage": "20kg", "meals": True, "refundable": True},
        {"id": "FL008", "type": "flight", "operator": "SpiceJet", "flight_no": "SG-420", "from": "Bangalore", "to": "Mumbai", "departure": "06:30 PM", "arrival": "08:15 PM", "duration": "1h 45m", "price": 2199, "rating": 4.1, "reviews": 1800, "class": "Economy", "stops": 0, "baggage": "15kg", "meals": False, "refundable": False},
        {"id": "FL009", "type": "flight", "operator": "Air India", "flight_no": "AI-440", "from": "Chennai", "to": "Delhi", "departure": "07:00 AM", "arrival": "09:45 AM", "duration": "2h 45m", "price": 3799, "rating": 4.4, "reviews": 1200, "class": "Economy", "stops": 0, "baggage": "20kg", "meals": True, "refundable": True},
        {"id": "FL010", "type": "flight", "operator": "IndiGo", "flight_no": "6E-899", "from": "Hyderabad", "to": "Mumbai", "departure": "11:00 AM", "arrival": "12:30 PM", "duration": "1h 30m", "price": 2699, "rating": 4.3, "reviews": 3400, "class": "Economy", "stops": 0, "baggage": "15kg", "meals": False, "refundable": False},
    ],
    'train': [
        {"id": "TR001", "type": "train", "operator": "Indian Railways", "train_no":"12952 Rajdhani", "from": "Mumbai", "to": "Delhi", "departure": "04:00 PM", "arrival": "08:30 AM", "duration": "16h 30m", "price": 1899, "rating": 4.5, "reviews": 8900, "class": "3AC", "stops": 4, "pantry": True, "refundable": True},
        {"id": "TR002", "type": "train", "operator": "Indian Railways", "train_no":"12951 Rajdhani", "from": "Mumbai", "to": "Delhi", "departure": "05:00 PM", "arrival": "10:30 AM", "duration": "17h 30m", "price": 2499, "rating": 4.6, "reviews": 7200, "class": "2AC", "stops": 3, "pantry": True, "refundable": True},
        {"id": "TR003", "type": "train", "operator": "Indian Railways", "train_no":"12009 Shatabdi", "from": "Mumbai", "to": "Delhi", "departure": "06:00 AM", "arrival": "02:00 PM", "duration": "8h 00m", "price": 1299, "rating": 4.3, "reviews": 5600, "class": "CC", "stops": 2, "pantry": True, "refundable": True},
        {"id": "TR004", "type": "train", "operator": "Indian Railways", "train_no":"12431 Duronto", "from": "Delhi", "to": "Goa", "departure": "11:00 AM", "arrival": "05:00 AM", "duration": "18h 00m", "price": 2199, "rating": 4.4, "reviews": 3400, "class": "3AC", "stops": 0, "pantry": True, "refundable": True},
        {"id": "TR005", "type": "train", "operator": "Indian Railways", "train_no":"12627 Karnataka", "from": "Bangalore", "to": "Mumbai", "departure": "08:00 PM", "arrival": "12:30 PM", "duration": "16h 30m", "price": 1599, "rating": 4.2, "reviews": 6100, "class": "SL", "stops": 6, "pantry": True, "refundable": True},
        {"id": "TR006", "type": "train", "operator": "Indian Railways", "train_no":"12839 HowrahMail", "from": "Chennai", "to": "Delhi", "departure": "10:00 PM", "arrival": "06:00 AM", "duration": "32h 00m", "price": 1099, "rating": 4.0, "reviews": 4200, "class": "SL", "stops": 12, "pantry": True, "refundable": True},
    ],
    'bus': [
        {"id": "BU001", "type": "bus", "operator": "Volvo Travels", "from": "Mumbai", "to": "Delhi", "departure": "10:00 PM", "arrival": "02:00 PM", "duration": "16h 00m", "price": 1499, "rating": 4.3, "reviews": 3200, "class": "AC Sleeper", "stops": 3, "charging": True, "wifi": True, "refundable": False},
        {"id": "BU002", "type": "bus", "operator": "RedBus Premium", "from": "Mumbai", "to": "Delhi", "departure": "08:00 PM", "arrival": "12:00 PM", "duration": "16h 00m", "price": 999, "rating": 4.1, "reviews": 5600, "class": "Semi Sleeper", "stops": 5, "charging": True, "wifi": False, "refundable": False},
        {"id": "BU003", "type": "bus", "operator": "Orange Travels", "from": "Bangalore", "to": "Mumbai", "departure": "09:00 PM", "arrival": "09:00 AM", "duration": "12h 00m", "price": 899, "rating": 4.4, "reviews": 4100, "class": "AC Sleeper", "stops": 2, "charging": True, "wifi": True, "refundable": False},
        {"id": "BU004", "type": "bus", "operator": "SRS Travels", "from": "Chennai", "to": "Bangalore", "departure": "11:00 PM", "arrival": "05:00 AM", "duration": "6h 00m", "price": 599, "rating": 4.5, "reviews": 7800, "class": "AC Seater", "stops": 1, "charging": True, "wifi": False, "refundable": False},
        {"id": "BU005", "type": "bus", "operator": "KPN Travels", "from": "Delhi", "to": "Goa", "departure": "06:00 PM", "arrival": "10:00 AM", "duration": "16h 00m", "price": 1799, "rating": 4.2, "reviews": 2100, "class": "Multi Axle Volvo", "stops": 4, "charging": True, "wifi": True, "refundable": True},
    ],
    'ship': [
        {"id": "SH001", "type": "ship", "operator": "Coastal Cruises", "from": "Mumbai", "to": "Goa", "departure": "06:00 PM", "arrival": "06:00 AM", "duration": "12h 00m", "price": 2999, "rating": 4.7, "reviews": 890, "class": "Deluxe Cabin", "stops": 0, "meals": True, "entertainment": True, "refundable": True},
        {"id": "SH002", "type": "ship", "operator": "Lakshadweep Cruises", "from": "Kochi", "to": "Lakshadweep", "departure": "02:00 PM", "arrival": "08:00 AM", "duration": "18h 00m", "price": 5999, "rating": 4.8, "reviews": 560, "class": "Premium Cabin", "stops": 0, "meals": True, "entertainment": True, "refundable": True},
        {"id": "SH003", "type": "ship", "operator": "Andaman Ferry", "from": "Chennai", "to": "Port Blair", "departure": "04:00 PM", "arrival": "12:00 PM", "duration": "44h 00m", "price": 3499, "rating": 4.3, "reviews": 1200, "class": "Standard Cabin", "stops": 0, "meals": True, "entertainment": False, "refundable": True},
    ]
}

# =====================
# HELPER: Generate Token
# =====================
def generate_token(user_id):
    return f"sth_{user_id}_{uuid.uuid4().hex[:16]}"

def get_user_from_token():
    auth_header = request.headers.get('Authorization', '')
    if auth_header.startswith('Bearer '):
        token = auth_header[7:]
        for uid, user in DB['users'].items():
            if user.get('token') == token:
                return user
    return None

# =====================
# PAGE ROUTES
# =====================
@app.route('/')
def index():
    return app.send_static_file('index.html')

@app.route('/search')
def search():
    return app.send_static_file('search_results_&_filters.html')

@app.route('/booking')
def booking():
    return app.send_static_file('advancedbooking.html')

@app.route('/payment')
def payment_page():
    return app.send_static_file('payment_methods.html')

@app.route('/confirmation')
def confirmation():
    return app.send_static_file('bookingcomfirmation.html')

@app.route('/dashboard')
def dashboard():
    return app.send_static_file('user_central_dashboard.html')

@app.route('/profile')
def profile():
    return app.send_static_file('user_profile_&_history.html')

@app.route('/auth')
def auth():
    return app.send_static_file('user_authentication_screen.html')

@app.route('/trip-planner')
def trip_planner():
    return app.send_static_file('smart_trip_planning_hub.html')

@app.route('/traveler')
def traveler():
    return app.send_static_file('traveler_dashboard.html')

@app.route('/ai-assistant')
def ai_assistant():
    return app.send_static_file('assi.html')

# =====================
# AUTH API
# =====================
@app.route('/api/auth/register', methods=['POST'])
@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    full_name = data.get('fullName') or data.get('name', '')
    email = data.get('email', '')
    password = data.get('password', '')

    if not full_name or not email or not password:
        return jsonify({'success': False, 'message': 'All fields are required'}), 400

    # Check if email already exists
    for u in DB['users'].values():
        if u['email'] == email:
            return jsonify({'success': False, 'message': 'Email already registered'}), 400

    user_id = f"USR_{uuid.uuid4().hex[:8]}"
    hashed_pw = hashlib.sha256(password.encode()).hexdigest()
    token = generate_token(user_id)

    DB['users'][user_id] = {
        'id': user_id,
        'fullName': full_name,
        'email': email,
        'password': hashed_pw,
        'role': 'user',
        'phone': '',
        'preferences': {},
        'token': token,
        'createdAt': datetime.now().isoformat()
    }

    return jsonify({
        'success': True,
        'message': 'Registration successful',
        'token': token,
        'user': {
            'id': user_id,
            'email': email,
            'fullName': full_name
        }
    })

@app.route('/api/auth/login', methods=['POST'])
@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email', '')
    password = data.get('password', '')

    if not email or not password:
        return jsonify({'success': False, 'message': 'Email and password are required'}), 400

    hashed_pw = hashlib.sha256(password.encode()).hexdigest()

    for uid, user in DB['users'].items():
        if user['email'] == email and user['password'] == hashed_pw:
            token = generate_token(uid)
            user['token'] = token
            return jsonify({
                'success': True,
                'message': 'Login successful',
                'token': token,
                'user': {
                    'id': uid,
                    'email': user['email'],
                    'fullName': user['fullName']
                }
            })

    return jsonify({'success': False, 'message': 'Invalid email or password'}), 401

# =====================
# SEARCH API
# =====================
@app.route('/api/search', methods=['GET', 'POST'])
def search_trips():
    if request.method == 'POST':
        data = request.get_json() or {}
    else:
        data = request.args.to_dict()

    from_loc = (data.get('from') or data.get('source') or '').strip()
    to_loc = (data.get('to') or data.get('destination') or '').strip()
    transport_type = (data.get('type') or data.get('transportType') or '').strip().lower()
    date = data.get('date', '')
    max_price = int(data.get('maxPrice', 99999))
    min_rating = float(data.get('minRating', 0))
    sort_by = data.get('sortBy', 'price')  # price, rating, duration

    results = []

    # Collect from all types or specific type
    types_to_search = [transport_type] if transport_type and transport_type in TRANSPORT_DATA else list(TRANSPORT_DATA.keys())

    for t in types_to_search:
        for item in TRANSPORT_DATA.get(t, []):
            # Filter by location (flexible matching)
            if from_loc and from_loc.lower() not in item['from'].lower():
                continue
            if to_loc and to_loc.lower() not in item['to'].lower():
                continue
            if item['price'] > max_price:
                continue
            if item['rating'] < min_rating:
                continue
            result = {**item}
            # Add frontend-friendly aliases
            result['departureTime'] = item.get('departure', '')
            result['arrivalTime'] = item.get('arrival', '')
            result['name'] = item.get('operator', '')
            result['category'] = item.get('class', 'Standard')
            if date:
                result['date'] = date
            results.append(result)

    # If no location filter was provided, return all (but limit to avoid huge response)
    if not from_loc and not to_loc:
        results = []
        for t in types_to_search:
            for item in TRANSPORT_DATA.get(t, []):
                result = {**item}
                result['departureTime'] = item.get('departure', '')
                result['arrivalTime'] = item.get('arrival', '')
                result['name'] = item.get('operator', '')
                result['category'] = item.get('class', 'Standard')
                results.append(result)

    # Sort
    if sort_by == 'price':
        results.sort(key=lambda x: x['price'])
    elif sort_by == 'rating':
        results.sort(key=lambda x: x['rating'], reverse=True)

    return jsonify({
        'success': True,
        'count': len(results),
        'results': results,
        'filters': {
            'from': from_loc,
            'to': to_loc,
            'type': transport_type,
            'date': date,
            'maxPrice': max_price,
            'minRating': min_rating
        }
    })

@app.route('/api/transport/search', methods=['GET'])
def search_transport():
    return search_trips()

# =====================
# BOOKING API
# =====================
@app.route('/api/bookings', methods=['POST'])
def create_booking():
    data = request.get_json() or {}
    booking_id = f"BK{datetime.now().strftime('%Y%m%d%H%M%S')}{random.randint(100,999)}"

    user = AuthManager_get_user(data) 

    booking = {
        'booking_id': booking_id,
        'userId': data.get('userId', 'guest'),
        'transport_type': data.get('transportType', data.get('transport_type', 'Unknown')),
        'operator': data.get('operator', 'Unknown'),
        'source': data.get('source', data.get('from', '')),
        'destination': data.get('destination', data.get('to', '')),
        'journey_date': data.get('date', data.get('journey_date', '')),
        'booking_date': datetime.now().strftime('%Y-%m-%d'),
        'departure_time': data.get('departure', ''),
        'arrival_time': data.get('arrival', ''),
        'duration': data.get('duration', ''),
        'seat_no': data.get('seatNumber', data.get('seat_no', 'Auto')),
        'passengers': data.get('passengers', 1),
        'price': data.get('price', 0),
        'payment_status': 'Pending',
        'booking_status': 'Pending',
        'payment_method': '',
        'transaction_id': '',
        'passengerName': data.get('passengerName', ''),
        'passengerEmail': data.get('passengerEmail', ''),
    }

    DB['bookings'][booking_id] = booking

    return jsonify({
        'success': True,
        'booking_id': booking_id,
        'status': 'pending',
        'message': 'Booking created! Proceed to payment.',
        'booking': booking
    })

def AuthManager_get_user(data):
    """Helper to extract user from request data"""
    return data.get('userId', 'guest')

@app.route('/api/bookings/<booking_id>', methods=['GET'])
def get_booking(booking_id):
    booking = DB['bookings'].get(booking_id)
    if not booking:
        return jsonify({'success': False, 'message': 'Booking not found'}), 404
    return jsonify({'success': True, 'booking': booking})

@app.route('/api/bookings/<booking_id>/cancel', methods=['PUT'])
def cancel_booking(booking_id):
    booking = DB['bookings'].get(booking_id)
    if not booking:
        return jsonify({'success': False, 'message': 'Booking not found'}), 404
    if booking.get('booking_status') == 'Cancelled':
        return jsonify({'success': False, 'message': 'Booking is already cancelled'}), 400
    booking['booking_status'] = 'Cancelled'
    booking['payment_status'] = 'Refund Initiated'
    booking['cancelled_at'] = datetime.now().isoformat()
    return jsonify({
        'success': True,
        'message': f'Booking {booking_id} has been cancelled. Refund will be processed in 5-7 days.',
        'booking': booking
    })

@app.route('/api/users/<user_id>/change-password', methods=['POST'])
def change_password(user_id):
    data = request.get_json() or {}
    current_pw = data.get('currentPassword', '')
    new_pw = data.get('newPassword', '')
    user = DB['users'].get(user_id)
    if not user:
        return jsonify({'success': False, 'message': 'User not found'}), 404
    import hashlib
    current_hash = hashlib.sha256(current_pw.encode()).hexdigest()
    if user.get('password') != current_hash:
        return jsonify({'success': False, 'message': 'Current password is incorrect'}), 400
    user['password'] = hashlib.sha256(new_pw.encode()).hexdigest()
    return jsonify({'success': True, 'message': 'Password changed successfully'})

@app.route('/api/bookings/<booking_id>/receipt', methods=['GET'])
def download_receipt(booking_id):
    from flask import send_file
    import io
    booking = DB['bookings'].get(booking_id)
    if not booking:
        return jsonify({'success': False, 'message': 'Booking not found'}), 404

    try:
        from reportlab.lib.pagesizes import letter
        from reportlab.pdfgen import canvas
        buffer = io.BytesIO()
        p = canvas.Canvas(buffer, pagesize=letter)
        p.setFont("Helvetica-Bold", 18)
        p.drawString(50, 750, "Sanjay Travel Hub - Booking Receipt")
        p.setFont("Helvetica", 12)
        y = 720
        for key, label in [('booking_id','Booking ID'), ('transport_type','Transport'), ('operator','Operator'), ('source','From'), ('destination','To'), ('journey_date','Date'), ('seat_no','Seat'), ('price','Price (₹)'), ('payment_status','Payment'), ('booking_status','Status')]:
            p.drawString(50, y, f"{label}: {booking.get(key, '-')}")
            y -= 20
        p.setFont("Helvetica-Oblique", 10)
        p.drawString(50, y - 20, "This is a system-generated receipt - Sanjay Travel Hub")
        p.showPage()
        p.save()
        buffer.seek(0)
        return send_file(buffer, as_attachment=True, download_name=f"receipt_{booking_id}.pdf", mimetype='application/pdf')
    except ImportError:
        # Fallback: return text receipt
        receipt = f"""
        ================================
        SANJAY TRAVEL HUB - RECEIPT
        ================================
        Booking ID: {booking.get('booking_id')}
        Transport: {booking.get('transport_type')} - {booking.get('operator')}
        Route: {booking.get('source')} → {booking.get('destination')}
        Date: {booking.get('journey_date')}
        Seat: {booking.get('seat_no')}
        Price: ₹{booking.get('price')}
        Payment: {booking.get('payment_status')}
        Status: {booking.get('booking_status')}
        ================================
        """
        return receipt, 200, {'Content-Type': 'text/plain'}

# =====================
# SEAT AVAILABILITY API
# =====================
@app.route('/api/seats/<transport_id>', methods=['GET'])
def get_seats(transport_id):
    """Return seat layout and availability based on transport type"""
    # Find the transport in our data
    transport = None
    for t_type, items in TRANSPORT_DATA.items():
        for item in items:
            if item['id'] == transport_id:
                transport = item
                break
        if transport:
            break

    if not transport:
        return jsonify({'success': False, 'message': 'Transport not found'}), 404

    t_type = transport['type']
    random.seed(hash(transport_id) % 1000)  # Consistent random for same ID

    if t_type == 'bus':
        rows = 10
        cols = ['A', 'B', 'C', 'D']
        seats = []
        occupied_count = random.randint(5, 15)
        occupied = set()
        for _ in range(occupied_count):
            r = random.randint(1, rows)
            c = random.choice(cols)
            occupied.add(f"{r}{c}")
        for r in range(1, rows + 1):
            for c in cols:
                seat_id = f"{r}{c}"
                is_window = c in ['A', 'D']
                seats.append({
                    'id': seat_id,
                    'row': r,
                    'col': c,
                    'status': 'occupied' if seat_id in occupied else 'available',
                    'price': transport['price'] + (100 if is_window else 0),
                    'type': 'window' if is_window else 'aisle',
                    'label': f"Row {r} - {'Window' if is_window else 'Aisle'}"
                })
        return jsonify({
            'success': True,
            'transportId': transport_id,
            'transportType': 'bus',
            'layout': '2+2',
            'rows': rows,
            'columns': cols,
            'basePrice': transport['price'],
            'seats': seats,
            'operator': transport['operator'],
            'route': f"{transport['from']} → {transport['to']}",
            'aiTip': '🪟 Window seats (A, D) offer better comfort and views. Row 3-7 recommended for smooth ride.'
        })

    elif t_type == 'train':
        coach_type = transport.get('class', 'SL')
        berths = []
        berth_types = []

        if coach_type in ['SL', '3AC']:
            berth_types = ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper']
            compartments = 8
        elif coach_type == '2AC':
            berth_types = ['Lower', 'Upper', 'Side Lower', 'Side Upper']
            compartments = 6
        elif coach_type == 'CC':
            berth_types = ['Window', 'Middle', 'Aisle']
            compartments = 12
        else:
            berth_types = ['Lower', 'Middle', 'Upper']
            compartments = 8

        occupied_count = random.randint(8, compartments * len(berth_types) // 2)
        occupied = set()
        for _ in range(occupied_count):
            occupied.add(random.randint(1, compartments * len(berth_types)))

        seat_num = 0
        prices = {'Lower': 200, 'Middle': 0, 'Upper': -100, 'Side Lower': 100, 'Side Upper': -50, 'Window': 100, 'Aisle': 0}
        for comp in range(1, compartments + 1):
            for btype in berth_types:
                seat_num += 1
                seat_id = f"S{comp}-{str(seat_num).zfill(2)}"
                berths.append({
                    'id': seat_id,
                    'compartment': comp,
                    'berthType': btype,
                    'status': 'occupied' if seat_num in occupied else 'available',
                    'price': transport['price'] + prices.get(btype, 0),
                    'label': f"Compartment {comp} - {btype}"
                })

        return jsonify({
            'success': True,
            'transportId': transport_id,
            'transportType': 'train',
            'coachType': coach_type,
            'compartments': compartments,
            'berthTypes': berth_types,
            'basePrice': transport['price'],
            'seats': berths,
            'operator': transport['operator'],
            'trainNo': transport.get('train_no', ''),
            'route': f"{transport['from']} → {transport['to']}",
            'aiTip': '🛏️ Lower berths are best for seniors & families. Side Lower offers extra privacy. Book early for Lower berth!'
        })

    elif t_type == 'flight':
        rows_count = 30
        cols = ['A', 'B', 'C', 'D', 'E', 'F']
        seats = []
        occupied_count = random.randint(30, 100)
        occupied = set()
        for _ in range(occupied_count):
            r = random.randint(1, rows_count)
            c = random.choice(cols)
            occupied.add(f"{r}{c}")

        emergency_rows = [12, 13]
        extra_legroom_rows = [1, 2, 14]
        premium_rows = list(range(1, 6))

        for r in range(1, rows_count + 1):
            for c in cols:
                seat_id = f"{r}{c}"
                is_window = c in ['A', 'F']
                is_middle = c in ['B', 'E']
                is_emergency = r in emergency_rows
                is_extra_legroom = r in extra_legroom_rows
                is_premium = r in premium_rows
                surcharge = 0
                seat_type = 'aisle'
                if is_window: seat_type = 'window'
                elif is_middle: seat_type = 'middle'

                if is_premium: surcharge = 500
                elif is_extra_legroom: surcharge = 300
                elif is_emergency: surcharge = 200

                seats.append({
                    'id': seat_id,
                    'row': r,
                    'col': c,
                    'status': 'blocked' if is_emergency else ('occupied' if seat_id in occupied else 'available'),
                    'price': transport['price'] + surcharge,
                    'type': seat_type,
                    'premium': is_premium,
                    'extraLegroom': is_extra_legroom,
                    'emergency': is_emergency,
                    'surcharge': surcharge,
                    'label': f"Row {r}{c} - {'Premium' if is_premium else 'Extra Legroom' if is_extra_legroom else 'Emergency Exit' if is_emergency else 'Standard'}"
                })

        return jsonify({
            'success': True,
            'transportId': transport_id,
            'transportType': 'flight',
            'layout': '3+3',
            'rows': rows_count,
            'columns': cols,
            'basePrice': transport['price'],
            'seats': seats,
            'operator': transport['operator'],
            'flightNo': transport.get('flight_no', ''),
            'route': f"{transport['from']} → {transport['to']}",
            'aiTip': '✈️ Rows 12-13 are emergency exits (blocked). Rows 1-5 are premium (+₹500). Row 14 has extra legroom (+₹300). Window seats recommended for first-timers!'
        })

    elif t_type == 'ship':
        cabin_types = [
            {'id': 'standard', 'name': 'Standard Seat', 'price': transport['price'], 'available': random.randint(20, 50), 'total': 60, 'amenities': ['Basic seating', 'Shared restroom', 'Deck access'], 'icon': 'airline_seat_recline_normal'},
            {'id': 'cabin', 'name': 'Private Cabin', 'price': transport['price'] + 2000, 'available': random.randint(5, 15), 'total': 20, 'amenities': ['Private room', 'Attached bathroom', 'TV', 'Deck access'], 'icon': 'king_bed'},
            {'id': 'deluxe', 'name': 'Deluxe Suite', 'price': transport['price'] + 5000, 'available': random.randint(2, 8), 'total': 10, 'amenities': ['Luxury suite', 'Sea view', 'Mini bar', 'Room service', 'Priority boarding'], 'icon': 'villa'},
        ]
        return jsonify({
            'success': True,
            'transportId': transport_id,
            'transportType': 'ship',
            'cabinTypes': cabin_types,
            'basePrice': transport['price'],
            'operator': transport['operator'],
            'route': f"{transport['from']} → {transport['to']}",
            'aiTip': '🚢 Private Cabins offer the best value. Deluxe Suites include sea view and room service. Book Standard for budget travel.'
        })

    return jsonify({'success': False, 'message': 'Unknown transport type'}), 400

# =====================
# PAYMENT API
# =====================
@app.route('/api/payments', methods=['POST'])
def process_payment():
    data = request.get_json() or {}
    payment_method = data.get('method', 'unknown')
    amount = data.get('amount', 0)
    booking_id = data.get('bookingId', '')

    # Simulate success (90% success rate for realism)
    is_success = random.random() < 0.9

    transaction_id = f"TXN{datetime.now().strftime('%Y%m%d%H%M%S')}{random.randint(100,999)}"

    status = 'completed' if is_success else 'failed'

    payment_record = {
        'transaction_id': transaction_id,
        'booking_id': booking_id,
        'method': payment_method,
        'amount': amount,
        'currency': data.get('currency', 'INR'),
        'status': status,
        'timestamp': datetime.now().isoformat()
    }
    DB['payments'][transaction_id] = payment_record

    # Update booking status if payment succeeds
    if is_success and booking_id and booking_id in DB['bookings']:
        DB['bookings'][booking_id]['payment_status'] = 'Completed'
        DB['bookings'][booking_id]['booking_status'] = 'Confirmed'
        DB['bookings'][booking_id]['payment_method'] = payment_method
        DB['bookings'][booking_id]['transaction_id'] = transaction_id

    print(f"\n{'='*60}")
    print(f"PAYMENT {'SUCCESS' if is_success else 'FAILED'}")
    print(f"{'='*60}")
    print(f"Transaction ID: {transaction_id}")
    print(f"Booking ID: {booking_id}")
    print(f"Method: {payment_method.upper()}")
    print(f"Amount: ₹{amount}")
    print(f"{'='*60}\n")

    if is_success:
        return jsonify({
            'success': True,
            'status': 'completed',
            'transaction_id': transaction_id,
            'amount': amount,
            'method': payment_method,
            'message': f'Payment of ₹{amount} processed successfully!',
            'timestamp': datetime.now().isoformat()
        })
    else:
        return jsonify({
            'success': False,
            'status': 'failed',
            'transaction_id': transaction_id,
            'message': 'Payment declined by bank. Please try again.',
            'timestamp': datetime.now().isoformat()
        }), 402

# =====================
# USER PROFILE API
# =====================
@app.route('/api/users/<user_id>/profile', methods=['GET'])
def get_profile(user_id):
    user = DB['users'].get(user_id)
    if not user:
        # Return default profile for any user_id
        return jsonify({
            'success': True,
            'user': {
                'id': user_id,
                'fullName': 'Sanjay Traveler',
                'email': 'sanjay@travel.com',
                'phone': '+91 98765 43210',
                'role': 'user',
                'preferences': {}
            }
        })
    return jsonify({
        'success': True,
        'user': {
            'id': user['id'],
            'fullName': user['fullName'],
            'email': user['email'],
            'phone': user.get('phone', ''),
            'role': user.get('role', 'user'),
            'preferences': user.get('preferences', {})
        }
    })

@app.route('/api/users/<user_id>/profile', methods=['PUT'])
def update_profile(user_id):
    data = request.get_json() or {}
    user = DB['users'].get(user_id)
    if user:
        for key in ['fullName', 'phone', 'preferences']:
            if key in data:
                user[key] = data[key]
    return jsonify({'success': True, 'message': 'Profile updated successfully'})

@app.route('/api/users/<user_id>/bookings', methods=['GET'])
def get_user_bookings(user_id):
    user_bookings = [b for b in DB['bookings'].values() if b.get('userId') == user_id]
    if not user_bookings:
        # Return seeded bookings for any user  
        user_bookings = list(DB['bookings'].values())
    return jsonify({'success': True, 'bookings': user_bookings})

# =====================
# AI CHATBOT API
# =====================
AI_INTENTS = {
    'plan_trip': {
        'keywords': ['plan', 'itinerary', 'trip', 'vacation', 'holiday', 'tour', 'visit', 'travel to', 'journey'],
        'responses': [
            "🗺️ **Here's a smart trip plan for you!**\n\n📅 **Day 1:** Arrive at your destination, check into hotel, explore local area\n📅 **Day 2:** Visit major tourist attractions and landmarks\n📅 **Day 3:** Cultural experiences - local cuisine, markets, and museums\n📅 **Day 4:** Adventure activities or nature exploration\n📅 **Day 5:** Shopping, relaxation, and departure\n\n💡 **Pro Tip:** Book transport early for best prices on Sanjay Travel Hub!",
            "✈️ **Trip Planning Made Easy!**\n\nI'd recommend:\n1. 🏨 Book accommodation near city center\n2. 🚌 Use local transport for sightseeing\n3. 🍜 Try local street food for authentic experience\n4. 📸 Visit attractions early morning to avoid crowds\n5. 💰 Set a daily budget of ₹3000-5000\n\nShall I search for transport options?"
        ]
    },
    'suggest_food': {
        'keywords': ['food', 'eat', 'restaurant', 'cuisine', 'meal', 'dish', 'biryani', 'dosa', 'lunch', 'dinner', 'breakfast'],
        'responses': [
            "🍽️ **Top Food Recommendations:**\n\n🥘 **North India:** Butter Chicken, Chole Bhature, Paratha\n🍛 **South India:** Dosa, Idli Sambar, Hyderabadi Biryani\n🦐 **Coastal:** Fish Curry, Prawn Masala, Seafood Thali\n🍰 **Desserts:** Gulab Jamun, Rasgulla, Jalebi\n\n💡 **Budget Tip:** Street food costs ₹50-150, restaurants ₹300-800 per person.",
            "🍜 **Must-Try Regional Cuisines:**\n\n📍 **Delhi:** Paranthe Wali Gali, Chandni Chowk\n📍 **Mumbai:** Vada Pav at Ashok Vada Pav, Marine Drive\n📍 **Goa:** Fish Curry Rice at local tavernas\n📍 **Kerala:** Appam & Stew, Banana Chips\n📍 **Kolkata:** Kathi Rolls, Mishti Doi\n\nWant me to find restaurants near your destination?"
        ]
    },
    'suggest_hotel': {
        'keywords': ['hotel', 'stay', 'accommodation', 'hostel', 'resort', 'lodge', 'room', 'book room'],
        'responses': [
            "🏨 **Accommodation Options:**\n\n⭐ **Budget (₹500-1500/night):** OYO, Zostel, FabHotels\n⭐⭐ **Mid-Range (₹1500-4000/night):** Treebo, Lemon Tree\n⭐⭐⭐ **Premium (₹4000-8000/night):** ITC, Taj, Marriott\n⭐⭐⭐⭐ **Luxury (₹8000+/night):** Oberoi, Leela Palace\n\n💡 **Tip:** Book 2-3 weeks in advance for 20-30% savings!"
        ]
    },
    'transport_info': {
        'keywords': ['bus', 'train', 'flight', 'ship', 'ticket', 'book', 'fare', 'seat', 'price', 'schedule', 'timing'],
        'responses': [
            "🚆 **Transport Options on Sanjay Travel Hub:**\n\n✈️ **Flights:** 2-3hr travel, ₹2500-6000\n🚆 **Trains:** 8-18hr travel, ₹500-2500\n🚌 **Buses:** 6-16hr travel, ₹300-1800\n🚢 **Ships:** Coastal routes, ₹3000-6000\n\n🔍 **Search now** at our Search page for real-time availability and best prices!\n\n💡 Use the **AI Planner** for personalized route recommendations."
        ]
    },
    'greeting': {
        'keywords': ['hi', 'hello', 'hey', 'sup', 'good morning', 'good evening', 'namaste'],
        'responses': [
            "👋 **Hello, fellow traveler!**\n\nI'm your AI Travel Assistant at **Sanjay Travel Hub**! 🌍\n\nI can help you with:\n• 🗺️ **Trip Planning** - Complete itineraries\n• 🍽️ **Food Suggestions** - Local cuisines\n• 🏨 **Hotel Recommendations** - All budgets\n• 🚆 **Transport Info** - Buses, trains, flights, ships\n• 💡 **Travel Tips** - Budget saving advice\n\nWhat would you like to know?"
        ]
    },
    'budget': {
        'keywords': ['budget', 'cheap', 'affordable', 'cost', 'expense', 'save money', 'discount'],
        'responses': [
            "💰 **Budget Travel Tips:**\n\n1. 🎫 Book tickets **2-3 weeks early** for 20-40% savings\n2. 🚆 Choose **trains over flights** for budget routes\n3. 🏨 Stay in **hostels or budget hotels** (₹500-1000/night)\n4. 🍜 Eat at **local eateries** instead of restaurants\n5. 📱 Use **Sanjay Travel Hub** for price comparison\n6. 🎒 Travel during **off-season** for cheaper rates\n7. 👥 Book **group tickets** for additional discounts\n\n💡 Average daily budget: ₹2000-3000 for a comfortable trip!"
        ]
    }
}

def detect_intent(message):
    message_lower = message.lower()
    for intent, config in AI_INTENTS.items():
        for keyword in config['keywords']:
            if keyword in message_lower:
                return intent
    return 'general'

@app.route('/api/chat', methods=['POST'])
def chat_ai():
    data = request.get_json() or {}
    user_message = data.get('message', '')
    
    if not user_message:
        return jsonify({'success': False, 'message': 'Message is required'}), 400

    # Try OpenAI/Perplexity API first
    openai_key = os.getenv('OPENAI_API_KEY', '')
    if openai_key and not openai_key.startswith('sk-proj-a9bG'):  # Skip default/invalid keys
        try:
            headers = {
                'Authorization': f'Bearer {openai_key}',
                'Content-Type': 'application/json'
            }
            payload = {
                'model': 'gpt-3.5-turbo',
                'messages': [
                    {'role': 'system', 'content': 'You are a helpful AI travel assistant for Sanjay Travel Hub. Help users plan trips, suggest destinations, food, hotels, and transport options in India. Be friendly, use emojis, and provide practical advice. Format responses with markdown.'},
                    {'role': 'user', 'content': user_message}
                ],
                'max_tokens': 500
            }
            response = requests.post('https://api.openai.com/v1/chat/completions', json=payload, headers=headers, timeout=15)
            if response.status_code == 200:
                reply = response.json()['choices'][0]['message']['content']
                return jsonify({'success': True, 'reply': reply, 'source': 'openai'})
        except Exception:
            pass

    # Fallback: Intent-based response
    intent = detect_intent(user_message)
    
    if intent in AI_INTENTS:
        reply = random.choice(AI_INTENTS[intent]['responses'])
    else:
        reply = f"🤖 **Great question!**\n\nI understand you're asking about: *\"{user_message}\"*\n\nHere's what I can help with:\n\n• 🗺️ Type **\"plan trip to [city]\"** for trip planning\n• 🍽️ Type **\"food in [city]\"** for food recommendations\n• 🏨 Type **\"hotels in [city]\"** for accommodation\n• 🚆 Type **\"bus/train/flight from X to Y\"** for transport info\n• 💰 Type **\"budget tips\"** for saving money\n\nTry asking something specific and I'll give you detailed recommendations! 😊"

    return jsonify({
        'success': True,
        'reply': reply,
        'intent': intent,
        'source': 'intent_engine'
    })

# =====================
# RECOMMENDATIONS API
# =====================
@app.route('/api/recommendations', methods=['GET'])
def get_recommendations():
    recommendations = [
        {"id": 1, "destination": "Goa", "description": "Beach paradise with vibrant nightlife", "price": 4500, "rating": 4.8, "duration": "3-5 days", "image": "🏖️", "season": "Oct-Mar"},
        {"id": 2, "destination": "Manali", "description": "Snow-capped mountains and adventure sports", "price": 6000, "rating": 4.7, "duration": "4-6 days", "image": "🏔️", "season": "Dec-Feb"},
        {"id": 3, "destination": "Kerala", "description": "Backwaters, tea gardens, and Ayurveda", "price": 5500, "rating": 4.9, "duration": "5-7 days", "image": "🌴", "season": "Sep-Mar"},
        {"id": 4, "destination": "Rajasthan", "description": "Royal palaces and desert safaris", "price": 7000, "rating": 4.6, "duration": "5-8 days", "image": "🏰", "season": "Oct-Mar"},
        {"id": 5, "destination": "Andaman Islands", "description": "Crystal clear waters and scuba diving", "price": 8000, "rating": 4.8, "duration": "5-7 days", "image": "🏝️", "season": "Nov-Apr"},
    ]
    return jsonify({'success': True, 'recommendations': recommendations})

# =====================
# TRIP PLANNING API
# =====================
@app.route('/api/trip-plans', methods=['POST'])
def create_trip_plan():
    data = request.get_json() or {}
    destination = data.get('destination', 'Unknown')
    days = int(data.get('days', 5))
    budget = data.get('budget', 'medium')

    activities = {
        1: f'Arrival at {destination}, check-in, explore local area and evening market',
        2: 'Visit top tourist attractions and historical landmarks',
        3: 'Cultural immersion - local cuisine tour, museums, art galleries',
        4: 'Adventure day - outdoor activities, nature trails, or water sports',
        5: 'Shopping for souvenirs, relaxation at spa, departure preparation'
    }

    itinerary = []
    for day in range(1, days + 1):
        if day <= 5:
            itinerary.append({'day': day, 'activity': activities.get(day, 'Free day to explore')})
        else:
            itinerary.append({'day': day, 'activity': 'Extended exploration and relaxation'})

    return jsonify({
        'success': True,
        'plan_id': f"PLAN{datetime.now().strftime('%Y%m%d%H%M%S')}",
        'destination': destination,
        'itinerary': itinerary,
        'estimated_cost': days * (1500 if budget == 'low' else 3000 if budget == 'medium' else 6000),
        'duration_days': days,
        'tips': [
            f'Best time to visit {destination}: October to March',
            'Book transport 2-3 weeks in advance for best prices',
            'Carry sufficient cash for local markets and street food',
            'Download offline maps for navigation'
        ]
    })

# =====================
# HEALTH CHECK
# =====================
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'version': '3.0.0',
        'features': ['auth', 'search', 'booking', 'payment', 'ai_chat', 'trip_planner']
    })

# =====================
# ERROR HANDLERS
# =====================
@app.errorhandler(404)
def not_found(error):
    if request.path.startswith('/api/'):
        return jsonify({'success': False, 'error': 'API endpoint not found'}), 404
    return app.send_static_file('index.html')

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'success': False, 'error': 'Internal server error'}), 500

# =====================
# MAIN
# =====================
if __name__ == '__main__':
    print("=" * 60)
    print("  SANJAY TRAVEL HUB - AI-Powered Travel Booking v3.0")
    print("=" * 60)
    print(f"\n🚀 Server: http://localhost:{FLASK_PORT}")
    print(f"📚 Health: http://localhost:{FLASK_PORT}/api/health")
    print(f"🔑 Default Login: sanjay@travel.com / password123")
    print("\n" + "=" * 60)

    app.run(debug=True, host='0.0.0.0', port=FLASK_PORT)
