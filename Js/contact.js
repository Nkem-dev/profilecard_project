
        class ContactForm {  //form manager that oversees all validation, submission, and user interactions
            constructor() { //form initialization
                // Find all key form elements by their id; form, success message and button.
                this.form = document.getElementById('contact-form'); //
                this.successMessage = document.getElementById('success-message');
                this.submitButton = document.querySelector('button[type="submit"]');
                
                // Define validation rules for each form input
                this.validationRules = {
                    name: {
                        required: true,
                        errorMessage: 'Full name is required.'
                    },
                    email: {
                        required: true,
                        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        errorMessage: 'Please enter a valid email address.'
                    },
                    subject: {
                        required: true,
                        errorMessage: 'Subject is required.'
                    },
                    message: {
                        required: true,
                        minLength: 10,
                        errorMessage: 'Message must be at least 10 characters long.'
                    }
                };

                this.init(); //start validation or initialize validation
            }

            init() {
                // Real-time validation on input
                this.form.addEventListener('input', (e) => {
                    this.validateField(e.target); //checks field input that changed
                    this.toggleSubmitButton(); //update submit button
                });

                // Form submission
                this.form.addEventListener('submit', (e) => {
                    e.preventDefault(); //stops default browser submission
                    if (this.validateForm()) { //final validation check for inputs
                        this.handleSubmit(); //submit form if valid
                    }
                });

                // Initial form default state
                this.validateAllFields(); //check all fields when page loads and shows initial error message
            }

            validateField(field) {
            //   get input field information
                const fieldName = field.name; //name, email, etc
                const value = field.value.trim(); //get the value of what the user is inputing into the field and remove extra spaces
                const rules = this.validationRules[fieldName]; //rules for that particular field input
                const errorElement = document.getElementById(`${fieldName}-error`); //error message container
                
                if (!rules) return; //skip if no rules is not defined for a particular field

                let isValid = true; //assume field is valid until proven otherwise
                let errorMessage = ''; //no error message yet

                // Required validation
                if (rules.required && !value) {
                    isValid = false;
                    errorMessage = rules.errorMessage;
                }
                // Email pattern validation
                else if (fieldName === 'email' && rules.pattern && !rules.pattern.test(value)) {
                    isValid = false;
                    errorMessage = rules.errorMessage;
                }
                // Message length validation
                else if (fieldName === 'message' && value.length < rules.minLength) {
                    isValid = false;
                    errorMessage = rules.errorMessage;
                }

                this.setFieldError(field, errorElement, !isValid, errorMessage);
                return isValid;
            }

            setFieldError(field, errorElement, hasError, message) {
                if (hasError) {
                    field.classList.add('error');
                    errorElement.textContent = message;
                    errorElement.classList.remove('hidden');
                    field.setAttribute('aria-invalid', 'true');
                } else {
                    field.classList.remove('error');
                    errorElement.classList.add('hidden');
                    field.setAttribute('aria-invalid', 'false');
                    field.removeAttribute('aria-describedby');
                }
            }

            validateAllFields() {
                const fields = this.form.querySelectorAll('input, textarea');
                fields.forEach(field => this.validateField(field));
            }

            validateForm() {
                this.validateAllFields();
                const hasErrors = Array.from(this.form.querySelectorAll('.error')).length > 0;
                return !hasErrors;
            }

            toggleSubmitButton() {
                const isFormValid = this.form.querySelectorAll('.error').length === 0;
                this.submitButton.disabled = !isFormValid;
            }

            async handleSubmit() {
                // Simulate API call
                this.submitButton.disabled = true;
                this.submitButton.textContent = 'Sending...';

                try {
                    // Simulate network delay
                    await new Promise(resolve => setTimeout(resolve, 1500));

                    // Hide all error messages
                    this.form.querySelectorAll('.error-message').forEach(el => {
                        el.classList.add('hidden');
                    });

                    // Clear form
                    this.form.reset();

                    // Show success message
                    this.successMessage.classList.remove('hidden');
                    this.submitButton.disabled = true;

                    // Scroll to success message
                    this.successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

                } catch (error) {
                    console.error('Submission failed:', error);
                    // In a real app, you'd show an error message here
                } finally {
                    this.submitButton.disabled = false;
                    this.submitButton.textContent = 'Send Message';
                }
            }
        }

        // Initialize form when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            new ContactForm();
        });

        // Keyboard accessibility: allow form navigation with Tab
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
                // Prevent default Enter behavior on non-textarea inputs
                if (!e.target.form.querySelector(':focus').matches('button, [type="submit"]')) {
                    e.preventDefault();
                }
            }
        });