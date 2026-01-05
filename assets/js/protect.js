// assets/js/protect.js - Simple Protection System

// Check if user is authorized
function checkAccess() {
    // Don't check on password page itself
    if (window.location.pathname.includes('password.html')) {
        return;
    }
    
    // Check if access was granted
    const accessGranted = sessionStorage.getItem('tingoline_access');
    
    if (accessGranted !== 'granted') {
        // Not authorized, redirect to password page
        sessionStorage.clear(); // Clear any old data
        window.location.href = 'password.html';
    }
}

// Initialize check when page loads
document.addEventListener('DOMContentLoaded', checkAccess);

// Also check when coming back to tab
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        checkAccess();
    }
});
