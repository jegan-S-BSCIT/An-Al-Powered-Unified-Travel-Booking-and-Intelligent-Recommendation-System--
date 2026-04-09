// Train Booking Logic
// Handles coach selection and berth booking

class TrainBooking {
    constructor() {
        this.selectedBerths = [];
        this.currentCoach = 'S1';
        this.basePrice = 0;
        this.trip = null;
        
        // Coach data
        this.coaches = {
            'S1': { type: 'Sleeper', berths: 72, booked: [5, 8, 12, 15, 22, 25] },
            'S2': { type: 'Sleeper', berths: 72, booked: [10, 18, 35, 42, 55, 65] },
            'A1': { type: '2A', berths: 32, booked: [2, 8, 18, 25] },
            'B2': { type: '3A', berths: 48, booked: [3, 7, 15, 22, 35, 40] },
            'CC': { type: 'Chair Car', berths: 96, booked: [12, 24, 36, 48, 60, 72] }
        };
        
        this.berths = [
            { name: 'Lower', price: 1.0 },
            { name: 'Middle', price: 0.9 },
            { name: 'Upper', price: 0.8 },
            { name: 'Side', price: 0.85 }
        ];
        
        this.init();
    }

    init() {
        this.loadTripData();
        this.createCoachSelector();
        this.createCoachLayout();
        this.setupEventListeners();
        this.updatePricing();
    }

    loadTripData() {
        const tripData = sessionStorage.getItem('selectedTrip');
        if (tripData) {
            this.trip = JSON.parse(tripData);
            this.basePrice = this.trip.price;
            
            // Update trip summary
            document.getElementById('trainName').textContent = this.trip.operator;
            document.getElementById('trainClass').textContent = this.trip.category + ' (' + this.trip.class + ')';
            document.getElementById('departure').textContent = this.trip.departure;
            document.getElementById('arrival').textContent = this.trip.arrival;
            document.getElementById('duration').textContent = this.trip.duration;
            document.getElementById('basePrice').textContent = this.basePrice;
            document.getElementById('rating').textContent = this.trip.rating.toFixed(1);
            document.getElementById('reviews').textContent = `(${(this.trip.reviews / 1000).toFixed(1)}k)`;
        }
    }

    createCoachSelector() {
        const selector = document.getElementById('coachSelector');
        selector.innerHTML = '';
        
        Object.keys(this.coaches).forEach(coachCode => {
            const coach = this.coaches[coachCode];
            const btn = document.createElement('button');
            btn.className = `coach-btn ${coachCode === this.currentCoach ? 'active' : ''}`;
            btn.textContent = `${coachCode} (${coach.type})`;
            btn.dataset.coach = coachCode;
            
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectCoach(coachCode);
            });
            
            selector.appendChild(btn);
        });
    }

    selectCoach(coachCode) {
        this.currentCoach = coachCode;
        this.selectedBerths = [];
        
        // Update UI
        document.querySelectorAll('.coach-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-coach="${coachCode}"]`).classList.add('active');
        
        // Update info
        const coach = this.coaches[coachCode];
        document.getElementById('coachInfo').textContent = `Coach ${coachCode} (${coach.type}) - ${coach.berths - coach.booked.length}/${coach.berths} berths available`;
        
        this.createCoachLayout();
        this.updateSummary();
        this.updatePricing();
    }

    createCoachLayout() {
        const container = document.getElementById('coachLayout');
        const coach = this.coaches[this.currentCoach];
        let html = '';
        
        // 4 berths per row (Lower, Middle, Upper, Side)
        const berthsPerRow = 4;
        const rows = Math.ceil(coach.berths / berthsPerRow);
        
        for (let row = 1; row <= rows; row++) {
            html += '<div class="berth-row">';
            
            for (let col = 0; col < berthsPerRow; col++) {
                const berthNumber = (row - 1) * berthsPerRow + col + 1;
                if (berthNumber > coach.berths) break;
                
                const berthType = this.berths[col];
                const berthId = `${this.currentCoach}-${berthNumber}`;
                const isBooked = coach.booked.includes(berthNumber);
                
                let berthClass = 'train-berth';
                if (isBooked) {
                    berthClass += ' occupied';
                } else {
                    berthClass += ' available';
                }
                
                html += `<button type="button" class="${berthClass}" data-berth="${berthId}" data-berth-num="${berthNumber}" data-berth-type="${berthType.name}" title="${berthType.name} Berth">${berthNumber}${berthType.name.charAt(0)}</button>`;
            }
            
            html += '</div>';
        }
        
        container.innerHTML = html;
        
        // Add click listeners
        document.querySelectorAll('.train-berth').forEach(berth => {
            berth.addEventListener('click', (e) => this.toggleBerth(e));
        });
    }

    toggleBerth(e) {
        const berth = e.target;
        const berthId = berth.dataset.berth;
        
        if (berth.classList.contains('occupied')) {
            alert('This berth is already booked');
            return;
        }
        
        if (berth.classList.contains('selected')) {
            berth.classList.remove('selected');
            this.selectedBerths = this.selectedBerths.filter(b => b !== berthId);
        } else {
            berth.classList.add('selected');
            this.selectedBerths.push(berthId);
        }
        
        this.updateSummary();
        this.updatePricing();
    }

    updateSummary() {
        const display = document.getElementById('selectedBerthsDisplay');
        
        if (this.selectedBerths.length === 0) {
            display.innerHTML = '<p class="text-gray-400">No berths selected</p>';
        } else {
            display.innerHTML = this.selectedBerths.map(berth => 
                `<span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">${berth}</span>`
            ).join('');
        }
        
        // Enable/disable book button
        document.getElementById('bookBtn').disabled = this.selectedBerths.length === 0;
    }

    updatePricing() {
        const numberOfBerths = this.selectedBerths.length;
        const baseFare = this.basePrice * numberOfBerths;
        const reservationCharge = 50 * numberOfBerths; // Per berth reservation charge
        const gst = Math.round((baseFare + reservationCharge) * 0.05);
        const total = baseFare + reservationCharge + gst;
        
        document.getElementById('baseFareTotal').textContent = baseFare.toLocaleString();
        document.getElementById('reservationCharge').textContent = reservationCharge.toLocaleString();
        document.getElementById('gstAmount').textContent = gst.toLocaleString();
        document.getElementById('totalPrice').textContent = total.toLocaleString();
    }

    setupEventListeners() {
        document.getElementById('mobileTicket').addEventListener('change', () => {
            // This could trigger additional logic for e-tickets
        });
    }

    getBookingSummary() {
        const passengerName = document.getElementById('passengerName').value;
        
        if (!passengerName.trim()) {
            alert('Please enter your name');
            return null;
        }
        
        if (this.selectedBerths.length === 0) {
            alert('Please select at least one berth');
            return null;
        }
        
        return {
            trip: this.trip,
            coach: this.currentCoach,
            berths: this.selectedBerths,
            passengerName: passengerName,
            mobileTicket: document.getElementById('mobileTicket').checked,
            totalPrice: parseInt(document.getElementById('totalPrice').textContent.replace(/,/g, ''))
        };
    }
}

// Initialize train booking
const trainBooking = new TrainBooking();

// Proceed to payment
function proceedToPayment() {
    const bookingSummary = trainBooking.getBookingSummary();
    
    if (!bookingSummary) return;
    
    // Store booking details
    sessionStorage.setItem('bookingSummary', JSON.stringify(bookingSummary));
    
    // Redirect to payment page
    window.location.href = 'payment.html';
}
