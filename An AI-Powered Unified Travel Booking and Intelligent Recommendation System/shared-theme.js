/**
 * ========================================
 * SANJAY TRAVEL HUB - UNIFIED THEME SYSTEM
 * Shared across ALL pages for consistency
 * ========================================
 */

// ============================================================================
// TAILWIND CONFIG - Applied via CDN on every page
// ============================================================================
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                colors: {
                    "primary": "#13b6ec",
                    "primaryDark": "#0e9bc9",
                    "background-light": "#f6f8f8",
                    "background-dark": "#101d22",
                    "surface-light": "#ffffff",
                    "surface-dark": "#1a2c32",
                    "border-light": "#e7f0f3",
                    "border-dark": "#2a3c42",
                    "text-main": "#0d181b",
                    "text-muted": "#4c869a"
                },
                fontFamily: {
                    "display": ["Plus Jakarta Sans", "sans-serif"]
                },
                borderRadius: {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "2xl": "1rem",
                    "full": "9999px"
                },
            },
        },
    };
}

// ============================================================================
// AUTH MANAGER - Unified authentication state
// ============================================================================
const AuthManager = {
    TOKEN_KEY: 'sth_token',
    USER_KEY: 'sth_user',
    USERS_KEY: 'sth_users',

    getToken() {
        return localStorage.getItem(this.TOKEN_KEY);
    },

    getUser() {
        try {
            const data = localStorage.getItem(this.USER_KEY);
            return data ? JSON.parse(data) : null;
        } catch { return null; }
    },

    isLoggedIn() {
        return !!this.getToken() && !!this.getUser();
    },

    async login(email, password) {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (data.success) {
                localStorage.setItem(this.TOKEN_KEY, data.token);
                localStorage.setItem(this.USER_KEY, JSON.stringify(data.user));
                // Legacy compat
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                localStorage.setItem('user', JSON.stringify({ fullName: data.user.fullName, email: data.user.email }));
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userId', data.user.id);
                localStorage.setItem('user_id', data.user.id);
                return { success: true, user: data.user };
            }
            return { success: false, message: data.message || 'Login failed' };
        } catch (err) {
            // Fallback: check localStorage users
            const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                const token = 'local_' + Date.now();
                const userData = { id: user.id, fullName: user.name, email: user.email };
                localStorage.setItem(this.TOKEN_KEY, token);
                localStorage.setItem(this.USER_KEY, JSON.stringify(userData));
                localStorage.setItem('currentUser', JSON.stringify(userData));
                localStorage.setItem('user', JSON.stringify({ fullName: user.name, email: user.email }));
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userId', user.id);
                localStorage.setItem('user_id', user.id);
                return { success: true, user: userData };
            }
            return { success: false, message: 'Invalid email or password' };
        }
    },

    async register(name, email, password) {
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName: name, email, password })
            });
            const data = await res.json();
            if (data.success) {
                // Also store locally for offline login
                const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
                if (!users.some(u => u.email === email)) {
                    users.push({ id: data.user.id || Date.now().toString(), name, email, password, createdAt: new Date().toISOString() });
                    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
                }
                // Also keep legacy format
                const legacyUsers = JSON.parse(localStorage.getItem('users') || '[]');
                if (!legacyUsers.some(u => u.email === email)) {
                    legacyUsers.push({ id: data.user.id || Date.now().toString(), name, email, password, createdAt: new Date().toISOString() });
                    localStorage.setItem('users', JSON.stringify(legacyUsers));
                }
                return { success: true, user: data.user };
            }
            return { success: false, message: data.message || 'Registration failed' };
        } catch (err) {
            // Fallback: save to localStorage only
            const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
            if (users.some(u => u.email === email)) {
                return { success: false, message: 'Email already registered' };
            }
            const id = Date.now().toString();
            users.push({ id, name, email, password, createdAt: new Date().toISOString() });
            localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
            // Also keep legacy format
            const legacyUsers = JSON.parse(localStorage.getItem('users') || '[]');
            legacyUsers.push({ id, name, email, password, createdAt: new Date().toISOString() });
            localStorage.setItem('users', JSON.stringify(legacyUsers));
            return { success: true, user: { id, fullName: name, email } };
        }
    },

    logout() {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        localStorage.removeItem('currentUser');
        localStorage.removeItem('user');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userId');
        localStorage.removeItem('user_id');
        window.location.href = '/auth';
    },

    requireAuth() {
        if (!this.isLoggedIn()) {
            ToastManager.show('Please login to continue', 'warning');
            setTimeout(() => { window.location.href = '/auth'; }, 1000);
            return false;
        }
        return true;
    },

    getFirstName() {
        const user = this.getUser();
        if (!user) return 'Traveler';
        return (user.fullName || user.name || 'Traveler').split(' ')[0];
    }
};

// ============================================================================
// TOAST NOTIFICATION SYSTEM
// ============================================================================
const ToastManager = {
    container: null,

    init() {
        if (this.container) return;
        this.container = document.createElement('div');
        this.container.id = 'toast-container';
        this.container.style.cssText = 'position:fixed;top:24px;right:24px;z-index:99999;display:flex;flex-direction:column;gap:12px;pointer-events:none;';
        document.body.appendChild(this.container);
    },

    show(message, type = 'info', duration = 4000) {
        this.init();
        const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
        const bgColors = {
            success: 'background:linear-gradient(135deg,#065f46,#047857);',
            error: 'background:linear-gradient(135deg,#991b1b,#dc2626);',
            warning: 'background:linear-gradient(135deg,#92400e,#d97706);',
            info: 'background:linear-gradient(135deg,#1e3a5f,#2563eb);'
        };

        const toast = document.createElement('div');
        toast.style.cssText = `${bgColors[type] || bgColors.info}color:#fff;padding:14px 20px;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,0.3);display:flex;align-items:center;gap:10px;min-width:300px;max-width:450px;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;font-weight:500;pointer-events:auto;transform:translateX(120%);transition:transform 0.4s cubic-bezier(0.16,1,0.3,1),opacity 0.3s;opacity:0;backdrop-filter:blur(10px);`;
        toast.innerHTML = `<span style="font-size:20px;flex-shrink:0;">${icons[type] || icons.info}</span><span style="flex:1;">${message}</span><button style="background:rgba(255,255,255,0.2);border:none;color:#fff;width:24px;height:24px;border-radius:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;" onclick="this.parentElement.remove()">✕</button>`;

        this.container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(0)';
            toast.style.opacity = '1';
        });

        setTimeout(() => {
            toast.style.transform = 'translateX(120%)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 400);
        }, duration);
    }
};

// ============================================================================
// LOADING SPINNER
// ============================================================================
const LoadingManager = {
    show(targetEl, text = 'Loading...') {
        if (!targetEl) return;
        targetEl.dataset.originalContent = targetEl.innerHTML;
        targetEl.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;gap:8px;"><div style="width:18px;height:18px;border:2.5px solid rgba(255,255,255,0.3);border-top-color:#fff;border-radius:50%;animation:sth-spin 0.6s linear infinite;"></div><span>${text}</span></div>`;
        targetEl.disabled = true;
    },

    hide(targetEl) {
        if (!targetEl || !targetEl.dataset.originalContent) return;
        targetEl.innerHTML = targetEl.dataset.originalContent;
        targetEl.disabled = false;
        delete targetEl.dataset.originalContent;
    },

    showOverlay(message = 'Processing...') {
        let overlay = document.getElementById('sth-loading-overlay');
        if (overlay) overlay.remove();
        overlay = document.createElement('div');
        overlay.id = 'sth-loading-overlay';
        overlay.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(16,29,34,0.7);backdrop-filter:blur(6px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;';
        overlay.innerHTML = `<div style="width:48px;height:48px;border:4px solid rgba(19,182,236,0.2);border-top-color:#13b6ec;border-radius:50%;animation:sth-spin 0.7s linear infinite;"></div><p style="color:#fff;font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;font-weight:600;">${message}</p>`;
        document.body.appendChild(overlay);
    },

    hideOverlay() {
        const overlay = document.getElementById('sth-loading-overlay');
        if (overlay) overlay.remove();
    }
};

// ============================================================================
// DARK MODE TOGGLE
// ============================================================================
const DarkModeManager = {
    init() {
        const savedMode = localStorage.getItem('sth_darkmode');
        if (savedMode === 'dark') {
            document.documentElement.classList.add('dark');
        } else if (savedMode === 'light') {
            document.documentElement.classList.remove('dark');
        }
    },

    toggle() {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('sth_darkmode', isDark ? 'dark' : 'light');
        ToastManager.show(isDark ? '🌙 Dark mode enabled' : '☀️ Light mode enabled', 'info', 2000);
    }
};

// ============================================================================
// BOOKING MANAGER - Handles booking state across pages
// ============================================================================
const BookingManager = {
    SEARCH_KEY: 'sth_search_data',
    SELECTED_KEY: 'sth_selected_transport',
    BOOKING_KEY: 'sth_current_booking',
    SEATS_KEY: 'sth_selected_seats',
    BOOKINGS_HISTORY_KEY: 'sth_bookings_history',

    saveSearch(searchData) {
        localStorage.setItem(this.SEARCH_KEY, JSON.stringify(searchData));
    },

    getSearch() {
        try { return JSON.parse(localStorage.getItem(this.SEARCH_KEY)); } catch { return null; }
    },

    saveSelectedTransport(transport) {
        localStorage.setItem(this.SELECTED_KEY, JSON.stringify(transport));
    },

    saveTransport(transport) {
        this.saveSelectedTransport(transport);
    },

    getSelectedTransport() {
        try { return JSON.parse(localStorage.getItem(this.SELECTED_KEY)); } catch { return null; }
    },

    saveBooking(booking) {
        localStorage.setItem(this.BOOKING_KEY, JSON.stringify(booking));
    },

    getBooking() {
        try { return JSON.parse(localStorage.getItem(this.BOOKING_KEY)); } catch { return null; }
    },

    saveSeats(seats) {
        localStorage.setItem(this.SEATS_KEY, JSON.stringify(seats));
    },

    getSeats() {
        try { return JSON.parse(localStorage.getItem(this.SEATS_KEY)) || []; } catch { return []; }
    },

    addToHistory(booking) {
        const history = this.getHistory();
        history.unshift(booking);
        localStorage.setItem(this.BOOKINGS_HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
    },

    getHistory() {
        try { return JSON.parse(localStorage.getItem(this.BOOKINGS_HISTORY_KEY)) || []; } catch { return []; }
    },

    clearCurrent() {
        localStorage.removeItem(this.SELECTED_KEY);
        localStorage.removeItem(this.BOOKING_KEY);
        localStorage.removeItem(this.SEATS_KEY);
    }
};

// ============================================================================
// NAV RENDERER - Generates consistent navbar HTML
// ============================================================================
const NavRenderer = {
    render(activePage = '') {
        const user = AuthManager.getUser();
        const isLoggedIn = AuthManager.isLoggedIn();
        const firstName = AuthManager.getFirstName();

        const navLinks = [
            { href: '/', label: 'Home', icon: 'home', id: 'home' },
            { href: '/search', label: 'Search', icon: 'search', id: 'search' },
            { href: '/trip-planner', label: 'AI Planner', icon: 'auto_awesome', id: 'planner' },
        ];

        if (isLoggedIn) {
            navLinks.push({ href: '/dashboard', label: 'Dashboard', icon: 'dashboard', id: 'dashboard' });
            navLinks.push({ href: '/profile', label: 'Profile', icon: 'person', id: 'profile' });
        }

        const linksHTML = navLinks.map(link => {
            const isActive = activePage === link.id;
            return `<a href="${link.href}" class="text-sm font-medium ${isActive ? 'text-primary' : 'text-text-main dark:text-gray-300'} hover:text-primary transition-colors flex items-center gap-1"><span class="material-symbols-outlined text-[18px]">${link.icon}</span><span class="hidden lg:inline">${link.label}</span></a>`;
        }).join('');

        const authHTML = isLoggedIn
            ? `<div class="flex items-center gap-3">
                <span class="hidden md:inline text-sm font-medium text-text-muted">Hi, ${firstName}</span>
                <button onclick="DarkModeManager.toggle()" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-muted"><span class="material-symbols-outlined text-xl">dark_mode</span></button>
                <button onclick="AuthManager.logout()" class="px-4 py-2 rounded-lg bg-red-500/10 text-red-500 text-sm font-bold hover:bg-red-500/20 transition-colors">Sign Out</button>
               </div>`
            : `<div class="flex items-center gap-3">
                <button onclick="DarkModeManager.toggle()" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-muted"><span class="material-symbols-outlined text-xl">dark_mode</span></button>
                <a href="/auth" class="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primaryDark transition-colors shadow-md shadow-primary/20">Login</a>
                <a href="/auth#register" class="hidden sm:inline-block px-5 py-2.5 rounded-lg border border-border-light dark:border-border-dark text-text-main dark:text-white text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Sign Up</a>
               </div>`;

        return `<header class="sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md">
            <nav class="max-w-[1280px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
                <a href="/" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <div class="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <span class="material-symbols-outlined text-2xl">travel_explore</span>
                    </div>
                    <h1 class="text-xl font-bold tracking-tight text-text-main dark:text-white">Sanjay Travel Hub</h1>
                </a>
                <div class="hidden md:flex items-center gap-6">${linksHTML}</div>
                ${authHTML}
            </nav>
        </header>`;
    }
};

// ============================================================================
// GLOBAL CSS INJECTION 
// ============================================================================
(function injectGlobalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sth-spin { to { transform: rotate(360deg); } }
        @keyframes sth-fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes sth-slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes sth-pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
        
        .sth-animate-in { animation: sth-fadeIn 0.4s ease-out forwards; }
        .sth-slide-up { animation: sth-slideUp 0.5s ease-out forwards; }
        .sth-skeleton { background: linear-gradient(90deg, #e7f0f3 25%, #d4e5eb 50%, #e7f0f3 75%); background-size: 200% 100%; animation: sth-pulse 1.5s ease-in-out infinite; border-radius: 8px; }
        .dark .sth-skeleton { background: linear-gradient(90deg, #2a3c42 25%, #1a2c32 50%, #2a3c42 75%); }

        /* Smooth page transitions */
        body { font-family: "Plus Jakarta Sans", sans-serif; }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        .dark ::-webkit-scrollbar-thumb { background: #475569; }
        
        /* Button hover animations */
        .sth-btn { transition: all 0.2s ease; }
        .sth-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(19,182,236,0.3); }
        .sth-btn:active { transform: translateY(0); }
    `;
    document.head.appendChild(style);
})();

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', function () {
    DarkModeManager.init();
    console.log('🎨 Sanjay Travel Hub - Unified Theme System v3.0 loaded');
});

// Export to global scope
window.AuthManager = AuthManager;
window.ToastManager = ToastManager;
window.LoadingManager = LoadingManager;
window.DarkModeManager = DarkModeManager;
window.BookingManager = BookingManager;
window.NavRenderer = NavRenderer;
