/**
 * TravelHub - Smart Search Bar System
 * Full-featured JavaScript for intelligent travel booking search
 * Author: Professional Web Developer
 * Date: February 1, 2026
 * Version: 2.0 - Enhanced with AI, State Management & Accessibility
 */

// ============================================================================
// CONSTANTS & CONFIGURATION
// ============================================================================
const CONFIG = {
    STORAGE_KEY: 'travelhub_last_search',
    VALID_CITIES: ['Chennai', 'Bangalore', 'Delhi', 'Mumbai', 'Hyderabad', 'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Lucknow', 'Chandigarh', 'Indore', 'Surat', 'Vadodara', 'Nagpur'],
    TRANSPORT_TYPES: ['bus', 'train', 'flight', 'ship'],
    API_ENDPOINT: '/api/chat' // For AI assistant
};

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 TravelHub Smart Search System v2.0 initialized');
    
    initializeTransportButtons();
    initializeFormValidation();
    setMinDate();
    initializePassengerInput();
    restoreLastSearch();
    initializeAccessibility();
    initializeAIAssistantButton();
});

// ============================================================================
// 1. TRANSPORT MODE SELECTION & HIGHLIGHTING
// ============================================================================
function initializeTransportButtons() {
    const buttons = document.querySelectorAll('.transport-btn');
    const transportInput = document.getElementById('transport-type');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            
            // Remove active class from all buttons
            buttons.forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
                btn.removeAttribute('aria-pressed');
            });
            
            // Add active class to clicked button
            this.classList.remove('bg-gray-200', 'text-gray-700');
            this.classList.add('bg-blue-600', 'text-white');
            this.setAttribute('aria-pressed', 'true');
            
            // Set transport type value
            const transportType = this.getAttribute('data-transport');
            if (transportInput) {
                transportInput.value = transportType;
            }
            
            // Save to localStorage
            saveSearchState();
            
            console.log('✓ Transport mode selected:', transportType);
        });
    });
    
    // Set default transport mode (Bus) - MANUALLY without clicking
    if (buttons.length > 0 && transportInput) {
        transportInput.value = 'bus';
        buttons[0].classList.remove('bg-gray-200', 'text-gray-700');
        buttons[0].classList.add('bg-blue-600', 'text-white');
        buttons[0].setAttribute('aria-pressed', 'true');
    }
}

// ============================================================================
// 2. SET MINIMUM DATE TO TODAY
// ============================================================================
function setMinDate() {
    const dateInput = document.getElementById('travel-date');
    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const minDate = `${year}-${month}-${day}`;
        dateInput.setAttribute('min', minDate);
        console.log('📅 Minimum date set to:', minDate);
    }
}

// ============================================================================
// 3. PASSENGER INPUT VALIDATION
// ============================================================================
function initializePassengerInput() {
    const passengersInput = document.getElementById('passengers');
    if (passengersInput) {
        passengersInput.addEventListener('input', function() {
            let value = parseInt(this.value) || 1;
            
            // Ensure minimum value is 1
            if (value < 1) {
                this.value = 1;
            }
            // Ensure maximum value is 50 (reasonable limit)
            if (value > 50) {
                this.value = 50;
            }
            
            saveSearchState();
        });
    }
}

// ============================================================================
// 4. SMART INPUT HANDLING
// ============================================================================
function normalizeCity(city) {
    return city.trim().toLowerCase();
}

function validateCityInput(city) {
    // Remove extra spaces and trim
    city = city.trim();
    
    if (!city) return null;
    
    // Capitalize first letter of each word
    return city.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function handleLocationInput(event, locationType) {
    const input = event.target;
    const value = input.value.trim();
    
    // Normalize the input
    if (value) {
        input.value = value.replace(/  +/g, ' '); // Remove multiple spaces
    }
    
    // Save state
    saveSearchState();
    
    // Validate on blur
    if (event.type === 'blur' && value) {
        input.value = validateCityInput(value);
    }
}

// Add event listeners for location inputs
document.addEventListener('DOMContentLoaded', function() {
    const fromInput = document.getElementById('from-location');
    const toInput = document.getElementById('to-location');
    
    if (fromInput) {
        fromInput.addEventListener('input', (e) => handleLocationInput(e, 'from'));
        fromInput.addEventListener('blur', (e) => handleLocationInput(e, 'from'));
    }
    
    if (toInput) {
        toInput.addEventListener('input', (e) => handleLocationInput(e, 'to'));
        toInput.addEventListener('blur', (e) => handleLocationInput(e, 'to'));
    }
});

// ============================================================================
// 5. FORM VALIDATION & SEARCH SUBMISSION
// ============================================================================
function initializeFormValidation() {
    const searchForm = document.getElementById('search-form');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form values
            const transportType = document.getElementById('transport-type').value;
            const fromLocation = document.getElementById('from-location').value.trim();
            const toLocation = document.getElementById('to-location').value.trim();
            const travelDate = document.getElementById('travel-date').value;
            const passengers = parseInt(document.getElementById('passengers').value) || 1;
            
            // Validate
            const validation = validateSearchInputs(transportType, fromLocation, toLocation, travelDate, passengers);
            
            if (!validation.isValid) {
                showAlert(validation.errorMessage, 'error');
                return;
            }
            
            // All validations passed
            const searchData = {
                transportType,
                fromLocation: validateCityInput(fromLocation),
                toLocation: validateCityInput(toLocation),
                travelDate,
                passengers
            };
            
            // Save to localStorage
            localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(searchData));
            
            // Display summary before search
            displaySearchSummary(searchData);
        });
    }
}

function validateSearchInputs(transportType, fromLocation, toLocation, travelDate, passengers) {
    // 1. Check if transport type is selected
    if (!transportType) {
        return {
            isValid: false,
            errorMessage: '🚗 Please select a mode of transport (Bus, Train, Flight, or Ship).'
        };
    }
    
    // 2. Check if 'From' location is entered
    if (!fromLocation) {
        return {
            isValid: false,
            errorMessage: '📍 Please enter your origin location (From field).'
        };
    }
    
    // 3. Check if 'To' location is entered
    if (!toLocation) {
        return {
            isValid: false,
            errorMessage: '🗺️ Please enter your destination location (To field).'
        };
    }
    
    // 4. Check if 'From' and 'To' are not the same
    if (normalizeCity(fromLocation) === normalizeCity(toLocation)) {
        return {
            isValid: false,
            errorMessage: '⚠️ Origin and destination cannot be the same. Please enter different locations.'
        };
    }
    
    // 5. Check if date is selected
    if (!travelDate) {
        return {
            isValid: false,
            errorMessage: '📅 Please select a travel date.'
        };
    }
    
    // 6. Check if date is not in the past
    const selectedDate = new Date(travelDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        return {
            isValid: false,
            errorMessage: '⏰ Travel date cannot be in the past. Please select today or a future date.'
        };
    }
    
    // 7. Check passengers count
    if (!passengers || passengers < 1 || passengers > 50) {
        return {
            isValid: false,
            errorMessage: '👥 Number of passengers must be between 1 and 50.'
        };
    }
    
    return { isValid: true };
}

// ============================================================================
// 6. SEARCH SUMMARY MODAL & NAVIGATION
// ============================================================================
function displaySearchSummary(data) {
    const dateObj = new Date(data.travelDate);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);
    
    const transportIcons = {
        'bus': '🚌',
        'train': '🚆',
        'flight': '✈️',
        'ship': '🚢'
    };
    
    const transportIcon = transportIcons[data.transportType.toLowerCase()] || '🚗';
    const transportName = data.transportType.charAt(0).toUpperCase() + data.transportType.slice(1);
    
    const summaryHTML = `
        <div class="search-summary-overlay" id="summary-overlay" role="alertdialog" aria-labelledby="modal-title">
            <div class="search-summary-modal">
                <div class="modal-header">
                    <h2 id="modal-title">🎫 Search Summary</h2>
                    <button onclick="closeSummary()" class="close-btn" aria-label="Close dialog">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="summary-item">
                        <span class="label">Mode of Transport:</span>
                        <span class="value">${transportIcon} ${transportName}</span>
                    </div>
                    <div class="summary-item">
                        <span class="label">From:</span>
                        <span class="value">📍 ${data.fromLocation}</span>
                    </div>
                    <div class="summary-item">
                        <span class="label">To:</span>
                        <span class="value">📍 ${data.toLocation}</span>
                    </div>
                    <div class="summary-item">
                        <span class="label">Travel Date:</span>
                        <span class="value">📅 ${formattedDate}</span>
                    </div>
                    <div class="summary-item">
                        <span class="label">Passengers:</span>
                        <span class="value">👥 ${data.passengers} ${data.passengers === 1 ? 'Passenger' : 'Passengers'}</span>
                    </div>
                </div>
                <div class="modal-footer">
                    <button onclick="proceedToSearch()" class="btn-primary">
                        <i class="fas fa-search"></i> Proceed to Search Results
                    </button>
                    <button onclick="closeSummary()" class="btn-secondary">
                        Modify Search
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing summary
    const existingSummary = document.getElementById('summary-overlay');
    if (existingSummary) {
        existingSummary.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', summaryHTML);
    
    // Store search data
    window.searchData = data;
    
    // Animate modal
    setTimeout(() => {
        const modal = document.querySelector('.search-summary-modal');
        if (modal) {
            modal.style.transform = 'scale(1)';
            modal.style.opacity = '1';
        }
    }, 10);
    
    console.log('📊 Search summary displayed:', data);
}

function closeSummary() {
    const overlay = document.getElementById('summary-overlay');
    if (overlay) {
        const modal = overlay.querySelector('.search-summary-modal');
        modal.style.transform = 'scale(0.8)';
        modal.style.opacity = '0';
        
        setTimeout(() => {
            overlay.remove();
        }, 300);
    }
}

function proceedToSearch() {
    if (window.searchData) {
        const data = window.searchData;
        
        // Add loading spinner to button
        const btn = document.querySelector('.btn-primary');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.disabled = true;
        }
        
        // Construct query parameters
        const params = new URLSearchParams({
            from: data.fromLocation,
            to: data.toLocation,
            date: data.travelDate,
            passengers: data.passengers,
            type: data.transportType
        });
        
        // Navigate with a slight delay for UX
        setTimeout(() => {
            window.location.href = `search_results_&_filters.html?${params.toString()}`;
        }, 500);
        
        console.log('🔍 Navigating to search results:', data);
    }
}

// ============================================================================
// 7. ALERT SYSTEM
// ============================================================================
function showAlert(message, type = 'info') {
    const alertHTML = `
        <div class="custom-alert alert-${type}" id="custom-alert" role="status" aria-live="assertive">
            <div class="alert-content">
                <span class="alert-icon">
                    ${type === 'error' ? '❌' : type === 'success' ? '✅' : 'ℹ️'}
                </span>
                <span class="alert-message">${message}</span>
            </div>
            <button onclick="closeAlert()" class="alert-close" aria-label="Close alert">&times;</button>
        </div>
    `;
    
    const existingAlert = document.getElementById('custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', alertHTML);
    
    const duration = type === 'error' ? 5000 : 3000;
    setTimeout(() => {
        closeAlert();
    }, duration);
}

function closeAlert() {
    const alert = document.getElementById('custom-alert');
    if (alert) {
        alert.style.opacity = '0';
        alert.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            alert.remove();
        }, 300);
    }
}

// ============================================================================
// 8. FORM CLEARING
// ============================================================================
function clearForm() {
    const form = document.getElementById('search-form');
    if (form) {
        form.reset();
        
        // Reset transport type to Bus
        const buttons = document.querySelectorAll('.transport-btn');
        if (buttons.length > 0) {
            buttons[0].click();
        }
        
        // Clear localStorage
        localStorage.removeItem(CONFIG.STORAGE_KEY);
        
        showAlert('✨ Form cleared successfully! Start a new search.', 'success');
        console.log('🗑️ Form cleared and history removed');
    }
}

// ============================================================================
// 9. STATE MANAGEMENT (localStorage)
// ============================================================================
function saveSearchState() {
    const fromLocation = document.getElementById('from-location')?.value;
    const toLocation = document.getElementById('to-location')?.value;
    const travelDate = document.getElementById('travel-date')?.value;
    const passengers = document.getElementById('passengers')?.value;
    const transportType = document.getElementById('transport-type')?.value;
    
    const searchState = {
        from: fromLocation,
        to: toLocation,
        date: travelDate,
        passengers: passengers,
        type: transportType,
        timestamp: new Date().toISOString()
    };
    
    // Save as temporary state (not final search)
    sessionStorage.setItem('travelhub_current_state', JSON.stringify(searchState));
}

function restoreLastSearch() {
    const lastSearch = localStorage.getItem(CONFIG.STORAGE_KEY);
    
    if (lastSearch) {
        try {
            const data = JSON.parse(lastSearch);
            
            // Restore values
            const fromInput = document.getElementById('from-location');
            const toInput = document.getElementById('to-location');
            const dateInput = document.getElementById('travel-date');
            const passengersInput = document.getElementById('passengers');
            const transportInput = document.getElementById('transport-type');
            
            if (fromInput) fromInput.value = data.fromLocation || '';
            if (toInput) toInput.value = data.toLocation || '';
            if (dateInput) dateInput.value = data.travelDate || '';
            if (passengersInput) passengersInput.value = data.passengers || 1;
            if (transportInput) transportInput.value = data.transportType || 'bus';
            
            // Highlight the correct transport button
            const buttons = document.querySelectorAll('.transport-btn');
            buttons.forEach(btn => {
                if (btn.getAttribute('data-transport') === (data.transportType || 'bus')) {
                    btn.classList.remove('bg-gray-200', 'text-gray-700');
                    btn.classList.add('bg-blue-600', 'text-white');
                } else {
                    btn.classList.add('bg-gray-200', 'text-gray-700');
                    btn.classList.remove('bg-blue-600', 'text-white');
                }
            });
            
            console.log('📥 Last search restored from localStorage');
        } catch (e) {
            console.error('Error restoring search:', e);
        }
    }
}

function clearSearchHistory() {
    localStorage.removeItem(CONFIG.STORAGE_KEY);
    sessionStorage.removeItem('travelhub_current_state');
    showAlert('🗑️ Search history cleared!', 'info');
    console.log('📋 Search history cleared');
}

// ============================================================================
// 10. ACCESSIBILITY FEATURES
// ============================================================================
function initializeAccessibility() {
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('keydown', function(event) {
            // Enter key triggers search
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                searchForm.dispatchEvent(new Event('submit'));
            }
        });
    }
    
    // Add ARIA labels to transport buttons
    const buttons = document.querySelectorAll('.transport-btn');
    buttons.forEach(btn => {
        btn.setAttribute('role', 'radio');
        btn.setAttribute('tabindex', '0');
        const transport = btn.getAttribute('data-transport');
        btn.setAttribute('aria-label', `Select ${transport}`);
    });
}

// ============================================================================
// 11. AI ASSISTANT INTEGRATION
// ============================================================================
function initializeAIAssistantButton() {
    // Look for "Try AI Assistant" buttons
    const aiButtons = document.querySelectorAll('a[href="assi.html"], button[data-ai-action]');
    
    aiButtons.forEach(btn => {
        btn.addEventListener('click', function(event) {
            // Check if we have search data to pass
            const fromInput = document.getElementById('from-location');
            const toInput = document.getElementById('to-location');
            const dateInput = document.getElementById('travel-date');
            const passengersInput = document.getElementById('passengers');
            
            if (fromInput?.value && toInput?.value && dateInput?.value) {
                // We have search data, pass it to AI
                event.preventDefault();
                redirectToAIAssistant();
                return;
            }
            
            // No search data, just navigate normally
            window.location.href = 'assi.html';
        });
    });
}

function redirectToAIAssistant() {
    const fromLocation = document.getElementById('from-location')?.value || '';
    const toLocation = document.getElementById('to-location')?.value || '';
    const travelDate = document.getElementById('travel-date')?.value || '';
    const passengers = document.getElementById('passengers')?.value || 1;
    
    // Validate that we have minimum data
    if (!fromLocation || !toLocation || !travelDate) {
        window.location.href = 'assi.html';
        return;
    }
    
    // Format the date
    const dateObj = new Date(travelDate);
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);
    
    // Create AI prompt
    const aiPrompt = `Plan my trip from ${fromLocation} to ${toLocation} on ${formattedDate} for ${passengers} passenger(s)`;
    
    // Store in sessionStorage for assi.html to retrieve
    sessionStorage.setItem('ai_initial_prompt', aiPrompt);
    
    console.log('🤖 Redirecting to AI Assistant with prompt:', aiPrompt);
    
    window.location.href = 'assi.html';
}

// ============================================================================
// 12. EXPORT FUNCTIONS TO GLOBAL SCOPE
// ============================================================================
window.closeSummary = closeSummary;
window.proceedToSearch = proceedToSearch;
window.closeAlert = closeAlert;
window.clearForm = clearForm;
window.clearSearchHistory = clearSearchHistory;
window.redirectToAIAssistant = redirectToAIAssistant;

// ============================================================================
// INITIALIZATION COMPLETE
// ============================================================================
console.log('✅ TravelHub Smart Search System v2.0 loaded successfully!');
console.log('Features: Validation, Transport Detection, Smart Inputs, AI Mode, State Management, Accessibility');
console.log('Date: February 1, 2026');

