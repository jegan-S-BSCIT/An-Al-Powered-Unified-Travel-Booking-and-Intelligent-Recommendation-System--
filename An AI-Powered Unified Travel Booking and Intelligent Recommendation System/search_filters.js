/**
 * TravelHub - Search & Filter Functionality
 * Handles real-time filtering and search operations
 */

// Sample data for all transport options
const allTransportOptions = [
    {
        id: 1,
        type: 'flight',
        name: 'Air India',
        from: 'Mumbai',
        to: 'Delhi',
        departureTime: '08:00',
        arrivalTime: '10:30',
        duration: '2h 30m',
        price: 2499,
        rating: 4.8,
        reviews: 2300,
        category: 'Direct Flight',
        icon: 'fa-plane',
        color: 'blue'
    },
    {
        id: 2,
        type: 'train',
        name: 'Indian Railways',
        from: 'Mumbai',
        to: 'Delhi',
        departureTime: '09:30',
        arrivalTime: '13:45',
        duration: '4h 15m',
        price: 899,
        rating: 4.5,
        reviews: 1800,
        category: 'Express',
        icon: 'fa-train',
        color: 'green'
    },
    {
        id: 3,
        type: 'bus',
        name: 'Volvo Travels',
        from: 'Mumbai',
        to: 'Delhi',
        departureTime: '22:00',
        arrivalTime: '06:00',
        duration: '8h',
        price: 599,
        rating: 4.6,
        reviews: 3100,
        category: 'AC Sleeper',
        icon: 'fa-bus',
        color: 'orange'
    },
    {
        id: 4,
        type: 'ship',
        name: 'Coastal Cruises',
        from: 'Mumbai',
        to: 'Goa',
        departureTime: '18:00',
        arrivalTime: '06:00',
        duration: '12h',
        price: 1299,
        rating: 4.7,
        reviews: 892,
        category: 'Cruise',
        icon: 'fa-ship',
        color: 'purple'
    },
    {
        id: 5,
        type: 'flight',
        name: 'IndiGo',
        from: 'Bangalore',
        to: 'Mumbai',
        departureTime: '06:30',
        arrivalTime: '08:15',
        duration: '1h 45m',
        price: 3299,
        rating: 4.7,
        reviews: 4500,
        category: 'Direct Flight',
        icon: 'fa-plane',
        color: 'blue'
    },
    {
        id: 6,
        type: 'flight',
        name: 'SpiceJet',
        from: 'Chennai',
        to: 'Kolkata',
        departureTime: '15:45',
        arrivalTime: '18:00',
        duration: '2h 15m',
        price: 2899,
        rating: 4.6,
        reviews: 3200,
        category: 'Direct Flight',
        icon: 'fa-plane',
        color: 'blue'
    },
    {
        id: 7,
        type: 'train',
        name: 'Rajdhani Express',
        from: 'Delhi',
        to: 'Mumbai',
        departureTime: '16:55',
        arrivalTime: '08:35',
        duration: '15h 40m',
        price: 1499,
        rating: 4.8,
        reviews: 5600,
        category: 'AC First Class',
        icon: 'fa-train',
        color: 'green'
    },
    {
        id: 8,
        type: 'train',
        name: 'Shatabdi Express',
        from: 'Delhi',
        to: 'Chandigarh',
        departureTime: '07:20',
        arrivalTime: '10:55',
        duration: '3h 35m',
        price: 749,
        rating: 4.7,
        reviews: 2800,
        category: 'AC Chair Car',
        icon: 'fa-train',
        color: 'green'
    },
    {
        id: 9,
        type: 'bus',
        name: 'RedBus Luxury',
        from: 'Bangalore',
        to: 'Chennai',
        departureTime: '23:00',
        arrivalTime: '05:30',
        duration: '6h 30m',
        price: 799,
        rating: 4.5,
        reviews: 2200,
        category: 'AC Sleeper',
        icon: 'fa-bus',
        color: 'orange'
    },
    {
        id: 10,
        type: 'bus',
        name: 'VRL Travels',
        from: 'Pune',
        to: 'Goa',
        departureTime: '21:30',
        arrivalTime: '08:00',
        duration: '10h 30m',
        price: 899,
        rating: 4.4,
        reviews: 1900,
        category: 'AC Seater',
        icon: 'fa-bus',
        color: 'orange'
    },
    {
        id: 11,
        type: 'ship',
        name: 'Island Ferries',
        from: 'Chennai',
        to: 'Port Blair',
        departureTime: '08:00',
        arrivalTime: '08:00',
        duration: '24h',
        price: 3999,
        rating: 4.2,
        reviews: 456,
        category: 'Luxury Cruise',
        icon: 'fa-ship',
        color: 'purple'
    },
    {
        id: 12,
        type: 'flight',
        name: 'Vistara',
        from: 'Hyderabad',
        to: 'Delhi',
        departureTime: '11:30',
        arrivalTime: '13:45',
        duration: '2h 15m',
        price: 4599,
        rating: 4.9,
        reviews: 6700,
        category: 'Premium Economy',
        icon: 'fa-plane',
        color: 'blue'
    },
    {
        id: 13,
        type: 'train',
        name: 'Duronto Express',
        from: 'Kolkata',
        to: 'Delhi',
        departureTime: '20:30',
        arrivalTime: '14:05',
        duration: '17h 35m',
        price: 1699,
        rating: 4.6,
        reviews: 3400,
        category: 'Non-Stop AC',
        icon: 'fa-train',
        color: 'green'
    },
    {
        id: 14,
        type: 'bus',
        name: 'SRS Travels',
        from: 'Hyderabad',
        to: 'Bangalore',
        departureTime: '22:45',
        arrivalTime: '06:15',
        duration: '7h 30m',
        price: 699,
        rating: 4.3,
        reviews: 1500,
        category: 'AC Semi-Sleeper',
        icon: 'fa-bus',
        color: 'orange'
    },
    {
        id: 15,
        type: 'ship',
        name: 'Scenic Cruises',
        from: 'Kochi',
        to: 'Lakshadweep',
        departureTime: '14:00',
        arrivalTime: '10:00',
        duration: '20h',
        price: 5499,
        rating: 4.8,
        reviews: 678,
        category: 'Island Hopping',
        icon: 'fa-ship',
        color: 'purple'
    }
];

// Filter state
let filterState = {
    transportTypes: [],
    priceRange: 10000,
    minRating: 0,
    sortBy: 'recommended',
    searchFrom: '',
    searchTo: '',
    searchDate: '',
    passengers: 1
};

let filteredResults = [...allTransportOptions];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    initializeFilters();
    initializeSearchForm();
    initializeSorting();
    renderResults();
});

/**
 * Initialize filter checkboxes
 */
function initializeFilters() {
    // Transport type filters
    const transportCheckboxes = document.querySelectorAll('input[type="checkbox"]');
    transportCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleFilterChange);
    });

    // Price range slider
    const priceSlider = document.querySelector('input[type="range"]');
    if (priceSlider) {
        priceSlider.addEventListener('input', function () {
            filterState.priceRange = parseInt(this.value);
            updatePriceDisplay(this.value);
            applyFilters();
        });
        updatePriceDisplay(priceSlider.value);
    }
}

/**
 * Initialize search form
 */
function initializeSearchForm() {
    const searchForm = document.querySelector('form');
    if (searchForm) {
        const fromInput = searchForm.querySelector('input[placeholder="Enter origin"]');
        const toInput = searchForm.querySelector('input[placeholder="Enter destination"]');
        const dateInput = searchForm.querySelector('input[type="date"]');
        const passengersSelect = searchForm.querySelector('select');

        // Populate with URL parameters if present
        const urlParams = new URLSearchParams(window.location.search);
        if (fromInput && urlParams.get('from')) fromInput.value = urlParams.get('from');
        if (toInput && urlParams.get('to')) toInput.value = urlParams.get('to');
        if (dateInput && urlParams.get('date')) dateInput.value = urlParams.get('date');
        if (passengersSelect && urlParams.get('passengers')) passengersSelect.value = urlParams.get('passengers');

        // Handle 'type' parameter for transport mode
        const typeParam = urlParams.get('type');
        if (typeParam) {
            const type = typeParam.toLowerCase();
            // Update filter state
            if (!filterState.transportTypes.includes(type)) {
                filterState.transportTypes.push(type);
            }
            // Update UI checkboxes
            const checkboxes = document.querySelectorAll('input[type="checkbox"]');
            checkboxes.forEach(cb => {
                const label = cb.closest('label');
                if (label && label.textContent.toLowerCase().includes(type)) {
                    cb.checked = true;
                }
            });
        }

        // Add live search
        if (fromInput) {
            fromInput.addEventListener('input', function () {
                filterState.searchFrom = this.value.toLowerCase();
                applyFilters();
            });
        }
        if (toInput) {
            toInput.addEventListener('input', function () {
                filterState.searchTo = this.value.toLowerCase();
                applyFilters();
            });
        }

        // Prevent form submission, apply filters instead
        searchForm.addEventListener('submit', function (e) {
            e.preventDefault();
            applyFilters();
        });
    }
}

/**
 * Initialize sorting dropdown
 */
function initializeSorting() {
    const sortSelect = document.querySelector('select[class*="border-2"]');
    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            filterState.sortBy = this.value.toLowerCase();
            applyFilters();
        });
    }
}

/**
 * Handle filter checkbox changes
 */
function handleFilterChange(e) {
    const checkbox = e.target;
    const label = checkbox.closest('label');

    if (!label) return;

    const labelText = label.textContent.trim().toLowerCase();

    // Handle "All Types" checkbox
    if (labelText.includes('all types')) {
        const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
        allCheckboxes.forEach(cb => {
            if (cb !== checkbox) {
                cb.checked = checkbox.checked;
            }
        });
        filterState.transportTypes = checkbox.checked ? [] : [];
    }
    // Handle transport type checkboxes
    else if (labelText.includes('bus') || labelText.includes('train') ||
        labelText.includes('flight') || labelText.includes('ship')) {
        let type = '';
        if (labelText.includes('bus')) type = 'bus';
        else if (labelText.includes('train')) type = 'train';
        else if (labelText.includes('flight')) type = 'flight';
        else if (labelText.includes('ship')) type = 'ship';

        if (checkbox.checked) {
            if (!filterState.transportTypes.includes(type)) {
                filterState.transportTypes.push(type);
            }
        } else {
            filterState.transportTypes = filterState.transportTypes.filter(t => t !== type);
        }
    }
    // Handle rating checkboxes
    else if (labelText.includes('star')) {
        if (labelText.includes('5')) {
            filterState.minRating = checkbox.checked ? 5.0 : 0;
        } else if (labelText.includes('4')) {
            filterState.minRating = checkbox.checked ? 4.0 : 0;
        }
    }

    applyFilters();
}

/**
 * Apply all filters
 */
function applyFilters() {
    filteredResults = allTransportOptions.filter(option => {
        // Transport type filter
        if (filterState.transportTypes.length > 0 &&
            !filterState.transportTypes.includes(option.type)) {
            return false;
        }

        // Price filter
        if (option.price > filterState.priceRange) {
            return false;
        }

        // Rating filter
        if (option.rating < filterState.minRating) {
            return false;
        }

        // Search from location
        if (filterState.searchFrom &&
            !option.from.toLowerCase().includes(filterState.searchFrom)) {
            return false;
        }

        // Search to location
        if (filterState.searchTo &&
            !option.to.toLowerCase().includes(filterState.searchTo)) {
            return false;
        }

        return true;
    });

    // Apply sorting
    sortResults();

    // Render results
    renderResults();
}

/**
 * Sort results based on selected option
 */
function sortResults() {
    const sortBy = filterState.sortBy.toLowerCase();

    if (sortBy.includes('price: low to high')) {
        filteredResults.sort((a, b) => a.price - b.price);
    } else if (sortBy.includes('price: high to low')) {
        filteredResults.sort((a, b) => b.price - a.price);
    } else if (sortBy.includes('rating')) {
        filteredResults.sort((a, b) => b.rating - a.rating);
    } else if (sortBy.includes('fastest')) {
        filteredResults.sort((a, b) => {
            const durationA = parseDuration(a.duration);
            const durationB = parseDuration(b.duration);
            return durationA - durationB;
        });
    }
    // Default: Recommended (by rating and reviews)
    else {
        filteredResults.sort((a, b) => {
            const scoreA = a.rating * Math.log(a.reviews + 1);
            const scoreB = b.rating * Math.log(b.reviews + 1);
            return scoreB - scoreA;
        });
    }
}

/**
 * Parse duration string to minutes
 */
function parseDuration(duration) {
    const hours = duration.match(/(\d+)h/);
    const minutes = duration.match(/(\d+)m/);
    return (hours ? parseInt(hours[1]) * 60 : 0) + (minutes ? parseInt(minutes[1]) : 0);
}

/**
 * Render results to the page
 */
function renderResults() {
    const resultsContainer = document.querySelector('.space-y-6');
    const countElement = document.querySelector('h3 span');

    if (!resultsContainer) return;

    // Update count
    if (countElement) {
        countElement.textContent = filteredResults.length;
    }

    // Show filter notification
    showFilterNotification();

    // Clear existing results
    resultsContainer.innerHTML = '';

    // Render each result
    filteredResults.forEach(option => {
        const card = createResultCard(option);
        resultsContainer.appendChild(card);
    });

    // Show "no results" message if empty
    if (filteredResults.length === 0) {
        resultsContainer.innerHTML = `
            <div class="bg-white p-12 rounded-xl shadow-lg text-center">
                <i class="fas fa-search text-6xl text-gray-300 mb-4"></i>
                <h3 class="text-2xl font-bold text-gray-900 mb-2">No Results Found</h3>
                <p class="text-gray-600">Try adjusting your filters or search criteria</p>
                <button onclick="resetFilters()" class="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                    <i class="fas fa-redo mr-2"></i>Reset Filters
                </button>
            </div>
        `;
    }
}

/**
 * Show filter notification
 */
function showFilterNotification() {
    const activeFilters = [];

    if (filterState.transportTypes.length > 0) {
        activeFilters.push(`${filterState.transportTypes.length} transport type(s)`);
    }
    if (filterState.priceRange < 10000) {
        activeFilters.push(`max ₹${filterState.priceRange}`);
    }
    if (filterState.minRating > 0) {
        activeFilters.push(`${filterState.minRating}+ rating`);
    }
    if (filterState.searchFrom) {
        activeFilters.push(`from ${filterState.searchFrom}`);
    }
    if (filterState.searchTo) {
        activeFilters.push(`to ${filterState.searchTo}`);
    }

    // Remove existing notification
    const existingNotif = document.querySelector('.filter-notification');
    if (existingNotif) {
        existingNotif.remove();
    }

    // Show new notification if filters are active
    if (activeFilters.length > 0) {
        const notification = document.createElement('div');
        notification.className = 'filter-notification bg-blue-50 border-l-4 border-blue-600 p-4 mb-4 rounded-lg';
        notification.innerHTML = `
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-2">
                    <i class="fas fa-filter text-blue-600"></i>
                    <span class="text-sm text-gray-700">
                        <strong>Active Filters:</strong> ${activeFilters.join(', ')}
                    </span>
                </div>
                <button onclick="resetFilters()" class="text-blue-600 hover:text-blue-800 text-sm font-semibold">
                    Clear All
                </button>
            </div>
        `;

        const resultsContainer = document.querySelector('.lg\\:col-span-3');
        if (resultsContainer) {
            resultsContainer.insertBefore(notification, resultsContainer.firstChild);
        }
    }
}

/**
 * Reset all filters
 */
function resetFilters() {
    filterState = {
        transportTypes: [],
        priceRange: 10000,
        minRating: 0,
        sortBy: 'recommended',
        searchFrom: '',
        searchTo: '',
        searchDate: '',
        passengers: 1
    };

    // Reset all checkboxes
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);

    // Reset price slider
    const priceSlider = document.querySelector('input[type="range"]');
    if (priceSlider) {
        priceSlider.value = 10000;
        updatePriceDisplay(10000);
    }

    // Reset form inputs
    const form = document.querySelector('form');
    if (form) {
        form.reset();
    }

    // Reapply filters
    applyFilters();
}


/**
 * Create a result card element
 */
function createResultCard(option) {
    const card = document.createElement('div');
    card.className = `bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition border-l-4 border-${option.color}-500`;

    card.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="flex items-center space-x-4">
                <div class="text-3xl text-${option.color}-500">
                    <i class="fas ${option.icon}"></i>
                </div>
                <div>
                    <h4 class="font-bold text-gray-900">${capitalizeFirstLetter(option.type)}</h4>
                    <p class="text-sm text-gray-600">${option.category} • ${option.duration}</p>
                </div>
            </div>
            <div class="flex items-center justify-center">
                <div class="text-center">
                    <p class="text-2xl font-bold text-gray-900">
                        ${option.departureTime} 
                        <span class="text-sm text-gray-600">→</span> 
                        ${option.arrivalTime}
                    </p>
                    <p class="text-sm text-gray-600 mt-2">${option.name}</p>
                    <p class="text-xs text-gray-500 mt-1">${option.from} → ${option.to}</p>
                </div>
            </div>
            <div class="flex flex-col items-end justify-between">
                <div>
                    <p class="text-3xl font-bold text-${option.color}-600">₹${option.price.toLocaleString()}</p>
                    <p class="text-xs text-gray-600 text-right">per person</p>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="text-yellow-400"><i class="fas fa-star"></i></span>
                    <span class="font-bold text-gray-900">${option.rating}</span>
                    <span class="text-gray-600">(${formatReviews(option.reviews)})</span>
                </div>
            </div>
        </div>
            <button onclick='selectTicket(${JSON.stringify(option).replace(/'/g, "&#39;")})'
               class="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition cursor-pointer">
                <i class="fas fa-check mr-2"></i>Select & Book
            </button>
        </div>
    `;

    return card;
}

/**
 * Update price display
 */
function updatePriceDisplay(value) {
    const priceDisplays = document.querySelectorAll('.flex.justify-between.text-sm.text-gray-600 span');
    if (priceDisplays.length >= 2) {
        priceDisplays[1].textContent = `₹${parseInt(value).toLocaleString()}+`;
    }
}

/**
 * Helper functions
 */
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function formatReviews(count) {
    if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'k';
    }
    return count.toString();
}


/**
 * Handle ticket selection and navigation
 */
function selectTicket(option) {
    localStorage.setItem("selectedTicket", JSON.stringify(option));
    window.location.href = "advancedbooking.html";
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { allTransportOptions, applyFilters };
}
