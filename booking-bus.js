// Bus Booking Logic
// Handles seat selection, pricing, and booking flow

class BusBooking {
    constructor() {
        this.selectedSeats = [];
        this.totalSeats = 36;
        this.bookedSeats = [5, 8, 12, 15, 22, 25, 28];
        this.ladiesSeats = [9, 10, 27, 28];
        this.seatMeta = {};
        this.basePrice = 0;
        this.trip = null;
        
        this.init();
    }

    init() {
        this.loadTripData();
        this.createSeatLayout();
        this.setupEventListeners();
        this.updatePricing();
    }

    loadTripData() {
        const tripData = sessionStorage.getItem('selectedTrip');
        if (tripData) {
            this.trip = JSON.parse(tripData);
            this.basePrice = this.trip.price;
            
            // Update trip summary
            document.getElementById('operator').textContent = this.trip.operator;
            document.getElementById('category').textContent = this.trip.category;
            document.getElementById('departure').textContent = this.trip.departure;
            document.getElementById('arrival').textContent = this.trip.arrival;
            document.getElementById('duration').textContent = this.trip.duration;
            document.getElementById('basePrice').textContent = this.basePrice;
            document.getElementById('rating').textContent = this.trip.rating.toFixed(1);
            document.getElementById('reviews').textContent = `(${(this.trip.reviews / 1000).toFixed(1)}k)`;
        }
    }

    createSeatLayout() {
        const lowerDeck = document.getElementById('lowerDeck');
        const upperDeck = document.getElementById('upperDeck');
        lowerDeck.innerHTML = '';
        upperDeck.innerHTML = '';

        // Lower deck (Seater) seats 1-20
        for (let row = 1; row <= 10; row++) {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'bus-row';
            const leftSeat = row * 2 - 1;
            const rightSeat = row * 2;
            rowDiv.innerHTML += this.createSeatHTML(leftSeat, 'seater', 'lower');
            rowDiv.innerHTML += '<div style="width: 20px;"></div>';
            rowDiv.innerHTML += this.createSeatHTML(rightSeat, 'seater', 'lower');
            lowerDeck.appendChild(rowDiv);
        }

        // Upper deck (Sleeper) seats 21-36
        for (let row = 1; row <= 8; row++) {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'bus-row';
            const leftSeat = 20 + row * 2 - 1;
            const rightSeat = 20 + row * 2;
            rowDiv.innerHTML += this.createSeatHTML(leftSeat, 'sleeper', 'upper');
            rowDiv.innerHTML += '<div style="width: 20px;"></div>';
            rowDiv.innerHTML += this.createSeatHTML(rightSeat, 'sleeper', 'upper');
            upperDeck.appendChild(rowDiv);
        }

        // Add click listeners
        document.querySelectorAll('.bus-seat').forEach(seat => {
            seat.addEventListener('click', (e) => this.toggleSeat(e));
        });
    }

    createSeatHTML(seatNumber, seatType, deck) {
        let classes = 'bus-seat';
        let label = seatNumber;

        this.seatMeta[seatNumber] = { type: seatType, deck };

        if (seatType === 'sleeper') {
            classes += ' sleeper';
        }

        if (this.bookedSeats.includes(seatNumber)) {
            classes += ' occupied';
        } else if (this.ladiesSeats.includes(seatNumber)) {
            classes += ' ladies available';
            label += '♀';
        } else {
            classes += ' available';
        }

        return `<button type="button" class="${classes}" data-seat="${seatNumber}" data-type="${seatType}" data-deck="${deck}" style="display: flex; align-items: center; justify-content: center;">${label}</button>`;
    }

    toggleSeat(e) {
        const seat = e.target;
        const seatNumber = parseInt(seat.dataset.seat);
        
        if (seat.classList.contains('occupied')) {
            alert('This seat is already booked');
            return;
        }
        
        if (seat.classList.contains('selected')) {
            seat.classList.remove('selected');
            this.selectedSeats = this.selectedSeats.filter(s => s !== seatNumber);
        } else {
            seat.classList.add('selected');
            this.selectedSeats.push(seatNumber);
        }
        
        this.updateSummary();
        this.updatePricing();
    }

    updateSummary() {
        const display = document.getElementById('selectedSeatsDisplay');
        
        if (this.selectedSeats.length === 0) {
            display.innerHTML = '<p class="text-gray-400">No seats selected</p>';
        } else {
            const sortedSeats = [...this.selectedSeats].sort((a, b) => a - b);
            display.innerHTML = sortedSeats.map(seat => 
                `<span class="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold">Seat ${seat}</span>`
            ).join('');
        }
        
        // Enable/disable book button
        document.getElementById('bookBtn').disabled = this.selectedSeats.length === 0;
    }

    updatePricing() {
        const numberOfSeats = this.selectedSeats.length;

        let baseFare = 0;
        this.selectedSeats.forEach(seatNumber => {
            const seatInfo = this.seatMeta[seatNumber];
            const multiplier = seatInfo?.type === 'sleeper' ? 1.2 : 1.0;
            baseFare += Math.round(this.basePrice * multiplier);
        });

        const gst = Math.round(baseFare * 0.05);

        let addOns = 0;
        if (document.getElementById('pillow').checked) addOns += 50 * numberOfSeats;
        if (document.getElementById('insurance').checked) addOns += 99 * numberOfSeats;

        const convenienceFee = Math.round((baseFare + gst) * 0.02);
        const total = baseFare + gst + convenienceFee + addOns;

        document.getElementById('baseFareTotal').textContent = baseFare.toLocaleString();
        document.getElementById('gstAmount').textContent = gst.toLocaleString();
        document.getElementById('convenienceFee').textContent = convenienceFee.toLocaleString();
        document.getElementById('totalPrice').textContent = total.toLocaleString();
    }

    setupEventListeners() {
        document.getElementById('pillow').addEventListener('change', () => this.updatePricing());
        document.getElementById('insurance').addEventListener('change', () => this.updatePricing());
    }

    getBookingSummary() {
        const passengerName = document.getElementById('passengerName').value;
        
        if (!passengerName.trim()) {
            alert('Please enter your name');
            return null;
        }
        
        if (this.selectedSeats.length === 0) {
            alert('Please select at least one seat');
            return null;
        }
        
        return {
            trip: this.trip,
            seats: this.selectedSeats,
            passengerName: passengerName,
            amenities: {
                pillow: document.getElementById('pillow').checked,
                insurance: document.getElementById('insurance').checked
            },
            totalPrice: parseInt(document.getElementById('totalPrice').textContent.replace(/,/g, ''))
        };
    }
}

// Initialize bus booking
const busBooking = new BusBooking();

// Proceed to payment
function proceedToPayment() {
    const bookingSummary = busBooking.getBookingSummary();
    
    if (!bookingSummary) return;
    
    // Store booking details
    sessionStorage.setItem('bookingSummary', JSON.stringify(bookingSummary));
    
    // Redirect to payment page
    window.location.href = 'payment.html';
}
