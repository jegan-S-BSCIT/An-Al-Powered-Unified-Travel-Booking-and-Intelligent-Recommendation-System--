// Search Results & Filtering Logic
// Manages trip data, filtering, and dynamic booking routing

const TRIPS_DATABASE = {
    bus: [
        { id: 'bus_1', type: 'bus', operator: 'Volvo Travels', category: 'AC Sleeper', departure: '22:00', arrival: '06:00', duration: '8h', price: 599, rating: 4.6, reviews: 3100, seats: 'Limited' },
        { id: 'bus_2', type: 'bus', operator: 'SRS Travels', category: 'Non-AC Sleeper', departure: '20:30', arrival: '05:00', duration: '8h 30m', price: 449, rating: 4.3, reviews: 2500, seats: 'Available' },
        { id: 'bus_3', type: 'bus', operator: 'Redbus Premium', category: 'Semi Sleeper', departure: '18:00', arrival: '02:00', duration: '8h', price: 525, rating: 4.5, reviews: 1800, seats: 'Limited' },
        { id: 'bus_4', type: 'bus', operator: 'Ashok Leyland', category: 'Volvo Multi-Axle', departure: '23:30', arrival: '07:00', duration: '7h 30m', price: 699, rating: 4.7, reviews: 4200, seats: 'Available' },
        { id: 'bus_5', type: 'bus', operator: 'VRL Travels', category: 'Night Bus', departure: '21:00', arrival: '05:30', duration: '8h 30m', price: 549, rating: 4.4, reviews: 2800, seats: 'Available' },
        { id: 'bus_6', type: 'bus', operator: 'KPN Tours', category: 'Day Bus', departure: '08:00', arrival: '16:00', duration: '8h', price: 399, rating: 4.2, reviews: 1500, seats: 'Many' },
        { id: 'bus_7', type: 'bus', operator: 'Orange Tours', category: 'AC Sleeper', departure: '21:30', arrival: '05:30', duration: '8h', price: 579, rating: 4.5, reviews: 2100, seats: 'Limited' },
        { id: 'bus_8', type: 'bus', operator: 'Shrinath Travels', category: 'Semi Sleeper', departure: '17:00', arrival: '01:00', duration: '8h', price: 499, rating: 4.3, reviews: 1200, seats: 'Available' }
    ],
    train: [
        { id: 'train_1', type: 'train', operator: 'Indian Railways', category: 'Express Train', departure: '09:30', arrival: '13:45', duration: '4h 15m', price: 899, rating: 4.5, reviews: 1800, class: 'Sleeper' },
        { id: 'train_2', type: 'train', operator: 'Indian Railways', category: 'Superfast Train', departure: '14:00', arrival: '18:30', duration: '4h 30m', price: 949, rating: 4.6, reviews: 2100, class: '3AC' },
        { id: 'train_3', type: 'train', operator: 'Indian Railways', category: 'Vande Bharat', departure: '07:00', arrival: '10:45', duration: '3h 45m', price: 1299, rating: 4.8, reviews: 3200, class: 'AC' },
        { id: 'train_4', type: 'train', operator: 'Indian Railways', category: 'Rajdhani', departure: '16:30', arrival: '20:00', duration: '3h 30m', price: 1799, rating: 4.9, reviews: 4500, class: '2AC' },
        { id: 'train_5', type: 'train', operator: 'Indian Railways', category: 'Sleeper Class', departure: '21:00', arrival: '05:30', duration: '8h 30m', price: 549, rating: 4.2, reviews: 1200, class: 'Sleeper' },
        { id: 'train_6', type: 'train', operator: 'Indian Railways', category: 'Chair Car', departure: '06:00', arrival: '12:30', duration: '6h 30m', price: 399, rating: 4.1, reviews: 800, class: 'CC' },
        { id: 'train_7', type: 'train', operator: 'Indian Railways', category: 'Express Train', departure: '11:00', arrival: '15:15', duration: '4h 15m', price: 879, rating: 4.4, reviews: 1600, class: 'Sleeper' },
        { id: 'train_8', type: 'train', operator: 'Indian Railways', category: 'Superfast Train', departure: '18:30', arrival: '23:00', duration: '4h 30m', price: 929, rating: 4.5, reviews: 1900, class: '3AC' }
    ],
    flight: [
        { id: 'flight_1', type: 'flight', operator: 'Air India', category: 'Economy', departure: '06:00', arrival: '08:30', duration: '2h 30m', price: 2499, rating: 4.4, reviews: 5200, seat_class: 'Economy' },
        { id: 'flight_2', type: 'flight', operator: 'IndiGo', category: 'Economy', departure: '09:15', arrival: '11:45', duration: '2h 30m', price: 1999, rating: 4.5, reviews: 6800, seat_class: 'Economy' },
        { id: 'flight_3', type: 'flight', operator: 'SpiceJet', category: 'Economy', departure: '12:00', arrival: '14:30', duration: '2h 30m', price: 1799, rating: 4.2, reviews: 4100, seat_class: 'Economy' },
        { id: 'flight_4', type: 'flight', operator: 'Vistara', category: 'Premium Economy', departure: '15:30', arrival: '18:00', duration: '2h 30m', price: 3499, rating: 4.7, reviews: 3200, seat_class: 'Premium Economy' },
        { id: 'flight_5', type: 'flight', operator: 'Air India', category: 'Business', departure: '19:00', arrival: '21:30', duration: '2h 30m', price: 5999, rating: 4.8, reviews: 2100, seat_class: 'Business' },
        { id: 'flight_6', type: 'flight', operator: 'IndiGo', category: 'Early Morning', departure: '05:00', arrival: '07:30', duration: '2h 30m', price: 2299, rating: 4.3, reviews: 2800, seat_class: 'Economy' },
        { id: 'flight_7', type: 'flight', operator: 'Air India', category: 'Late Night', departure: '22:00', arrival: '00:30', duration: '2h 30m', price: 1899, rating: 4.4, reviews: 1900, seat_class: 'Economy' },
        { id: 'flight_8', type: 'flight', operator: 'Vistara', category: 'Connecting Flight', departure: '08:00', arrival: '14:45', duration: '4h 45m', price: 2799, rating: 4.5, reviews: 3100, seat_class: 'Economy' }
    ],
    ship: [
        { id: 'ship_1', type: 'ship', operator: 'Coastal Cruises', category: 'Passenger Ferry', departure: '18:00', arrival: '06:00', duration: '12h', price: 1299, rating: 4.7, reviews: 892, cabin_type: 'Economy' },
        { id: 'ship_2', type: 'ship', operator: 'Island Tours', category: 'Island Ferry', departure: '07:00', arrival: '09:30', duration: '2h 30m', price: 399, rating: 4.3, reviews: 1200, cabin_type: 'Standard' },
        { id: 'ship_3', type: 'ship', operator: 'Luxury Ventures', category: 'Luxury Cruise', departure: '16:00', arrival: '12:00 (Next Day)', duration: '20h', price: 4999, rating: 4.9, reviews: 650, cabin_type: 'Luxury Suite' },
        { id: 'ship_4', type: 'ship', operator: 'Evening Cruises', category: 'Overnight Cruise', departure: '20:00', arrival: '08:00', duration: '12h', price: 1599, rating: 4.6, reviews: 750, cabin_type: 'Deluxe' },
        { id: 'ship_5', type: 'ship', operator: 'Budget Voyages', category: 'Economy Deck', departure: '06:00', arrival: '18:00', duration: '12h', price: 799, rating: 4.1, reviews: 580, cabin_type: 'Economy Deck' },
        { id: 'ship_6', type: 'ship', operator: 'Premium Seas', category: 'Premium Cabin', departure: '17:30', arrival: '05:30', duration: '12h', price: 2499, rating: 4.8, reviews: 920, cabin_type: 'Premium Cabin' },
        { id: 'ship_7', type: 'ship', operator: 'Coastal Cruises', category: 'Passenger Ferry', departure: '15:00', arrival: '03:00', duration: '12h', price: 1199, rating: 4.6, reviews: 750, cabin_type: 'Economy' },
        { id: 'ship_8', type: 'ship', operator: 'Island Tours', category: 'Island Ferry', departure: '10:00', arrival: '12:30', duration: '2h 30m', price: 449, rating: 4.4, reviews: 1400, cabin_type: 'Standard' }
    ]
};

// Store selected trip data for booking
let selectedTrip = null;
let filteredTrips = [];
let currentFilter = 'all';
let currentPriceMax = 10000;
let currentRatingMin = 4;

// Initialize search results page
function initializeSearchResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const filter = urlParams.get('type') || 'all';
    
    filterTrips(filter);
    renderResults();
    setupFilterListeners();
}

// Filter trips based on type
function filterTrips(type) {
    currentFilter = type;
    applyFilters();
}

function applyFilters() {
    let trips = [];

    if (currentFilter === 'all') {
        trips = [
            ...TRIPS_DATABASE.bus,
            ...TRIPS_DATABASE.train,
            ...TRIPS_DATABASE.flight,
            ...TRIPS_DATABASE.ship
        ];
    } else {
        trips = TRIPS_DATABASE[currentFilter] || [];
    }

    // Price & rating filters
    trips = trips.filter(trip => trip.price <= currentPriceMax && trip.rating >= currentRatingMin);

    // Sort by rating (highest first)
    filteredTrips = trips.sort((a, b) => b.rating - a.rating);
}

// Render trip results
function renderResults() {
    const resultsContainer = document.getElementById('trips-results');
    if (!resultsContainer) return;
    
    if (filteredTrips.length === 0) {
        resultsContainer.innerHTML = '<div class="text-center py-12"><p class="text-gray-500 text-lg">No trips found</p></div>';
        return;
    }
    
    resultsContainer.innerHTML = filteredTrips.map(trip => createTripCard(trip)).join('');

    const countEl = document.getElementById('results-count');
    if (countEl) {
        countEl.textContent = filteredTrips.length;
    }
    
    // Add click listeners to book buttons
    document.querySelectorAll('.trip-book-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const tripId = btn.dataset.tripId;
            selectAndBook(tripId);
        });
    });
}

// Create individual trip card
function createTripCard(trip) {
    const typeIcons = {
        bus: '<i class="fas fa-bus"></i>',
        train: '<i class="fas fa-train"></i>',
        flight: '<i class="fas fa-plane"></i>',
        ship: '<i class="fas fa-ship"></i>'
    };
    
    const typeColors = {
        bus: 'orange',
        train: 'green',
        flight: 'blue',
        ship: 'purple'
    };
    
    const color = typeColors[trip.type];
    const icon = typeIcons[trip.type];
    
    return `
        <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition border-l-4 border-${color}-500">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="flex items-center space-x-4">
                    <div class="text-3xl text-${color}-500">${icon}</div>
                    <div>
                        <h4 class="font-bold text-gray-900 capitalize">${trip.type}</h4>
                        <p class="text-sm text-gray-600">${trip.category} • ${trip.duration}</p>
                    </div>
                </div>
                <div class="flex items-center justify-center">
                    <div class="text-center">
                        <p class="text-2xl font-bold text-gray-900">${trip.departure} <span class="text-sm text-gray-600">→</span> ${trip.arrival}</p>
                        <p class="text-sm text-gray-600 mt-2">${trip.operator}</p>
                    </div>
                </div>
                <div class="flex flex-col items-end justify-between">
                    <div>
                        <p class="text-3xl font-bold text-${color}-600">₹${trip.price.toLocaleString()}</p>
                        <p class="text-xs text-gray-600 text-right">per person</p>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="text-yellow-400"><i class="fas fa-star"></i></span>
                        <span class="font-bold text-gray-900">${trip.rating.toFixed(1)}</span>
                        <span class="text-gray-600">(${(trip.reviews / 1000).toFixed(1)}k)</span>
                    </div>
                </div>
            </div>
            <div class="mt-4 pt-4 border-t border-gray-200 flex justify-end">
                <button class="trip-book-btn bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition" data-trip-id="${trip.id}">
                    <i class="fas fa-check mr-2"></i>Select & Book
                </button>
            </div>
        </div>
    `;
}

// Select trip and proceed to booking
function selectAndBook(tripId) {
    const trip = filteredTrips.find(t => t.id === tripId);
    if (!trip) return;
    
    selectedTrip = trip;
    
    // Store in sessionStorage for booking page
    sessionStorage.setItem('selectedTrip', JSON.stringify(trip));
    
    // Route to appropriate booking page based on transport type
    window.location.href = `booking-${trip.type}.html`;
}

// Setup filter listeners
function setupFilterListeners() {
    const filterCheckboxes = document.querySelectorAll('[data-filter]');
    const ratingCheckboxes = document.querySelectorAll('[data-rating]');
    const priceRange = document.getElementById('price-range');
    
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const isAll = checkbox.dataset.filter === 'all';
            if (isAll && checkbox.checked) {
                filterCheckboxes.forEach(cb => {
                    if (cb.dataset.filter !== 'all') cb.checked = false;
                });
            }
            if (!isAll && checkbox.checked) {
                filterCheckboxes.forEach(cb => {
                    if (cb.dataset.filter === 'all') cb.checked = false;
                });
            }

            const selectedFilters = Array.from(filterCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.dataset.filter);
            
            if (selectedFilters.includes('all')) {
                filterTrips('all');
            } else if (selectedFilters.length === 0) {
                filterTrips('all');
            } else if (selectedFilters.length === 1) {
                filterTrips(selectedFilters[0]);
            } else {
                // Multiple filters - show all matching
                let combined = [];
                selectedFilters.forEach(filter => {
                    if (TRIPS_DATABASE[filter]) {
                        combined.push(...TRIPS_DATABASE[filter]);
                    }
                });
                filteredTrips = combined
                    .filter(trip => trip.price <= currentPriceMax && trip.rating >= currentRatingMin)
                    .sort((a, b) => b.rating - a.rating);
            }
            
            renderResults();
        });
    });

    ratingCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const selected = Array.from(ratingCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => parseInt(cb.dataset.rating, 10));
            currentRatingMin = selected.length ? Math.max(...selected) : 0;
            applyFilters();
            renderResults();
        });
    });

    if (priceRange) {
        priceRange.addEventListener('input', () => {
            currentPriceMax = parseInt(priceRange.value, 10);
            applyFilters();
            renderResults();
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeSearchResults);
