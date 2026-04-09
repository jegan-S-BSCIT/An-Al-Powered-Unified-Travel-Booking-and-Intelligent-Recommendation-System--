# 🎯 Smart Search Bar - Quick Reference Guide

## What Changed?

### Before (v1.0)
- Static form validation
- No state persistence
- Basic error handling
- No AI integration
- Limited accessibility

### After (v2.0)
- ✨ Intelligent validation (7-step process)
- 💾 State management (localStorage + sessionStorage)
- 🎨 Smart UX (modals, alerts, loading spinners)
- 🤖 AI Assistant integration
- ♿ Full accessibility support
- 📱 Responsive design
- ⌨️ Keyboard navigation

---

## 🚀 How to Use

### For End Users

#### Basic Search
1. Navigate to [index.html](http://localhost:5000)
2. Select transport type (Bus, Train, Flight, Ship)
3. Enter From location (e.g., "Chennai")
4. Enter To location (e.g., "Bangalore")
5. Select travel date (today or future)
6. Enter number of passengers (1-50)
7. Click **"Search Tickets"** button

#### Using AI Assistant
1. Fill in the search form
2. Click **"Try AI Assistant"** button
3. AI receives: `"Plan my trip from {From} to {To} on {Date} for {Passengers} passenger(s)"`
4. Chat starts automatically with your trip details

#### Clearing Search
1. Click **"Clear"** button
2. Form resets to defaults
3. Search history cleared
4. Ready for new search

---

## 🛠️ How to Customize

### Add More Cities
**File:** `script.js` (Line 19)
```javascript
const CONFIG = {
  // Add your cities here:
  VALID_CITIES: ['Chennai', 'Bangalore', 'Delhi', 'YourCity'],
  // ...
};
```

### Change Default Transport
**File:** `script.js` (Line 65)
```javascript
if (buttons.length > 0 && transportInput) {
  transportInput.value = 'train';  // Change from 'bus' to any transport
  // ...
}
```

### Modify Error Messages
**File:** `script.js` (Function: `validateSearchInputs`)
```javascript
return {
  isValid: false,
  errorMessage: '🚗 Your custom error message here'
};
```

### Adjust Date Restrictions
**File:** `script.js` (Function: `validateSearchInputs`)
```javascript
// Change this line to allow further future dates
if (selectedDate < today) { ... }
```

### Change localStorage Key
**File:** `script.js` (Line 16)
```javascript
STORAGE_KEY: 'your_custom_key_here'
```

---

## 📊 Data Flow Diagram

```
┌─────────────────┐
│  User Opens    │
│  index.html    │
└────────┬────────┘
         │
         ├─→ [Restore Previous Search from localStorage]
         │
         ▼
┌─────────────────┐
│  Fill Form:    │
│  - Transport   │
│  - From City   │
│  - To City     │
│  - Date        │
│  - Passengers  │
└────────┬────────┘
         │
         ▼
    [Form Submitted]
         │
         ├─→ [7-Step Validation]
         │
         ├─→ Validation Failed?
         │   └─→ Show Error Alert
         │       └─→ Form stays on page
         │
         ├─→ Validation Passed?
         │   └─→ Save to localStorage
         │   └─→ Display Summary Modal
         │
         ▼
┌─────────────────┐     
│  User Reviews   │     [Can also click:
│  Search Summary │      - Modify Search
│  and Confirms   │      - Try AI Assistant]
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│ Navigate to search_results_&_filters.html│
│ with Query Parameters:                   │
│ ?from=Chennai&to=Bangalore&date=...   │
└─────────────────────────────────────────┘
```

---

## 🔍 Key Features

### 1. Transport Type Selection
- 4 transport modes: Bus, Train, Flight, Ship
- Visual active state (blue highlight)
- Type persists in hidden input field
- Persisted across page reloads

### 2. Input Validation
```
✓ Transport selected
✓ From location not empty
✓ To location not empty  
✓ From ≠ To
✓ Date selected
✓ Date not in past
✓ Passengers between 1-50
```

### 3. Smart Normalization
```javascript
Input:  "   NEW delhi   "
Output: "New Delhi"

Input:  "BANGALORE"
Output: "Bangalore"

Input:  "   multiple   spaces   "
Output: "Multiple Spaces"
```

### 4. Search Summary Modal
Shows formatted summary before navigation:
- Transport icon + name
- From and To locations
- Travel date (formatted)
- Number of passengers

### 5. AI Integration
Auto-fills chat with:
```
"Plan my trip from Chennai to Bangalore on February 15, 2026 for 2 passengers"
```

### 6. State Persistence
**localStorage:** Survives browser close
- Used for: Last successful search
- Retrieved on: Page reload

**sessionStorage:** Session-only storage
- Used for: Current form state
- Used for: AI initial prompt

---

## ⚙️ Configuration Reference

### All Available Options
```javascript
const CONFIG = {
  // Storage key for localStorage
  STORAGE_KEY: 'travelhub_last_search',
  
  // Valid city names (for validation)
  VALID_CITIES: [
    'Chennai', 'Bangalore', 'Delhi', 'Mumbai', 'Hyderabad',
    'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Lucknow',
    'Chandigarh', 'Indore', 'Surat', 'Vadodara', 'Nagpur'
  ],
  
  // Available transport types
  TRANSPORT_TYPES: ['bus', 'train', 'flight', 'ship'],
  
  // API endpoint for AI
  API_ENDPOINT: '/api/chat'
};
```

---

## 🎨 Styling Reference

### Color Scheme
- **Primary (Active):** #2563eb (Blue)
- **Inactive:** #d1d5db (Light Gray)
- **Error:** #ef4444 (Red)
- **Success:** #10b981 (Green)
- **Info:** #3b82f6 (Light Blue)

### Form Elements
- **Input border:** 2px solid #d1d5db
- **Input focus:** 2px solid #2563eb
- **Button:** Gradient blue background
- **Alert:** Colored left border (4px)

---

## 🧪 Testing Commands

### Browser Console
```javascript
// Check current form state
console.log(JSON.parse(localStorage.getItem('travelhub_last_search')));

// Clear all saved data
localStorage.clear();
sessionStorage.clear();

// Check current session state
console.log(JSON.parse(sessionStorage.getItem('travelhub_current_state')));

// Simulate form submission
document.getElementById('search-form').dispatchEvent(new Event('submit'));
```

---

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 640px | 1 column (vertical stack) |
| Tablet | 640px - 1024px | 2 columns |
| Desktop | > 1024px | 4 columns |

---

## ♿ Accessibility Features

### Keyboard Navigation
- **Tab/Shift+Tab:** Navigate form fields
- **Enter:** Submit form (in input field)
- **Space:** Click buttons
- **Escape:** Close modals

### Screen Reader Support
- ARIA labels on all inputs
- Role attributes on buttons
- Alert role for error messages
- Dialog role for modals
- Status role for dynamic updates

### Semantic HTML
- `<form>` for search form
- `<label>` for input labels
- `<button>` with proper types
- `<div role="alertdialog">` for modals

---

## 🐛 Troubleshooting

### Search not navigating
- ✓ Check browser console for errors
- ✓ Verify all required fields filled
- ✓ Clear browser cache
- ✓ Check localStorage settings (not disabled)

### Values not persisting
- ✓ Ensure localStorage enabled
- ✓ Check storage quota not exceeded
- ✓ Verify browser private mode disabled
- ✓ Clear cookies/cache and retry

### AI prompt not auto-sending
- ✓ Verify all search fields filled
- ✓ Check assi.html loads after navigation
- ✓ Check sessionStorage not cleared
- ✓ See browser console for errors

### Date picker not working
- ✓ Check browser date input support
- ✓ Use format: YYYY-MM-DD
- ✓ Verify date >= today

---

## 📞 Developer Notes

### Key Functions to Know

**Form Initialization**
```javascript
initializeFormValidation()  // Main validation handler
```

**State Management**
```javascript
saveSearchState()           // Save current form state
restoreLastSearch()         // Restore from localStorage
clearSearchHistory()        // Clear saved searches
```

**Navigation**
```javascript
proceedToSearch()           // Navigate to results page
redirectToAIAssistant()     // Navigate to AI with prompt
```

**Utilities**
```javascript
normalizeCity(city)         // Normalize city name
validateCityInput(city)     // Capitalize city name
validateSearchInputs()      // 7-step validation
```

---

## 🎓 Learning Resources

- **HTML Forms:** [MDN - HTML Forms](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form)
- **localStorage API:** [MDN - localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **Accessibility:** [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- **Query Parameters:** [MDN - URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)

---

## 📅 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Jan 16, 2026 | Initial basic form |
| 2.0 | Feb 01, 2026 | Full feature upgrade |

---

## 📄 Files Involved

| File | Purpose |
|------|---------|
| `index.html` | Contains search form HTML |
| `script.js` | Main search logic (800+ lines) |
| `assi.html` | AI assistant integration |
| `search_results_&_filters.html` | Search results page |
| `booking.css` | Modal and alert styling |

---

**Last Updated:** February 1, 2026  
**Status:** ✅ Production Ready  
**Support:** See console logs for debugging
