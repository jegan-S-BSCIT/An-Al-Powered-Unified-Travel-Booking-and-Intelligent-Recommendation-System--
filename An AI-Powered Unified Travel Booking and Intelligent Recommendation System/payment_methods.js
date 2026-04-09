/**
 * TravelHub - Payment Methods Management
 * Handles payment method selection and processing
 */

let selectedPaymentMethod = null;
let selectedBank = null;
let selectedWallet = null;
let selectedEMI = null;

/**
 * Toggle mobile navigation menu
 */
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

/**
 * Close mobile menu when clicking a link
 */
function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializePaymentOptions();
    initializeCardInput();
    initializeBankSelection();
    initializeWalletSelection();
    initializeEMISelection();
});

/**
 * Initialize payment option selection
 */
function initializePaymentOptions() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            const method = this.getAttribute('data-method');
            selectPaymentMethod(method);
        });
    });
}

/**
 * Select a payment method
 */
function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    // Remove active class from all options
    const allOptions = document.querySelectorAll('.payment-option');
    allOptions.forEach(option => {
        option.classList.remove('active');
        option.querySelector('.check-icon').classList.add('hidden');
        option.querySelector('input[type="radio"]').checked = false;
    });
    
    // Add active class to selected option
    const selectedOption = document.querySelector(`[data-method="${method}"]`);
    selectedOption.classList.add('active');
    selectedOption.querySelector('.check-icon').classList.remove('hidden');
    selectedOption.querySelector('input[type="radio"]').checked = true;
    
    // Hide all forms
    const allForms = document.querySelectorAll('.payment-form');
    allForms.forEach(form => form.classList.add('hidden'));
    
    // Show selected form
    const selectedForm = document.getElementById(`${method}-form`);
    if (selectedForm) {
        selectedForm.classList.remove('hidden');
    }
    
    console.log('Payment method selected:', method);
}

/**
 * Initialize card input formatting
 */
function initializeCardInput() {
    const cardNumber = document.getElementById('card-number');
    const expiryDate = document.getElementById('expiry-date');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function() {
            // Format card number with spaces
            let value = this.value.replace(/\s/g, '');
            let formattedValue = value.replace(/(\d{4})/g, '$1 ').trim();
            this.value = formattedValue;
            
            // Validate card type
            updateCardType(value);
        });
    }
    
    if (expiryDate) {
        expiryDate.addEventListener('input', function() {
            // Auto-format to MM/YY
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            this.value = value;
        });
    }
}

/**
 * Update card type display
 */
function updateCardType(cardNumber) {
    let cardType = 'Unknown';
    
    if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(cardNumber)) {
        cardType = 'Visa';
    } else if (/^5[1-5][0-9]{14}$/.test(cardNumber)) {
        cardType = 'Mastercard';
    } else if (/^3[47][0-9]{13}$/.test(cardNumber)) {
        cardType = 'American Express';
    }
    
    console.log('Card type detected:', cardType);
}

/**
 * Initialize bank selection
 */
function initializeBankSelection() {
    const bankButtons = document.querySelectorAll('.bank-select');
    
    bankButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const bank = this.getAttribute('data-bank');
            selectBank(bank);
        });
    });
}

/**
 * Select a bank
 */
function selectBank(bank) {
    selectedBank = bank;
    
    // Remove active state from all banks
    document.querySelectorAll('.bank-select').forEach(btn => {
        btn.classList.remove('active', 'border-green-500', 'bg-green-50');
        btn.classList.add('border-gray-300');
    });
    
    // Add active state to selected bank
    const selectedBtn = document.querySelector(`.bank-select[data-bank="${bank}"]`);
    selectedBtn.classList.remove('border-gray-300');
    selectedBtn.classList.add('active', 'border-green-500', 'bg-green-50');
    
    console.log('Bank selected:', bank);
}

/**
 * Initialize wallet selection
 */
function initializeWalletSelection() {
    const walletButtons = document.querySelectorAll('.wallet-select');
    
    walletButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const wallet = this.getAttribute('data-wallet');
            selectWallet(wallet);
        });
    });
}

/**
 * Select a wallet
 */
function selectWallet(wallet) {
    selectedWallet = wallet;
    
    // Remove active state from all wallets
    document.querySelectorAll('.wallet-select').forEach(btn => {
        btn.classList.remove('active', 'border-purple-500', 'bg-purple-50');
        btn.classList.add('border-gray-300');
    });
    
    // Add active state to selected wallet
    const selectedBtn = document.querySelector(`.wallet-select[data-wallet="${wallet}"]`);
    selectedBtn.classList.remove('border-gray-300');
    selectedBtn.classList.add('active', 'border-purple-500', 'bg-purple-50');
    
    console.log('Wallet selected:', wallet);
}

/**
 * Initialize EMI selection
 */
function initializeEMISelection() {
    const emiButtons = document.querySelectorAll('.emi-option');
    
    emiButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const months = this.getAttribute('data-months');
            selectEMI(months);
        });
    });
}

/**
 * Select EMI option
 */
function selectEMI(months) {
    selectedEMI = months;
    
    // Remove active state from all EMI options
    document.querySelectorAll('.emi-option').forEach(btn => {
        btn.classList.remove('active', 'border-cyan-500', 'bg-cyan-50');
        btn.classList.add('border-gray-300');
    });
    
    // Add active state to selected EMI
    const selectedBtn = document.querySelector(`.emi-option[data-months="${months}"]`);
    selectedBtn.classList.remove('border-gray-300');
    selectedBtn.classList.add('active', 'border-cyan-500', 'bg-cyan-50');
    
    console.log('EMI selected:', months, 'months');
}

/**
 * Process payment
 */
function processPayment() {
    if (!selectedPaymentMethod) {
        alert('Please select a payment method');
        return;
    }
    
    let paymentData = {
        method: selectedPaymentMethod,
        amount: 5499,
        currency: 'INR',
        timestamp: new Date().toISOString()
    };
    
    // Add method-specific data
    if (selectedPaymentMethod === 'card') {
        const cardName = document.querySelector('#card-form input[placeholder="John Doe"]')?.value;
        const cardNumber = document.querySelector('#card-number')?.value;
        
        if (!cardName || !cardNumber) {
            alert('Please fill in all card details');
            return;
        }
        
        paymentData.cardName = cardName;
        paymentData.cardNumber = cardNumber.slice(-4); // Only last 4 digits
        paymentData.paymentType = 'Credit/Debit Card';
    } 
    else if (selectedPaymentMethod === 'upi') {
        const upiId = document.querySelector('#upi-form input[placeholder="yourname@bank"]')?.value;
        
        if (!upiId) {
            alert('Please enter your UPI ID');
            return;
        }
        
        paymentData.upiId = upiId;
        paymentData.paymentType = 'UPI';
    } 
    else if (selectedPaymentMethod === 'netbanking') {
        if (!selectedBank) {
            alert('Please select a bank');
            return;
        }
        
        paymentData.bank = selectedBank;
        paymentData.paymentType = 'Net Banking';
    } 
    else if (selectedPaymentMethod === 'wallet') {
        if (!selectedWallet) {
            alert('Please select a wallet');
            return;
        }
        
        paymentData.wallet = selectedWallet;
        paymentData.paymentType = 'Digital Wallet';
    } 
    else if (selectedPaymentMethod === 'emi') {
        if (!selectedEMI) {
            alert('Please select an EMI option');
            return;
        }
        
        paymentData.emiMonths = selectedEMI;
        paymentData.paymentType = 'EMI';
    } 
    else if (selectedPaymentMethod === 'cod') {
        paymentData.paymentType = 'Pay at Counter';
    }
    
    // Send to backend
    submitPayment(paymentData);
}

/**
 * Submit payment to backend
 */
function submitPayment(paymentData) {
    console.log('Processing payment:', paymentData);
    
    // Show processing animation
    const btn = document.querySelector('button[onclick="processPayment()"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Processing...';
    btn.disabled = true;
    
    // Send to API
    fetch('/api/payments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Payment response:', data);
        
        if (data.success) {
            // Show success message
            alert(`Payment successful! Transaction ID: ${data.transaction_id}`);
            
            // Redirect to confirmation page
            setTimeout(() => {
                window.location.href = 'payment.html';
            }, 1500);
        } else {
            alert('Payment failed. Please try again.');
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    })
    .catch(error => {
        console.error('Payment error:', error);
        alert('Error processing payment. Please try again.');
        btn.innerHTML = originalText;
        btn.disabled = false;
    });
}

/**
 * Apply promo code
 */
function applyPromo() {
    const promoCode = document.getElementById('promo-code').value.trim();
    
    if (!promoCode) {
        alert('Please enter a promo code');
        return;
    }
    
    // Validate promo code (hardcoded for demo)
    const validCodes = {
        'TRAVEL10': 10,
        'SAVE15': 15,
        'FIRST20': 20,
        'VIP25': 25
    };
    
    const discount = validCodes[promoCode.toUpperCase()];
    
    if (discount) {
        const originalTotal = 5499;
        const discountAmount = (originalTotal * discount) / 100;
        const newTotal = originalTotal - discountAmount;
        
        // Update display
        document.getElementById('total-amount').textContent = '₹' + newTotal.toLocaleString();
        
        alert(`Promo code "${promoCode}" applied! Discount: ${discount}% (₹${discountAmount.toFixed(0)})`);
    } else {
        alert('Invalid promo code. Try: TRAVEL10, SAVE15, FIRST20, or VIP25');
    }
}

/**
 * Validate payment details
 */
function validatePaymentDetails() {
    if (!selectedPaymentMethod) {
        return false;
    }
    
    if (selectedPaymentMethod === 'card') {
        const form = document.getElementById('card-form');
        const inputs = form.querySelectorAll('input[type="text"], input[type="password"]');
        
        for (let input of inputs) {
            if (!input.value.trim()) {
                return false;
            }
        }
    }
    
    return true;
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { selectPaymentMethod, processPayment, submitPayment };
}
