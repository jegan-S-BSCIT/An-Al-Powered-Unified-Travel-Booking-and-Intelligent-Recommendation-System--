// Set minimum dates to today
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.min = today;
    });
    
    const datetimeInputs = document.querySelectorAll('input[type="datetime-local"]');
    const now = new Date();
    const datetimeMin = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    datetimeInputs.forEach(input => {
        input.min = datetimeMin;
    });
});

// Tab switching functionality
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Swap locations function
function swapLocations() {
    const from = document.getElementById('fromFlight');
    const to = document.getElementById('toFlight');
    const temp = from.value;
    from.value = to.value;
    to.value = temp;
}

// Trip type radio button handling
const tripTypeRadios = document.querySelectorAll('input[name="tripType"]');
const returnDateGroup = document.getElementById('returnDateGroup');

tripTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'oneway') {
            returnDateGroup.style.display = 'none';
            document.getElementById('returnDate').required = false;
        } else {
            returnDateGroup.style.display = 'block';
            document.getElementById('returnDate').required = true;
        }
    });
});

// Flight form submission
document.getElementById('flightForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const from = document.getElementById('fromFlight').value;
    const to = document.getElementById('toFlight').value;
    const departDate = document.getElementById('departDate').value;
    const returnDate = document.getElementById('returnDate').value;
    const passengers = document.getElementById('passengers').value;
    const flightClass = document.getElementById('flightClass').value;
    const tripType = document.querySelector('input[name="tripType"]:checked').value;
    
    showResults('flights', {
        from, to, departDate, returnDate, passengers, flightClass, tripType
    });
});

// Hotel form submission
document.getElementById('hotelForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const destination = document.getElementById('hotelDestination').value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const rooms = document.getElementById('rooms').value;
    const guests = document.getElementById('guests').value;
    const roomType = document.getElementById('roomType').value;
    
    showResults('hotels', {
        destination, checkIn, checkOut, rooms, guests, roomType
    });
});

// Car form submission
document.getElementById('carForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const pickupLocation = document.getElementById('pickupLocation').value;
    const dropoffLocation = document.getElementById('dropoffLocation').value || pickupLocation;
    const pickupDateTime = document.getElementById('pickupDateTime').value;
    const dropoffDateTime = document.getElementById('dropoffDateTime').value;
    const carType = document.getElementById('carType').value;
    
    showResults('cars', {
        pickupLocation, dropoffLocation, pickupDateTime, dropoffDateTime, carType
    });
});

// Show results function
function showResults(type, data) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContainer = document.getElementById('resultsContainer');
    
    resultsContainer.innerHTML = '';
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    let results = [];
    
    if (type === 'flights') {
        results = [
            {
                title: 'Economy Direct Flight',
                price: '$299',
                details: `${data.from} → ${data.to}<br>Departure: ${formatDate(data.departDate)}<br>${data.returnDate ? `Return: ${formatDate(data.returnDate)}<br>` : ''}${data.passengers} passenger(s)<br>Non-stop flight`,
                data: data
            },
            {
                title: 'Business Class',
                price: '$899',
                details: `${data.from} → ${data.to}<br>Departure: ${formatDate(data.departDate)}<br>${data.returnDate ? `Return: ${formatDate(data.returnDate)}<br>` : ''}${data.passengers} passenger(s)<br>Premium lounge access`,
                data: data
            },
            {
                title: 'Economy with 1 Stop',
                price: '$199',
                details: `${data.from} → ${data.to}<br>Departure: ${formatDate(data.departDate)}<br>${data.returnDate ? `Return: ${formatDate(data.returnDate)}<br>` : ''}${data.passengers} passenger(s)<br>1 stop`,
                data: data
            }
        ];
    } else if (type === 'hotels') {
        results = [
            {
                title: 'Luxury Hotel',
                price: '$250/night',
                details: `${data.destination}<br>Check-in: ${formatDate(data.checkIn)}<br>Check-out: ${formatDate(data.checkOut)}<br>${data.rooms} room(s), ${data.guests} guest(s)<br>5-star rating`,
                data: data
            },
            {
                title: 'Business Hotel',
                price: '$150/night',
                details: `${data.destination}<br>Check-in: ${formatDate(data.checkIn)}<br>Check-out: ${formatDate(data.checkOut)}<br>${data.rooms} room(s), ${data.guests} guest(s)<br>Free WiFi & Breakfast`,
                data: data
            },
            {
                title: 'Budget Hotel',
                price: '$80/night',
                details: `${data.destination}<br>Check-in: ${formatDate(data.checkIn)}<br>Check-out: ${formatDate(data.checkOut)}<br>${data.rooms} room(s), ${data.guests} guest(s)<br>Clean & Comfortable`,
                data: data
            }
        ];
    } else if (type === 'cars') {
        results = [
            {
                title: 'Economy Car',
                price: '$35/day',
                details: `Pick-up: ${data.pickupLocation}<br>Drop-off: ${data.dropoffLocation}<br>From: ${formatDateTime(data.pickupDateTime)}<br>To: ${formatDateTime(data.dropoffDateTime)}<br>Fuel efficient`,
                data: data
            },
            {
                title: 'SUV',
                price: '$75/day',
                details: `Pick-up: ${data.pickupLocation}<br>Drop-off: ${data.dropoffLocation}<br>From: ${formatDateTime(data.pickupDateTime)}<br>To: ${formatDateTime(data.dropoffDateTime)}<br>Spacious & Comfortable`,
                data: data
            },
            {
                title: 'Luxury Car',
                price: '$150/day',
                details: `Pick-up: ${data.pickupLocation}<br>Drop-off: ${data.dropoffLocation}<br>From: ${formatDateTime(data.pickupDateTime)}<br>To: ${formatDateTime(data.dropoffDateTime)}<br>Premium experience`,
                data: data
            }
        ];
    }
    
    results.forEach(result => {
        const card = createResultCard(result, type);
        resultsContainer.appendChild(card);
    });
}

// Create result card
function createResultCard(result, type) {
    const card = document.createElement('div');
    card.className = 'result-card';
    
    card.innerHTML = `
        <div class="result-header">
            <div class="result-title">${result.title}</div>
            <div class="result-price">${result.price}</div>
        </div>
        <div class="result-details">${result.details}</div>
        <button class="book-button" onclick='bookNow(${JSON.stringify(result).replace(/'/g, "&#39;")}, "${type}")'>
            Book Now
        </button>
    `;
    
    return card;
}

// Book now function
function bookNow(result, type) {
    const modal = document.getElementById('confirmModal');
    const modalBody = document.getElementById('modalBody');
    
    let confirmationNumber = 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    modalBody.innerHTML = `
        <p><strong>Confirmation Number:</strong> ${confirmationNumber}</p>
        <p><strong>Type:</strong> ${type.charAt(0).toUpperCase() + type.slice(1)}</p>
        <p><strong>Option:</strong> ${result.title}</p>
        <p><strong>Price:</strong> ${result.price}</p>
        <hr style="margin: 1rem 0; border: none; border-top: 1px solid #e0e0e0;">
        <p style="color: #666; font-size: 0.9rem;">A confirmation email has been sent to your registered email address.</p>
    `;
    
    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('confirmModal').style.display = 'none';
}

// Close modal on X click
document.querySelector('.close').addEventListener('click', closeModal);

// Close modal on outside click
window.addEventListener('click', (e) => {
    const modal = document.getElementById('confirmModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Format datetime
function formatDateTime(datetimeString) {
    const date = new Date(datetimeString);
    return date.toLocaleString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit', 
        minute: '2-digit' 
    });
}
