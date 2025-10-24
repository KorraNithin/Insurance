// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('insuranceForm');
    const submitButton = form.querySelector('button[type="submit"]');

    // Validation rules
    const validationRules = {
        fullName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s'-]+$/,
            message: 'Please enter a valid full name (letters, spaces, hyphens, and apostrophes only)'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            required: true,
            pattern: /^[\d\s\-\+\(\)]+$/,
            minLength: 10,
            message: 'Please enter a valid phone number (at least 10 digits)'
        },
        dob: {
            required: true,
            validate: function(value) {
                const dob = new Date(value);
                const today = new Date();
                const age = today.getFullYear() - dob.getFullYear();
                return age >= 18 && age <= 120;
            },
            message: 'You must be at least 18 years old'
        },
        gender: {
            required: true,
            message: 'Please select your gender'
        },
        address: {
            required: true,
            minLength: 5,
            message: 'Please enter a valid street address'
        },
        city: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s'-]+$/,
            message: 'Please enter a valid city name'
        },
        state: {
            required: true,
            minLength: 2,
            message: 'Please enter a valid state/province'
        },
        postalCode: {
            required: true,
            pattern: /^[A-Za-z0-9\s-]+$/,
            minLength: 3,
            message: 'Please enter a valid postal code'
        },
        policyType: {
            required: true,
            message: 'Please select a policy type'
        },
        coverageAmount: {
            required: true,
            message: 'Please select a coverage amount'
        },
        previousInsurance: {
            required: true,
            message: 'Please indicate if you have previous insurance'
        },
        startDate: {
            required: true,
            validate: function(value) {
                const startDate = new Date(value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return startDate >= today;
            },
            message: 'Start date must be today or in the future'
        },
        terms: {
            required: true,
            validate: function(value, element) {
                return element.checked;
            },
            message: 'You must agree to the terms and conditions'
        }
    };

    // Validate single field
    function validateField(fieldName, value, element) {
        const rules = validationRules[fieldName];
        if (!rules) return { valid: true };

        // Required check
        if (rules.required && !value.trim()) {
            return {
                valid: false,
                message: rules.message || `${fieldName} is required`
            };
        }

        // Skip other validations if field is empty and not required
        if (!value.trim() && !rules.required) {
            return { valid: true };
        }

        // Min length check
        if (rules.minLength && value.trim().length < rules.minLength) {
            return {
                valid: false,
                message: rules.message || `Minimum ${rules.minLength} characters required`
            };
        }

        // Pattern check
        if (rules.pattern && !rules.pattern.test(value)) {
            return {
                valid: false,
                message: rules.message || 'Invalid format'
            };
        }

        // Custom validation function
        if (rules.validate && !rules.validate(value, element)) {
            return {
                valid: false,
                message: rules.message || 'Invalid value'
            };
        }

        return { valid: true };
    }

    // Show error message
    function showError(fieldName, message) {
        const errorElement = document.getElementById(`${fieldName}Error`);
        const formGroup = document.getElementById(fieldName).closest('.form-group');

        if (errorElement) {
            errorElement.textContent = message;
        }
        if (formGroup) {
            formGroup.classList.add('has-error');
        }
    }

    // Clear error message
    function clearError(fieldName) {
        const errorElement = document.getElementById(`${fieldName}Error`);
        const formGroup = document.getElementById(fieldName).closest('.form-group');

        if (errorElement) {
            errorElement.textContent = '';
        }
        if (formGroup) {
            formGroup.classList.remove('has-error');
        }
    }

    // Add real-time validation to all form fields
    Object.keys(validationRules).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            // Validate on blur
            field.addEventListener('blur', function() {
                const validation = validateField(fieldName, this.value, this);
                if (!validation.valid) {
                    showError(fieldName, validation.message);
                } else {
                    clearError(fieldName);
                }
            });

            // Clear error on input
            field.addEventListener('input', function() {
                clearError(fieldName);
            });

            // For checkboxes, validate on change
            if (field.type === 'checkbox') {
                field.addEventListener('change', function() {
                    const validation = validateField(fieldName, this.value, this);
                    if (!validation.valid) {
                        showError(fieldName, validation.message);
                    } else {
                        clearError(fieldName);
                    }
                });
            }
        }
    });

    // Validate all fields
    function validateForm() {
        let isValid = true;
        const formData = new FormData(form);

        Object.keys(validationRules).forEach(fieldName => {
            const field = document.getElementById(fieldName);
            if (field) {
                const value = field.type === 'checkbox' ? field.checked.toString() : field.value;
                const validation = validateField(fieldName, value, field);

                if (!validation.valid) {
                    showError(fieldName, validation.message);
                    isValid = false;
                } else {
                    clearError(fieldName);
                }
            }
        });

        return isValid;
    }

    // Handle form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validate form
        if (!validateForm()) {
            // Scroll to first error
            const firstError = document.querySelector('.has-error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Collect form data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Show loading state
        submitButton.classList.add('loading');
        submitButton.disabled = true;

        try {
            // Submit to backend
            const response = await fetch('/api/insurance/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                const result = await response.json();

                // Show success message
                document.getElementById('successMessage').style.display = 'block';
                document.getElementById('errorMessage').style.display = 'none';

                // Reset form
                form.reset();

                // Scroll to success message
                document.getElementById('successMessage').scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });

                // Hide success message after 5 seconds
                setTimeout(() => {
                    document.getElementById('successMessage').style.display = 'none';
                }, 5000);
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Error submitting form:', error);

            // Show error message
            document.getElementById('errorMessage').style.display = 'block';
            document.getElementById('successMessage').style.display = 'none';

            // Scroll to error message
            document.getElementById('errorMessage').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        } finally {
            // Remove loading state
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
        }
    });

    // Handle form reset
    form.addEventListener('reset', function() {
        // Clear all errors
        Object.keys(validationRules).forEach(fieldName => {
            clearError(fieldName);
        });

        // Hide messages
        document.getElementById('successMessage').style.display = 'none';
        document.getElementById('errorMessage').style.display = 'none';
    });
});
