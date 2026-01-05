// assets/js/signup.js
document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signupForm');
    const signupAlert = document.getElementById('signupAlert');
    const signupBtn = document.getElementById('signupBtn');
    const spinner = signupBtn.querySelector('.spinner-border');
    
    // Password strength checker
    function checkPasswordStrength(password) {
        let strength = 0;
        const progressBar = document.querySelector('.password-strength .progress-bar');
        const strengthText = document.getElementById('passwordStrengthText');
        
        if (!password) {
            progressBar.style.width = '0%';
            progressBar.className = 'progress-bar bg-danger';
            strengthText.textContent = 'Weak';
            return;
        }
        
        // Length check
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        
        // Character variety checks
        if (/[a-z]/.test(password)) strength++; // Lowercase
        if (/[A-Z]/.test(password)) strength++; // Uppercase
        if (/[0-9]/.test(password)) strength++; // Numbers
        if (/[^A-Za-z0-9]/.test(password)) strength++; // Special chars
        
        // Update progress bar
        const percentage = Math.min((strength / 6) * 100, 100);
        progressBar.style.width = percentage + '%';
        
        // Update colors and text
        if (strength <= 2) {
            progressBar.className = 'progress-bar bg-danger';
            strengthText.textContent = 'Weak';
        } else if (strength <= 4) {
            progressBar.className = 'progress-bar bg-warning';
            strengthText.textContent = 'Medium';
        } else {
            progressBar.className = 'progress-bar bg-success';
            strengthText.textContent = 'Strong';
        }
    }
    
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
        signupAlert.className = `alert alert-${type} alert-dismissible fade show`;
        signupAlert.innerHTML = `
            ${message}
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
        `;
        signupAlert.classList.remove('d-none');
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            if (signupAlert.classList.contains('show')) {
                signupAlert.classList.remove('show');
                setTimeout(() => signupAlert.classList.add('d-none'), 150);
            }
        }, 5000);
    }
    
    // Form validation
    function validateForm(formData) {
        const errors = [];
        
        // Name validation
        const fullname = formData.get('fullname');
        if (!fullname) {
            errors.push('Full name is required');
        } else if (fullname.length < 2) {
            errors.push('Full name must be at least 2 characters');
        }
        
        // Email validation
        const email = formData.get('email');
        if (!email) {
            errors.push('Email is required');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.push('Please enter a valid email address');
        }
        
        // Password validation
        const password = formData.get('password');
        const confirmPassword = formData.get('cpassword');
        
        if (!password) {
            errors.push('Password is required');
        } else if (password.length < 6) {
            errors.push('Password must be at least 6 characters');
        }
        
        if (password !== confirmPassword) {
            errors.push('Passwords do not match');
        }
        
        // Terms agreement
        if (!document.getElementById('termsAgree').checked) {
            errors.push('You must agree to the Terms & Conditions');
        }
        
        return errors;
    }
    
    // Handle form submission
    signupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            showAlert(errors.join('<br>'), 'danger');
            return;
        }
        
        // Show loading state
        signupBtn.disabled = true;
        spinner.classList.remove('d-none');
        signupBtn.innerHTML = 'Creating Account...' + signupBtn.innerHTML;
        
        try {
            const response = await fetch('backend/signup.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                showAlert(result.message + ' Redirecting to login...', 'success');
                
                // Redirect to login after 3 seconds
                setTimeout(() => {
                    window.location.href = 'longin.html';
                }, 3000);
                
            } else {
                showAlert(result.errors?.join('<br>') || result.message || 'Signup failed', 'danger');
            }
        } catch (error) {
            showAlert('Network error. Please try again.', 'danger');
            console.error('Signup error:', error);
        } finally {
            // Reset button state
            signupBtn.disabled = false;
            spinner.classList.add('d-none');
            signupBtn.innerHTML = 'Create Account';
        }
    });
    
    // Real-time validations
    const passwordInput = document.getElementById('signupPassword');
    const confirmInput = document.getElementById('confirmPassword');
    const matchText = document.getElementById('passwordMatchText');
    
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            checkPasswordStrength(this.value);
            
            // Check password match
            if (confirmInput.value) {
                if (this.value === confirmInput.value) {
                    confirmInput.classList.add('is-valid');
                    confirmInput.classList.remove('is-invalid');
                    matchText.textContent = '✓ Passwords match';
                    matchText.classList.add('text-success');
                    matchText.classList.remove('text-danger');
                } else {
                    confirmInput.classList.add('is-invalid');
                    confirmInput.classList.remove('is-valid');
                    matchText.textContent = '✗ Passwords do not match';
                    matchText.classList.add('text-danger');
                    matchText.classList.remove('text-success');
                }
            }
        });
    }
    
    if (confirmInput) {
        confirmInput.addEventListener('input', function() {
            if (passwordInput.value === this.value) {
                this.classList.add('is-valid');
                this.classList.remove('is-invalid');
                matchText.textContent = '✓ Passwords match';
                matchText.classList.add('text-success');
                matchText.classList.remove('text-danger');
            } else {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
                matchText.textContent = '✗ Passwords do not match';
                matchText.classList.add('text-danger');
                matchText.classList.remove('text-success');
            }
        });
    }
});
