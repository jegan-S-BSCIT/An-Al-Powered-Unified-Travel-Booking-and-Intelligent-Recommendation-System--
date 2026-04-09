// Ship Booking Logic
// Handles cabin selection and cruise booking

class ShipBooking {
    constructor() {
        this.selectedCabin = null;
        this.basePrice = 0;
        this.trip = null;
        
        // Cabin data by deck
        this.cabins = {
            upper: [
                { id: 'UPD-101', type: 'Luxury Suite', price: 1.8, booked: false, amenities: ['Balcony', 'Minibar', 'Premium Bed'] },
                { id: 'UPD-102', type: 'Luxury Suite', price: 1.8, booked: false, amenities: ['Balcony', 'Minibar', 'Premium Bed'] },
                { id: 'UPD-103', type: 'Luxury Suite', price: 1.8, booked: true, amenities: ['Balcony', 'Minibar', 'Premium Bed'] },
                { id: 'UPD-104', type: 'Luxury Suite', price: 1.8, booked: false, amenities: ['Balcony', 'Minibar', 'Premium Bed'] },
                { id: 'UPD-105', type: 'Luxury Suite', price: 1.8, booked: false, amenities: ['Balcony', 'Minibar', 'Premium Bed'] },
                { id: 'UPD-106', type: 'Luxury Suite', price: 1.8, booked: true, amenities: ['Balcony', 'Minibar', 'Premium Bed'] }
            ],
            main: [
                { id: 'MDD-201', type: 'Deluxe Cabin', price: 1.2, booked: false, amenities: ['Window', 'AC', 'Modern Bathroom'] },
                { id: 'MDD-202', type: 'Deluxe Cabin', price: 1.2, booked: false, amenities: ['Window', 'AC', 'Modern Bathroom'] },
                { id: 'MDD-203', type: 'Deluxe Cabin', price: 1.2, booked: false, amenities: ['Window', 'AC', 'Modern Bathroom'] },
                { id: 'MDD-204', type: 'Deluxe Cabin', price: 1.2, booked: true, amenities: ['Window', 'AC', 'Modern Bathroom'] },
                { id: 'MDD-205', type: 'Deluxe Cabin', price: 1.2, booked: false, amenities: ['Window', 'AC', 'Modern Bathroom'] },
                { id: 'MDD-206', type: 'Deluxe Cabin', price: 1.2, booked: false, amenities: ['Window', 'AC', 'Modern Bathroom'] },
                { id: 'MDD-207', type: 'Deluxe Cabin', price: 1.2, booked: false, amenities: ['Window', 'AC', 'Modern Bathroom'] },
                { id: 'MDD-208', type: 'Deluxe Cabin', price: 1.2, booked: true, amenities: ['Window', 'AC', 'Modern Bathroom'] }
            ],
            lower: [
                { id: 'LWD-301', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-302', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-303', type: 'Standard Cabin', price: 0.7, booked: true, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-304', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-305', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-306', type: 'Standard Cabin', price: 0.7, booked: true, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-307', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-308', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-309', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] },
                { id: 'LWD-310', type: 'Standard Cabin', price: 0.7, booked: false, amenities: ['Shared Deck', 'Shower', 'Bunk Bed'] }
            ]
        };
        
        this.init();
    }

    init() {
        this.loadTripData();
        this.createCabinGrid();
        this.setupEventListeners();
    }

    loadTripData() {
        const tripData = sessionStorage.getItem('selectedTrip');
        if (tripData) {
            this.trip = JSON.parse(tripData);
            this.basePrice = this.trip.price;
            
            // Update trip summary
            document.getElementById('shipName').textContent = this.trip.operator;
            document.getElementById('cruiseType').textContent = this.trip.category;
            document.getElementById('departure').textContent = this.trip.departure;
            document.getElementById('arrival').textContent = this.trip.arrival;
            document.getElementById('duration').textContent = this.trip.duration;
            const seaDurationEl = document.getElementById('seaDuration');
            if (seaDurationEl) seaDurationEl.textContent = this.trip.duration;
            document.getElementById('basePrice').textContent = this.basePrice;
            document.getElementById('rating').textContent = this.trip.rating.toFixed(1);
            document.getElementById('reviews').textContent = `(${(this.trip.reviews / 1000).toFixed(1)}k)`;
        }
    }

    createCabinGrid() {
        // Upper Deck
        document.getElementById('upperDeckCabins').innerHTML = this.createCabinCards(this.cabins.upper);
        
        // Main Deck
        document.getElementById('mainDeckCabins').innerHTML = this.createCabinCards(this.cabins.main);
        
        // Lower Deck
        document.getElementById('lowerDeckCabins').innerHTML = this.createCabinCards(this.cabins.lower);
        
        // Add click listeners
        document.querySelectorAll('.cabin-option').forEach(cabin => {
            cabin.addEventListener('click', (e) => this.selectCabin(e));
        });
    }

    createCabinCards(cabins) {
        return cabins.map(cabin => {
            const icon = cabin.type.includes('Luxury') ? 'fa-crown' : (cabin.type.includes('Deluxe') ? 'fa-door-open' : 'fa-bed');
            let html = `
                <div class="cabin-option">
                    <div class="cabin-card ${cabin.booked ? 'opacity-50 cursor-not-allowed' : ''}" data-cabin-id="${cabin.id}" data-cabin-type="${cabin.type}" data-cabin-price="${cabin.price}">
                        <div class="flex items-center justify-between mb-2">
                            <p class="font-bold text-sm text-gray-900">${cabin.id}</p>
                            ${cabin.booked ? '<span class="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">Booked</span>' : ''}
                        </div>
                        <p class="text-sm font-semibold text-gray-700 mb-2"><i class="fas ${icon} mr-2 text-purple-600"></i>${cabin.type}</p>
                        <p class="text-lg font-bold text-purple-600 mb-2">₹${Math.round(this.basePrice * cabin.price)}</p>
                        <div class="flex flex-wrap gap-1">
                            ${cabin.amenities.map(a => `<span class="amenity-badge">${a}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
            return html;
        }).join('');
    }

    selectCabin(e) {
        const cabinCard = e.currentTarget.querySelector('.cabin-card');
        if (!cabinCard || cabinCard.classList.contains('opacity-50')) {
            alert('This cabin is already booked');
            return;
        }
        
        // Remove previous selection
        document.querySelectorAll('.cabin-card.selected').forEach(card => {
            card.classList.remove('selected');
        });
        
        // Select new cabin
        cabinCard.classList.add('selected');
        
        this.selectedCabin = {
            id: cabinCard.dataset.cabinId,
            type: cabinCard.dataset.cabinType,
            priceMultiplier: parseFloat(cabinCard.dataset.cabinPrice)
        };
        
        this.updateSummary();
        this.updatePricing();
    }

    updateSummary() {
        const display = document.getElementById('selectedCabinDisplay');
        
        if (this.selectedCabin) {
            const price = Math.round(this.basePrice * this.selectedCabin.priceMultiplier);
            display.innerHTML = `
                <div class="space-y-2">
                    <p class="font-bold text-gray-900">${this.selectedCabin.id}</p>
                    <p class="text-sm text-gray-600">${this.selectedCabin.type}</p>
                    <p class="text-lg font-bold text-purple-600">₹${price.toLocaleString()}</p>
                </div>
            `;
        } else {
            display.innerHTML = '<p class="text-gray-400">No cabin selected</p>';
        }
        
        // Enable/disable book button
        document.getElementById('bookBtn').disabled = !this.selectedCabin;
    }

    updatePricing() {
        if (!this.selectedCabin) {
            document.getElementById('baseFareTotal').textContent = '0';
            document.getElementById('portCharges').textContent = '0';
            document.getElementById('serviceTax').textContent = '0';
            document.getElementById('totalPrice').textContent = '0';
            return;
        }
        
        const baseFare = Math.round(this.basePrice * this.selectedCabin.priceMultiplier);
        const portCharges = Math.round(baseFare * 0.15); // 15% port charges
        
        let addOns = 0;
        if (document.getElementById('diningPackage').checked) addOns += 2999;
        if (document.getElementById('excursions').checked) addOns += 1999;
        
        const serviceTax = Math.round((baseFare + portCharges + addOns) * 0.10);
        const total = baseFare + portCharges + serviceTax + addOns;
        
        document.getElementById('baseFareTotal').textContent = baseFare.toLocaleString();
        document.getElementById('portCharges').textContent = portCharges.toLocaleString();
        document.getElementById('serviceTax').textContent = serviceTax.toLocaleString();
        document.getElementById('totalPrice').textContent = total.toLocaleString();
    }

    setupEventListeners() {
        document.getElementById('diningPackage').addEventListener('change', () => this.updatePricing());
        document.getElementById('excursions').addEventListener('change', () => this.updatePricing());
    }

    getBookingSummary() {
        const passengerName = document.getElementById('passengerName').value;
        
        if (!passengerName.trim()) {
            alert('Please enter your name');
            return null;
        }
        
        if (!this.selectedCabin) {
            alert('Please select a cabin');
            return null;
        }
        
        return {
            trip: this.trip,
            cabin: this.selectedCabin,
            passengerName: passengerName,
            services: {
                diningPackage: document.getElementById('diningPackage').checked,
                excursions: document.getElementById('excursions').checked
            },
            totalPrice: parseInt(document.getElementById('totalPrice').textContent.replace(/,/g, ''))
        };
    }
}

// Initialize ship booking
const shipBooking = new ShipBooking();

// Proceed to payment
function proceedToPayment() {
    const bookingSummary = shipBooking.getBookingSummary();
    
    if (!bookingSummary) return;
    
    // Store booking details
    sessionStorage.setItem('bookingSummary', JSON.stringify(bookingSummary));
    
    // Redirect to payment page
    window.location.href = 'payment.html';
}
