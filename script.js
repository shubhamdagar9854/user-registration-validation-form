document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const modal = document.getElementById('successModal');
    const closeBtn = document.querySelector('.close');
    const modalCloseBtn = document.querySelector('.modal-close-btn');
    
    // Form elements
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const phone = document.getElementById('phone');
    const terms = document.getElementById('terms');
    const genderRadios = document.querySelectorAll('input[name="gender"]');
    
    // Error elements
    const fullNameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const phoneError = document.getElementById('phoneError');
    const genderError = document.getElementById('genderError');
    const termsError = document.getElementById('termsError');
    
    // Password strength elements
    const passwordStrength = document.getElementById('passwordStrength');
    const passwordStrengthBar = document.createElement('div');
    passwordStrengthBar.className = 'password-strength-bar';
    passwordStrength.appendChild(passwordStrengthBar);
    
    // Validation functions
    function validateFullName() {
        const value = fullName.value.trim();
        if (value === '') {
            showError(fullName, fullNameError, 'Full name is required');
            return false;
        } else if (value.length < 2) {
            showError(fullName, fullNameError, 'Full name must be at least 2 characters');
            return false;
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
            showError(fullName, fullNameError, 'Full name can only contain letters and spaces');
            return false;
        } else {
            showSuccess(fullName, fullNameError);
            return true;
        }
    }
    
    function validateEmail() {
        const value = email.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (value === '') {
            showError(email, emailError, 'Email is required');
            return false;
        } else if (!emailRegex.test(value)) {
            showError(email, emailError, 'Please enter a valid email address');
            return false;
        } else {
            showSuccess(email, emailError);
            return true;
        }
    }
    
    function validatePassword() {
        const value = password.value;
        
        if (value === '') {
            showError(password, passwordError, 'Password is required');
            passwordStrength.classList.remove('show');
            return false;
        } else if (value.length < 8) {
            showError(password, passwordError, 'Password must be at least 8 characters');
            passwordStrength.classList.remove('show');
            return false;
        } else if (!/\d/.test(value)) {
            showError(password, passwordError, 'Password must contain at least 1 number');
            passwordStrength.classList.remove('show');
            return false;
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
            showError(password, passwordError, 'Password must contain at least 1 special character');
            passwordStrength.classList.remove('show');
            return false;
        } else {
            showSuccess(password, passwordError);
            updatePasswordStrength(value);
            return true;
        }
    }
    
    function updatePasswordStrength(password) {
        passwordStrength.classList.add('show');
        
        let strength = 0;
        
        // Length check
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        
        // Character variety checks
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
        
        // Update strength bar
        passwordStrengthBar.className = 'password-strength-bar';
        
        if (strength <= 2) {
            passwordStrengthBar.classList.add('weak');
        } else if (strength <= 4) {
            passwordStrengthBar.classList.add('medium');
        } else {
            passwordStrengthBar.classList.add('strong');
        }
    }
    
    function validateConfirmPassword() {
        const value = confirmPassword.value;
        const passwordValue = password.value;
        
        if (value === '') {
            showError(confirmPassword, confirmPasswordError, 'Please confirm your password');
            return false;
        } else if (value !== passwordValue) {
            showError(confirmPassword, confirmPasswordError, 'Passwords do not match');
            return false;
        } else {
            showSuccess(confirmPassword, confirmPasswordError);
            return true;
        }
    }
    
    function validatePhone() {
        const value = phone.value.trim();
        const phoneRegex = /^\d{10}$/;
        
        if (value === '') {
            showError(phone, phoneError, 'Phone number is required');
            return false;
        } else if (!phoneRegex.test(value)) {
            showError(phone, phoneError, 'Phone number must be exactly 10 digits');
            return false;
        } else {
            showSuccess(phone, phoneError);
            return true;
        }
    }
    
    function validateGender() {
        const selectedGender = document.querySelector('input[name="gender"]:checked');
        
        if (!selectedGender) {
            genderError.textContent = 'Please select your gender';
            genderError.classList.add('show');
            return false;
        } else {
            genderError.classList.remove('show');
            return true;
        }
    }
    
    function validateTerms() {
        if (!terms.checked) {
            termsError.textContent = 'You must agree to the Terms & Conditions';
            termsError.classList.add('show');
            return false;
        } else {
            termsError.classList.remove('show');
            return true;
        }
    }
    
    function showError(input, errorElement, message) {
        input.classList.remove('success');
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    function showSuccess(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.classList.remove('show');
    }
    
    // Real-time validation
    fullName.addEventListener('blur', validateFullName);
    fullName.addEventListener('input', function() {
        if (fullName.classList.contains('error')) {
            validateFullName();
        }
    });
    
    email.addEventListener('blur', validateEmail);
    email.addEventListener('input', function() {
        if (email.classList.contains('error')) {
            validateEmail();
        }
    });
    
    password.addEventListener('input', function() {
        validatePassword();
        if (confirmPassword.value && confirmPassword.classList.contains('success')) {
            validateConfirmPassword();
        }
    });
    
    confirmPassword.addEventListener('input', validateConfirmPassword);
    
    phone.addEventListener('blur', validatePhone);
    phone.addEventListener('input', function() {
        // Remove non-digit characters
        phone.value = phone.value.replace(/\D/g, '');
        if (phone.classList.contains('error')) {
            validatePhone();
        }
    });
    
    genderRadios.forEach(radio => {
        radio.addEventListener('change', validateGender);
    });
    
    terms.addEventListener('change', validateTerms);
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isFullNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isPhoneValid = validatePhone();
        const isGenderValid = validateGender();
        const isTermsValid = validateTerms();
        
        // If all validations pass, show success modal
        if (isFullNameValid && isEmailValid && isPasswordValid && 
            isConfirmPasswordValid && isPhoneValid && isGenderValid && isTermsValid) {
            
            // Show success modal
            modal.classList.add('show');
            
            // Reset form after a delay
            setTimeout(() => {
                form.reset();
                // Remove all validation classes
                const inputs = form.querySelectorAll('input');
                inputs.forEach(input => {
                    input.classList.remove('error', 'success');
                });
                // Hide password strength meter
                passwordStrength.classList.remove('show');
                // Hide all error messages
                const errorMessages = form.querySelectorAll('.error-message');
                errorMessages.forEach(error => {
                    error.classList.remove('show');
                });
            }, 500);
        }
    });
    
    // Modal close functions
    function closeModal() {
        modal.classList.remove('show');
    }
    
    closeBtn.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
    
    // Prevent form resubmission on page refresh
    if (window.history.replaceState) {
        window.history.replaceState(null, null, window.location.href);
    }
});
