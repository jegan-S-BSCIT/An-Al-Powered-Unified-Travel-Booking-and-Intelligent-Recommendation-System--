// Flight Booking Logic
// Handles aircraft seat map, cabins, and amenities

class FlightBooking {
    constructor() {
        this.selectedSeats = [];
        this.economySeats = 100;
        this.premiumSeats = 20;
        this.bookedEconomySeats = [2, 5, 8, 12, 15, 18, 22, 25];
        this.bookedPremiumSeats = [1, 4, 7];
        this.currentCabin = 'economy';
        this.basePrice = 0;
        this.trip = null;
        this.seatMeta = {};
        
        this.init();
    }

    init() {
        this.loadTripData();
        this.createAircraftMap();
        this.setupEventListeners();
        this.updatePricing();
    }

    loadTripData() {
        const tripData = sessionStorage.getItem('selectedTrip');
        if (tripData) {
            this.trip = JSON.parse(tripData);
            this.basePrice = this.trip.price;
            
            // Update trip summary
            document.getElementById('airline').textContent = this.trip.operator;
            document.getElementById('flightClass').textContent = this.trip.seat_class || this.trip.category;
            document.getElementById('departure').textContent = this.trip.departure;
            document.getElementById('arrival').textContent = this.trip.arrival;
            document.getElementById('duration').textContent = this.trip.duration;
            document.getElementById('basePrice').textContent = this.basePrice;
            document.getElementById('rating').textContent = this.trip.rating.toFixed(1);
            document.getElementById('reviews').textContent = `(${(this.trip.reviews / 1000).toFixed(1)}k)`;
        }
    }

    createAircraftMap() {
        const mapContainer = document.getElementById('aircraftMap');
        let html = '';
        
        // Economy class - 3 rows of seats
        html += this.createCabinSection('Economy Class', 'economy', this.economySeats, this.bookedEconomySeats);
        html += '<div class="cabin-exit"><i class="fas fa-door-open"></i> EMERGENCY EXIT</div>';
        html += this.createCabinSection('Premium Economy', 'premium', this.premiumSeats, this.bookedPremiumSeats);
        
        mapContainer.innerHTML = html;
        
        // Add click listeners
        document.querySelectorAll('.aircraft-seat').forEach(seat => {
            seat.addEventListener('click', (e) => this.toggleSeat(e));
        });
    }

    createCabinSection(label, cabinClass, totalSeats, bookedSeats) {
        let html = `<div style="margin-bottom: 15px;"><strong class="text-gray-700">${label}</strong></div>`;
        
        // 6 seats per row (A-F)
        const seatsPerRow = 6;
        const rows = Math.ceil(totalSeats / seatsPerRow);
        
        for (let row = 1; row <= rows; row++) {
            html += '<div class="seat-row">';
            html += `<div class="row-label">${row}</div>`;
            html += '<div class="seat-columns">';
            
            // 3 seats on left, gap, 3 seats on right
            for (let col = 1; col <= seatsPerRow; col++) {
                const seatNumber = (row - 1) * seatsPerRow + col;
                if (seatNumber > totalSeats) break;
                
                let seatHTML = this.createSeatHTML(seatNumber, cabinClass, bookedSeats, row);
                html += seatHTML;
                
                if (col === 3) {
                    html += '<div class="seat-gap"></div>';
                }
            }
            
            html += '</div></div>';
        }
        
        return html;
    }

    createSeatHTML(seatNumber, cabinClass, bookedSeats, rowNumber) {
        let classes = `aircraft-seat ${cabinClass}`;
        let seatLabel = String.fromCharCode(64 + ((seatNumber - 1) % 6 + 1)); // A-F
        let rowNum = Math.floor((seatNumber - 1) / 6) + 1;
        let seatId = `${cabinClass}-${rowNum}${seatLabel}`;
        const seatType = ['A', 'F'].includes(seatLabel) ? 'Window' : (['C', 'D'].includes(seatLabel) ? 'Aisle' : 'Middle');
        const isLegroom = cabinClass === 'premium' ? rowNum <= 1 : rowNum <= 2;

        if (isLegroom) {
            classes += ' legroom';
        }
        
        if (bookedSeats.includes(seatNumber)) {
            classes += ' occupied';
        }
        
        this.seatMeta[seatId] = { cabin: cabinClass, legroom: isLegroom, seatType, row: rowNum };
        return `<button type="button" class="${classes}" data-seat="${seatId}" data-cabin="${cabinClass}" data-seat-type="${seatType}">${seatLabel}</button>`;
    }

    toggleSeat(e) {
        const seat = e.target;
        const seatId = seat.dataset.seat;
        
        if (seat.classList.contains('occupied')) {
            alert('This seat is already booked');
            return;
        }
        
        // Deselect previous seat if selecting new one in different cabin
        if (this.selectedSeats.length > 0 && seat.dataset.cabin !== this.currentCabin) {
            alert('You can only select seats from one cabin');
            return;
        }
        
        if (seat.classList.contains('selected')) {
            seat.classList.remove('selected');
            this.selectedSeats = this.selectedSeats.filter(s => s !== seatId);
        } else {
            seat.classList.add('selected');
            this.selectedSeats.push(seatId);
            this.currentCabin = seat.dataset.cabin;
        }
        
        this.updateSummary();
        this.updatePricing();
    }

    updateSummary() {
        const display = document.getElementById('selectedSeatsDisplay');
        
        if (this.selectedSeats.length === 0) {
            display.innerHTML = '<p class="text-gray-400">No seats selected</p>';
        } else {
            display.innerHTML = this.selectedSeats.map(seat => {
                const meta = this.seatMeta[seat];
                const label = meta ? `${seat} (${meta.seatType})` : seat;
                return `<span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">${label}</span>`;
            }).join('');
        }
        
        // Enable/disable book button
        document.getElementById('bookBtn').disabled = this.selectedSeats.length === 0;
    }

    updatePricing() {
        const numberOfSeats = this.selectedSeats.length;
        let baseFare = this.basePrice * numberOfSeats;
        
        // Premium cabin pricing
        if (this.currentCabin === 'premium' && numberOfSeats > 0) {
            baseFare = this.basePrice * 1.5 * numberOfSeats;
        }
        
        const taxes = Math.round(baseFare * 0.12); // 12% taxes

        let legroomFee = 0;
        this.selectedSeats.forEach(seat => {
            if (this.seatMeta[seat]?.legroom) {
                legroomFee += 299;
            }
        });

        let addOns = 0;
        if (document.getElementById('mealOption').checked) addOns += 299 * numberOfSeats;
        if (document.getElementById('extraBaggage').checked) addOns += 599 * numberOfSeats;
        if (document.getElementById('prioritySeating').checked) addOns += 499 * numberOfSeats;

        const total = baseFare + taxes + addOns + legroomFee;
        
        document.getElementById('baseFareTotal').textContent = baseFare.toLocaleString();
        document.getElementById('taxesAmount').textContent = taxes.toLocaleString();
        document.getElementById('addOnsAmount').textContent = (addOns + legroomFee).toLocaleString();
        document.getElementById('totalPrice').textContent = total.toLocaleString();
    }

    setupEventListeners() {
        document.querySelectorAll('.cabin-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.cabin-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        
        document.getElementById('mealOption').addEventListener('change', () => this.updatePricing());
        document.getElementById('extraBaggage').addEventListener('change', () => this.updatePricing());
        document.getElementById('prioritySeating').addEventListener('change', () => this.updatePricing());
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
            cabin: this.currentCabin,
            passengerName: passengerName,
            amenities: {
                meal: document.getElementById('mealOption').checked,
                extraBaggage: document.getElementById('extraBaggage').checked,
                priorityBoarding: document.getElementById('prioritySeating').checked
            },
            totalPrice: parseInt(document.getElementById('totalPrice').textContent.replace(/,/g, ''))
        };
    }
}

// Initialize flight booking
const flightBooking = new FlightBooking();

// Proceed to payment
function proceedToPayment() {
    const bookingSummary = flightBooking.getBookingSummary();
    
    if (!bookingSummary) return;
    
    // Store booking details
    sessionStorage.setItem('bookingSummary', JSON.stringify(bookingSummary));
    
    // Redirect to payment page
    window.location.href = 'payment.html';
}
