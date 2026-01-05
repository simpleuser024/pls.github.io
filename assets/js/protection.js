// assets/js/protection.js - Website Protection System

// Check if user is authorized
function checkAuthorization() {
    // Don't check on access page itself
    if (window.location.href.includes('access.html')) {
        return;
    }
    
    const accessGranted = localStorage.getItem('tingoline_access');
    const userEmail = localStorage.getItem('tingoline_user');
    const accessTime = localStorage.getItem('tingoline_time');
    const currentTime = new Date().getTime();
    
    // Session timeout: 12 hours
    const SESSION_TIMEOUT = 12 * 60 * 60 * 1000;
    
    if (!accessGranted || !userEmail || (currentTime - accessTime > SESSION_TIMEOUT)) {
        // Clear old data
        localStorage.removeItem('tingoline_access');
        localStorage.removeItem('tingoline_user');
        localStorage.removeItem('tingoline_time');
        
        // Redirect to access page
        window.location.href = 'access.html';
    } else {
        // Show user info in navbar
        showUserInfo(userEmail);
        
        // Setup auto logout
        setupAutoLogout(accessTime, SESSION_TIMEOUT);
    }
}

// Show user info in navbar
function showUserInfo(email) {
    // Check if navbar exists
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // Check if user badge already exists
    if (document.querySelector('.user-badge')) return;
    
    // Create user badge
    const userBadge = document.createElement('div');
    userBadge.className = 'user-badge ms-3 d-flex align-items-center';
    userBadge.innerHTML = `
        <span class="badge bg-gold me-2" style="background: linear-gradient(45deg, #97712e, #D4A553) !important;">
            <i class="bi bi-person-check me-1"></i> ${email.split('@')[0]}
        </span>
        <button onclick="logout()" class="btn btn-sm btn-outline-light">
            <i class="bi bi-box-arrow-right"></i> Logout
        </button>
    `;
    
    // Find login/signup buttons and replace them
    const loginBtn = document.querySelector('a[href="longin.html"]');
    if (loginBtn && loginBtn.parentElement) {
        loginBtn.parentElement.innerHTML = '';
        loginBtn.parentElement.appendChild(userBadge);
    } else {
        // Add to navbar if no login button found
        const navCollapse = document.querySelector('.navbar-collapse');
        if (navCollapse) {
            navCollapse.appendChild(userBadge);
        }
    }
}

// Setup auto logout
function setupAutoLogout(accessTime, timeout) {
    const currentTime = new Date().getTime();
    const timeLeft = timeout - (currentTime - accessTime);
    
    if (timeLeft > 0) {
        setTimeout(logout, timeLeft);
        
        // Warn user 5 minutes before logout
        if (timeLeft > 5 * 60 * 1000) {
            setTimeout(() => {
                showLogoutWarning();
            }, timeLeft - 5 * 60 * 1000);
        }
    }
}

// Show logout warning
function showLogoutWarning() {
    if (!document.querySelector('#logout-warning')) {
        const warning = document.createElement('div');
        warning.id = 'logout-warning';
        warning.className = 'alert alert-warning position-fixed bottom-0 end-0 m-3';
        warning.style.zIndex = '9999';
        warning.innerHTML = `
            <i class="bi bi-clock me-2"></i>
            Your session will expire in 5 minutes.
            <button class="btn btn-sm btn-warning ms-2" onclick="extendSession()">
                Extend
            </button>
        `;
        document.body.appendChild(warning);
        
        // Auto remove after 5 minutes
        setTimeout(() => warning.remove(), 5 * 60 * 1000);
    }
}

// Extend session
function extendSession() {
    localStorage.setItem('tingoline_time', new Date().getTime());
    const warning = document.querySelector('#logout-warning');
    if (warning) {
        warning.innerHTML = `
            <i class="bi bi-check-circle me-2 text-success"></i>
            Session extended for 12 more hours.
        `;
        setTimeout(() => warning.remove(), 3000);
    }
    
    // Reset auto logout
    setTimeout(logout, 12 * 60 * 60 * 1000);
}

// Logout function
function logout() {
    localStorage.removeItem('tingoline_access');
    localStorage.removeItem('tingoline_user');
    localStorage.removeItem('tingoline_time');
    window.location.href = 'access.html';
}

// Make logout function globally accessible
window.logout = logout;
window.extendSession = extendSession;

// Initialize protection when DOM loads
document.addEventListener('DOMContentLoaded', checkAuthorization);

// Also check when coming back to tab
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        checkAuthorization();
    }
});
// assets/js/protection.js - UPDATED VERSION

// Don't run protection on access.html
if (!window.location.href.includes('access.html')) {
    // Check authorization on page load
    document.addEventListener('DOMContentLoaded', checkAuthorization);
}

function checkAuthorization() {
    const accessGranted = localStorage.getItem('tingoline_access');
    const userEmail = localStorage.getItem('tingoline_user');
    const accessTime = localStorage.getItem('tingoline_time');
    const currentTime = new Date().getTime();
    
    // Session timeout: 12 hours
    const SESSION_TIMEOUT = 12 * 60 * 60 * 1000;
    
    if (!accessGranted || !userEmail || (currentTime - accessTime > SESSION_TIMEOUT)) {
        // Not authorized, redirect to access page
        localStorage.removeItem('tingoline_access');
        localStorage.removeItem('tingoline_user');
        localStorage.removeItem('tingoline_time');
        window.location.href = 'access.html';
        return false;
    }
    
    return true;
}

// Show user info in navbar
function showUserInfo(email) {
    // Only run if authorized
    if (!checkAuthorization()) return;
    
    // Check if navbar exists
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // Check if user badge already exists
    if (document.querySelector('.user-badge')) return;
    
    // Create user badge
    const userBadge = document.createElement('div');
    userBadge.className = 'user-badge ms-3 d-flex align-items-center';
    userBadge.innerHTML = `
        <span class="badge me-2" style="background: linear-gradient(45deg, #97712e, #D4A553) !important; color: white;">
            <i class="bi bi-person-check me-1"></i> ${email.split('@')[0]}
        </span>
        <button onclick="logout()" class="btn btn-sm btn-outline-light">
            <i class="bi bi-box-arrow-right"></i> Logout
        </button>
    `;
    
    // Find login/signup buttons and replace them
    const loginBtn = document.querySelector('a[href="longin.html"]');
    if (loginBtn && loginBtn.parentElement) {
        loginBtn.parentElement.innerHTML = '';
        loginBtn.parentElement.appendChild(userBadge);
    } else {
        // Add to navbar if no login button found
        const navCollapse = document.querySelector('.navbar-collapse');
        if (navCollapse) {
            const lastChild = navCollapse.lastElementChild;
            if (lastChild && lastChild.classList.contains('d-lg-flex')) {
                lastChild.innerHTML = '';
                lastChild.appendChild(userBadge);
            } else {
                navCollapse.appendChild(userBadge);
            }
        }
    }
    
    // Setup auto logout
    setupAutoLogout(accessTime, SESSION_TIMEOUT);
}

// Setup auto logout
function setupAutoLogout(accessTime, timeout) {
    const currentTime = new Date().getTime();
    const timeLeft = timeout - (currentTime - accessTime);
    
    if (timeLeft > 0) {
        setTimeout(() => {
            if (checkAuthorization()) { // Double check before logout
                logout();
            }
        }, timeLeft);
    }
}

// Logout function
function logout() {
    localStorage.removeItem('tingoline_access');
    localStorage.removeItem('tingoline_user');
    localStorage.removeItem('tingoline_time');
    window.location.href = 'access.html';
}

// Make functions globally accessible
window.logout = logout;
window.checkAuthorization = checkAuthorization;
window.showUserInfo = showUserInfo;

// Auto show user info if authorized
document.addEventListener('DOMContentLoaded', function() {
    if (checkAuthorization()) {
        const userEmail = localStorage.getItem('tingoline_user');
        showUserInfo(userEmail);
    }
});
