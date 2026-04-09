from flask import Flask, render_template, jsonify, request
from datetime import datetime
import os
import json
from dotenv import load_dotenv
import requests
# import google.generativeai as genai
# (Gemini removed in favor of OpenAI)

# Load environment variables
load_dotenv()
# Flask port (use FLASK_PORT to avoid colliding with Node backend PORT)
FLASK_PORT = int(os.getenv('FLASK_PORT', 5001))

# Configure OpenAI API
# (Configured inside chat_ai function or globally if needed)
# genai.configure(api_key=os.getenv('GEMINI_API_KEY')) - REMOVED

app = Flask(__name__, 
    static_folder='.',
    static_url_path='',
    template_folder='.')

# Enable CORS manually
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# =====================
# AI Recommendation Engine
# =====================
class TravelRecommendationEngine:
    """AI-powered travel recommendations based on user preferences"""
    
    @staticmethod
    def get_recommendations(user_preferences):
        """Generate personalized travel recommendations"""
        recommendations = [
            {
                "id": 1,
                "destination": "Paris, France",
                "description": "Romantic getaway with stunning architecture",
                "price": 1200,
                "rating": 4.8,
                "duration": "7 days"
            },
            {
                "id": 2,
                "destination": "Tokyo, Japan",
                "description": "Modern city with rich cultural heritage",
                "price": 1500,
                "rating": 4.7,
                "duration": "10 days"
            },
            {
                "id": 3,
                "destination": "Bali, Indonesia",
                "description": "Tropical paradise with beautiful beaches",
                "price": 800,
                "rating": 4.9,
                "duration": "5 days"
            },
            {
                "id": 4,
                "destination": "New York, USA",
                "description": "The city that never sleeps",
                "price": 1000,
                "rating": 4.6,
                "duration": "5 days"
            },
            {
                "id": 5,
                "destination": "Barcelona, Spain",
                "description": "Beach vibes and architectural wonders",
                "price": 1100,
                "rating": 4.7,
                "duration": "6 days"
            }
        ]
        return recommendations

# =====================
# Routes - HTML Pages
# =====================
@app.route('/')
def index():
    """Landing page"""
    return app.send_static_file('index.html')

@app.route('/search')
def search():
    """Search results and filters page"""
    return app.send_static_file('search_results_&_filters.html')

@app.route('/booking')
def booking():
    """Advanced booking page"""
    return app.send_static_file('advancedbooking.html')

@app.route('/payment')
def payment():
    """Payment page"""
    return app.send_static_file('payment.html')

@app.route('/confirmation')
def confirmation():
    """Booking confirmation page"""
    return app.send_static_file('bookingcomfirmation.html')

@app.route('/dashboard')
def dashboard():
    """User central dashboard"""
    return app.send_static_file('user_central_dashboard.html')

@app.route('/profile')
def profile():
    """User profile and history"""
    return app.send_static_file('user_profile_&_history.html')

@app.route('/auth')
def auth():
    """User authentication"""
    return app.send_static_file('user_authentication_screen.html')

@app.route('/trip-planner')
def trip_planner():
    """Smart trip planning hub"""
    return app.send_static_file('smart_trip_planning_hub.html')

@app.route('/traveler')
def traveler():
    """Traveler dashboard"""
    return app.send_static_file('traveler_dashboard.html')

# =====================
# API Endpoints - AI Chat
# =====================
# =====================
# API Endpoints - AI Chat
# =====================
@app.route('/api/chat', methods=['POST'])
def chat_ai():
    """Forward chat requests to Node.js backend (Perplexity API)"""
    try:
        data = request.get_json()
        user_message = data.get('message', '')
        history = data.get('history', [])
        
        if not user_message:
            return jsonify({'success': False, 'message': 'Message is required'}), 400

        # Forward request to Node.js backend
        backend_url = 'http://localhost:5000/api/chat'  # Backend runs on 5000
        
        try:
            response = requests.post(
                backend_url,
                json={'message': user_message, 'history': history},
                timeout=30
            )
            
            if response.status_code == 200:
                return jsonify(response.json())
            else:
                backend_error = response.json()
                return jsonify({
                    'success': False,
                    'message': backend_error.get('message', 'AI service error'),
                    'reply': backend_error.get('message', 'AI service temporarily unavailable')
                }), response.status_code
                
        except requests.exceptions.ConnectionError:
            return jsonify({
                'success': False,
                'message': 'Backend service not running',
                'reply': '❌ Backend service is not running. Please ensure the Node.js server is started on port 5000.'
            }), 503
        except requests.exceptions.Timeout:
            return jsonify({
                'success': False,
                'message': 'Backend service timeout',
                'reply': '❌ Backend service is taking too long to respond. Please try again.'
            }), 504
            
    except Exception as e:
        print(f"Chat Error: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Chat service error',
            'reply': f"❌ An error occurred: {str(e)}"
        }), 500

# =====================
# API Endpoints - Recommendations
# =====================
@app.route('/api/recommendations', methods=['GET'])
def get_recommendations():
    """Get AI-powered travel recommendations"""
    preferences = request.args.to_dict()
    recommendations = TravelRecommendationEngine.get_recommendations(preferences)
    return jsonify({
        'success': True,
        'recommendations': recommendations
    })

# =====================
# API Endpoints - Search
# =====================
@app.route('/api/search', methods=['GET'])
def search_trips():
    """Search for trips based on criteria"""
    destination = request.args.get('destination', '')
    check_in = request.args.get('checkin', '')
    check_out = request.args.get('checkout', '')
    
    results = [
        {
            "id": 1,
            "destination": destination or "Multiple Destinations",
            "hotel": "5-Star Resort",
            "price": 950,
            "rating": 4.8,
            "availability": True
        },
        {
            "id": 2,
            "destination": destination or "Multiple Destinations",
            "hotel": "4-Star Hotel",
            "price": 650,
            "rating": 4.6,
            "availability": True
        },
        {
            "id": 3,
            "destination": destination or "Multiple Destinations",
            "hotel": "Boutique Inn",
            "price": 450,
            "rating": 4.5,
            "availability": True
        }
    ]
    
    return jsonify({
        'success': True,
        'count': len(results),
        'results': results
    })

@app.route('/api/transport/search', methods=['GET'])
def search_transport():
    """Search for transport options with filters"""
    from_location = request.args.get('from', '')
    to_location = request.args.get('to', '')
    date = request.args.get('date', '')
    transport_type = request.args.get('type', '')
    max_price = request.args.get('maxPrice', 10000, type=int)
    min_rating = request.args.get('minRating', 0, type=float)
    
    # Sample transport data
    all_options = [
        {
            "id": 1, "type": "flight", "name": "Air India",
            "from": "Mumbai", "to": "Delhi",
            "departureTime": "08:00", "arrivalTime": "10:30",
            "duration": "2h 30m", "price": 2499, "rating": 4.8,
            "reviews": 2300, "category": "Direct Flight"
        },
        {
            "id": 2, "type": "train", "name": "Indian Railways",
            "from": "Mumbai", "to": "Delhi",
            "departureTime": "09:30", "arrivalTime": "13:45",
            "duration": "4h 15m", "price": 899, "rating": 4.5,
            "reviews": 1800, "category": "Express"
        },
        {
            "id": 3, "type": "bus", "name": "Volvo Travels",
            "from": "Mumbai", "to": "Delhi",
            "departureTime": "22:00", "arrivalTime": "06:00",
            "duration": "8h", "price": 599, "rating": 4.6,
            "reviews": 3100, "category": "AC Sleeper"
        },
        {
            "id": 4, "type": "ship", "name": "Coastal Cruises",
            "from": "Mumbai", "to": "Goa",
            "departureTime": "18:00", "arrivalTime": "06:00",
            "duration": "12h", "price": 1299, "rating": 4.7,
            "reviews": 892, "category": "Cruise"
        }
    ]
    
    # Apply filters
    filtered = all_options
    
    if from_location:
        filtered = [o for o in filtered if from_location.lower() in o['from'].lower()]
    
    if to_location:
        filtered = [o for o in filtered if to_location.lower() in o['to'].lower()]
    
    if transport_type:
        filtered = [o for o in filtered if o['type'] == transport_type.lower()]
    
    filtered = [o for o in filtered if o['price'] <= max_price and o['rating'] >= min_rating]
    
    return jsonify({
        'success': True,
        'count': len(filtered),
        'results': filtered,
        'filters': {
            'from': from_location,
            'to': to_location,
            'date': date,
            'type': transport_type,
            'maxPrice': max_price,
            'minRating': min_rating
        }
    })

# =====================
# API Endpoints - Booking
# =====================
@app.route('/api/bookings', methods=['POST'])
def create_booking():
    """Create a new booking"""
    data = request.get_json()
    
    booking_id = f"BK{datetime.now().strftime('%Y%m%d%H%M%S')}"
    
    return jsonify({
        'success': True,
        'booking_id': booking_id,
        'status': 'confirmed',
        'message': 'Booking created successfully',
        'data': data
    })

@app.route('/api/bookings/<booking_id>', methods=['GET'])
def get_booking(booking_id):
    from flask import send_file
    import io
    try:
        from reportlab.lib.pagesizes import letter
        from reportlab.pdfgen import canvas
    except ImportError:
        pass

    @app.route('/api/bookings/<booking_id>/receipt', methods=['GET'])
    def download_receipt(booking_id):
        """Generate and download PDF receipt for a booking"""
        # Simulate fetching booking details
        details = {
            'booking_id': booking_id,
            'user': {
                'name': 'John Doe',
                'email': 'john@example.com'
            },
            'transport_type': 'Flight',
            'source': 'Delhi',
            'destination': 'Paris',
            'journey_date': '2026-03-10',
            'booking_date': '2026-01-01',
            'seat_no': '12A',
            'price': 1200,
            'payment_status': 'Completed',
            'booking_status': 'Confirmed',
            'app_name': 'TravelSync',
            'logo_url': '/static/logo.png',
            'footer': 'This is a system-generated receipt'
        }
        # Generate PDF
        buffer = io.BytesIO()
        try:
            p = canvas.Canvas(buffer, pagesize=letter)
            p.setFont("Helvetica-Bold", 16)
            p.drawString(50, 750, f"{details['app_name']} - Booking Receipt")
            p.setFont("Helvetica", 12)
            p.drawString(50, 730, f"Booking ID: {details['booking_id']}")
            p.drawString(50, 710, f"Name: {details['user']['name']}")
            p.drawString(50, 690, f"Email: {details['user']['email']}")
            p.drawString(50, 670, f"Transport: {details['transport_type']}")
            p.drawString(50, 650, f"Source: {details['source']}")
            p.drawString(50, 630, f"Destination: {details['destination']}")
            p.drawString(50, 610, f"Journey Date: {details['journey_date']}")
            p.drawString(50, 590, f"Booking Date: {details['booking_date']}")
            p.drawString(50, 570, f"Seat No: {details['seat_no']}")
            p.drawString(50, 550, f"Price: ₹{details['price']}")
            p.drawString(50, 530, f"Payment Status: {details['payment_status']}")
            p.drawString(50, 510, f"Booking Status: {details['booking_status']}")
            p.setFont("Helvetica-Oblique", 10)
            p.drawString(50, 490, details['footer'])
            p.showPage()
            p.save()
            buffer.seek(0)
            return send_file(buffer, as_attachment=True, download_name=f"receipt_{booking_id}.pdf", mimetype='application/pdf')
        except Exception as e:
            return jsonify({'success': False, 'message': f'Failed to generate receipt: {str(e)}'}), 500
    """Get booking details"""
    # TODO: Replace with real DB query
    # Simulated booking details
    details = {
        'booking_id': booking_id,
        'user': {
            'name': 'John Doe',
            'email': 'john@example.com'
        },
        'transport_type': 'Flight',
        'source': 'Delhi',
        'destination': 'Paris',
        'journey_date': '2026-03-10',
        'booking_date': '2026-01-01',
        'seat_no': '12A',
        'price': 1200,
        'payment_status': 'Completed',
        'booking_status': 'Confirmed',
        'app_name': 'TravelSync',
        'logo_url': '/static/logo.png',
        'footer': 'This is a system-generated receipt'
    }
    return jsonify({'success': True, 'booking': details})

# =====================
# API Endpoints - User Authentication
# =====================
@app.route('/api/auth/register', methods=['POST'])
@app.route('/api/register', methods=['POST'])
def register():
    """Register a new user"""
    data = request.get_json() or {}
    full_name = data.get('fullName') or data.get('name')
    
    return jsonify({
        'success': True,
        'message': 'User registered successfully',
        'user': {
            'id': 'USR123456',
            'email': data.get('email'),
            'fullName': full_name
        }
    })

@app.route('/api/auth/login', methods=['POST'])
@app.route('/api/login', methods=['POST'])
def login():
    """Login user"""
    data = request.get_json() or {}
    
    return jsonify({
        'success': True,
        'message': 'Login successful',
        'token': 'jwt_token_here',
        'user': {
            'id': 'USR123456',
            'email': data.get('email'),
            'fullName': data.get('fullName') or data.get('name') or 'Traveler'
        }
    })

# =====================
# API Endpoints - User Profile
# =====================
@app.route('/api/users/<user_id>/profile', methods=['GET'])
def get_profile(user_id):
    """Get user profile"""
    return jsonify({
        'success': True,
        'user': {
            'id': user_id,
            'name': 'John Doe',
            'email': 'john@example.com',
            'phone': '+1-555-0123',
            'country': 'United States',
            'bio': 'Passionate traveler',
            'avatar': 'https://via.placeholder.com/150'
        }
    })

@app.route('/api/users/<user_id>/profile', methods=['PUT'])
def update_profile(user_id):
    """Update user profile"""
    data = request.get_json()
    
    return jsonify({
        'success': True,
        'message': 'Profile updated successfully',
        'user': data
    })

@app.route('/api/users/<user_id>/bookings', methods=['GET'])
def get_user_bookings(user_id):
    """Get user's booking history"""
    # TODO: Replace with real DB query
    # Simulated bookings for demonstration
    bookings = [
        {
            'booking_id': 'BK202601010001',
            'transport_type': 'Flight',
            'source': 'Delhi',
            'destination': 'Paris',
            'journey_date': '2026-03-10',
            'booking_date': '2026-01-01',
            'price': 1200,
            'payment_status': 'Completed',
            'booking_status': 'Confirmed',
            'seat_no': '12A',
        },
        {
            'booking_id': 'BK202601020002',
            'transport_type': 'Train',
            'source': 'Mumbai',
            'destination': 'Goa',
            'journey_date': '2026-04-15',
            'booking_date': '2026-02-02',
            'price': 300,
            'payment_status': 'Completed',
            'booking_status': 'Completed',
            'seat_no': 'B2-45',
        },
        {
            'booking_id': 'BK202601030003',
            'transport_type': 'Bus',
            'source': 'Chennai',
            'destination': 'Bangalore',
            'journey_date': '2026-05-20',
            'booking_date': '2026-03-03',
            'price': 150,
            'payment_status': 'Failed',
            'booking_status': 'Cancelled',
            'seat_no': '7',
        }
    ]
    return jsonify({'success': True, 'bookings': bookings})

# =====================
# API Endpoints - Payment
# =====================
@app.route('/api/payments', methods=['POST'])
def process_payment():
    """Process payment with multiple methods support"""
    data = request.get_json()
    
    payment_method = data.get('method', 'unknown')
    amount = data.get('amount', 0)
    
    # Generate transaction ID
    transaction_id = f"TXN{datetime.now().strftime('%Y%m%d%H%M%S')}"
    
    # Log payment details
    payment_log = {
        'transaction_id': transaction_id,
        'method': payment_method,
        'amount': amount,
        'currency': data.get('currency', 'INR'),
        'payment_type': data.get('paymentType', 'Unknown'),
        'status': 'completed',
        'timestamp': datetime.now().isoformat()
    }
    
    # Add method-specific details
    if payment_method == 'card':
        payment_log['card_last_4'] = data.get('cardNumber', '')
        payment_log['cardholder'] = data.get('cardName', '')
    elif payment_method == 'upi':
        payment_log['upi_id'] = data.get('upiId', '')
    elif payment_method == 'netbanking':
        payment_log['bank'] = data.get('bank', '')
    elif payment_method == 'wallet':
        payment_log['wallet'] = data.get('wallet', '')
    elif payment_method == 'emi':
        payment_log['emi_months'] = data.get('emiMonths', '')
    elif payment_method == 'cod':
        payment_log['status'] = 'pending'
    
    print(f"\n{'='*60}")
    print("PAYMENT PROCESSED")
    print(f"{'='*60}")
    print(f"Transaction ID: {transaction_id}")
    print(f"Method: {payment_method.upper()}")
    print(f"Amount: ₹{amount}")
    print(f"Payment Type: {data.get('paymentType', 'Unknown')}")
    print(f"Status: {payment_log['status']}")
    print(f"{'='*60}\n")
    
    return jsonify({
        'success': True,
        'transaction_id': transaction_id,
        'status': payment_log['status'],
        'amount': amount,
        'currency': data.get('currency', 'INR'),
        'method': payment_method,
        'message': f"Payment of ₹{amount} processed successfully via {data.get('paymentType', 'Unknown')}",
        'timestamp': datetime.now().isoformat(),
        'details': payment_log
    })

# =====================
# API Endpoints - Smart Trip Planning
# =====================
@app.route('/api/trip-plans', methods=['POST'])
def create_trip_plan():
    """Create AI-powered trip plan"""
    data = request.get_json()
    
    return jsonify({
        'success': True,
        'plan_id': f"PLAN{datetime.now().strftime('%Y%m%d%H%M%S')}",
        'itinerary': [
            {'day': 1, 'activity': 'Arrival and Hotel Check-in'},
            {'day': 2, 'activity': 'City Tour'},
            {'day': 3, 'activity': 'Cultural Exploration'},
            {'day': 4, 'activity': 'Adventure Activities'},
            {'day': 5, 'activity': 'Departure'}
        ],
        'estimated_cost': 1500,
        'duration_days': 5
    })

# =====================
# API Endpoints - Health Check
# =====================
@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'version': '1.0.0'
    })

# =====================
# Error Handlers
# =====================
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'error': 'Resource not found'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        'success': False,
        'error': 'Internal server error'
    }), 500

# =====================
# Main
# =====================
if __name__ == '__main__':
    print("=" * 60)
    print("TravelSync - AI-Powered Travel Booking System")
    print("=" * 60)
    print("\n>> Starting backend server (Flask)...")
    print(f">> Server running at: http://localhost:{FLASK_PORT}")
    print(f">> API Documentation: http://localhost:{FLASK_PORT}/api/health")
    print("\n" + "=" * 60)
    
    app.run(debug=True, host='0.0.0.0', port=FLASK_PORT)
