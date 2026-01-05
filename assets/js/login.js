// assets/js/login.js
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginAlert = document.getElementById('loginAlert');
    const loginBtn = document.getElementById('loginBtn');
    const spinner = loginBtn.querySelector('.spinner-border');
    
    // Password toggle functionality
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('bi-eye');
                icon.classList.add('bi-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('bi-eye-slash');
                icon.classList.add('bi-eye');
            }
        });
    });
    
    // Show alert function
    function showAlert(message, type = 'danger') {
        loginAlert.className = `alert alert-${type} alert-dismissible fade show`;
        loginAlert.innerHTML = `
            ${message}
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
        `;
        loginAlert.classList.remove('d-none');
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            if (loginAlert.classList.contains('show')) {
                loginAlert.classList.remove('show');
                setTimeout(() => loginAlert.classList.add('d-none'), 150);
            }
        }, 5000);
    }
    
    // Form validation
    function validateForm(formData) {
        const errors = [];
        
        // Email validation
        const email = formData.get('email');
        if (!email) {
            errors.push('Email is required');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.push('Please enter a valid email address');
        }
        
        // Password validation
        const password = formData.get('password');
        if (!password) {
            errors.push('Password is required');
        } else if (password.length < 6) {
            errors.push('Password must be at least 6 characters');
        }
        
        return errors;
    }
    
    // Handle form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            showAlert(errors.join('<br>'), 'danger');
            return;
        }
        
        // Show loading state
        loginBtn.disabled = true;
        spinner.classList.remove('d-none');
        loginBtn.innerHTML = 'Logging in...' + loginBtn.innerHTML;
        
        try {
            const response = await fetch('backend/login.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                showAlert('Login successful! Redirecting...', 'success');
                
                // Store remember me
                const rememberMe = document.getElementById('rememberMe').checked;
                if (rememberMe) {
                    localStorage.setItem('rememberedEmail', formData.get('email'));
                }
                
                // Redirect to dashboard after 2 seconds
                window.location.href = 'index.html';setTimeout(() => {
                    
                }, 2000);
                
            } else {
                showAlert(result.errors?.join('<br>') || result.message || 'Login failed', 'danger');
            }
        } catch (error) {
            showAlert('Network error. Please try again.', 'danger');
            console.error('Login error:', error);
        } finally {
            // Reset button state
            loginBtn.disabled = false;
            spinner.classList.add('d-none');
            loginBtn.innerHTML = 'Login';
        }
    });
    
    // Check for remembered email
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('loginEmail').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
    
    // Real-time password validation
    const passwordInput = document.getElementById('loginPassword');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            if (this.value.length > 0 && this.value.length < 6) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else if (this.value.length >= 6) {
                this.classList.add('is-valid');
                this.classList.remove('is-invalid');
            } else {
                this.classList.remove('is-valid', 'is-invalid');
            }
        });
    }
});
// assets/js/login.js - simple version
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    // Static credentials
    const validUsers = {
        'admin@tingoline.com': 'password123',
        'user@tingoline.com': 'user123',
        'test@tingoline.com': 'test123'
    };
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (validUsers[email] && validUsers[email] === password) {
            alert('Login successful!');
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('userEmail', email);
            window.location.href = 'index.html';
        } else {
            alert('Invalid email or password!');
        }
    });
});
