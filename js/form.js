/* ==========================================
   The Karmic Universe - Form Handler
   EmailJS Integration for Contact Forms
   ========================================== */

// ========== EMAILJS CONFIGURATION ==========
// Replace these with your EmailJS credentials
const EMAILJS_CONFIG = {
    serviceId: 'YOUR_SERVICE_ID',      // Get from EmailJS dashboard
    templateId: 'YOUR_TEMPLATE_ID',    // Get from EmailJS dashboard
    publicKey: 'YOUR_PUBLIC_KEY'       // Get from EmailJS dashboard
};

// ========== INITIALIZE EMAILJS ==========
(function() {
    // Initialize EmailJS with your public key
    // Uncomment when you have your credentials
    // emailjs.init(EMAILJS_CONFIG.publicKey);
})();

// ========== FORM SUBMISSION HANDLER ==========
document.addEventListener('DOMContentLoaded', () => {
    const contactForms = document.querySelectorAll('#contactForm');
    
    contactForms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
});

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    
    // Disable submit button and show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    
    // Get form data
    const formData = {
        first_name: form.first_name?.value || form.querySelector('[name="first_name"]')?.value,
        last_name: form.last_name?.value || '',
        email: form.email?.value || form.querySelector('[name="email"]')?.value,
        phone: form.phone?.value || form.querySelector('[name="phone"]')?.value,
        service: form.service?.value || form.querySelector('[name="service"]')?.value,
        message: form.message?.value || form.querySelector('[name="message"]')?.value,
        to_email: 'swapnil@thekarmicuniverse.com'
    };
    
    try {
        // Option 1: EmailJS (Recommended)
        // Uncomment when you have EmailJS credentials configured
        /*
        const response = await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            formData
        );
        
        if (response.status === 200) {
            showSuccessMessage(form);
            form.reset();
        } else {
            throw new Error('Failed to send email');
        }
        */
        
        // Option 2: FormSubmit.co (No configuration needed)
        const formSubmitResponse = await fetch('https://formsubmit.co/ajax/swapnil@thekarmicuniverse.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: `${formData.first_name} ${formData.last_name}`.trim(),
                email: formData.email,
                phone: formData.phone,
                service: formData.service,
                message: formData.message,
                _subject: `New Contact Form Submission from ${formData.first_name}`,
                _captcha: 'false',
                _template: 'table'
            })
        });
        
        if (formSubmitResponse.ok) {
            showSuccessMessage(form);
            form.reset();
        } else {
            throw new Error('Failed to send email');
        }
        
    } catch (error) {
        console.error('Form submission error:', error);
        showErrorMessage(form);
    } finally {
        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
    }
}

// ========== SUCCESS MESSAGE ==========
function showSuccessMessage(form) {
    // Create success message element
    const successMessage = document.createElement('div');
    successMessage.className = 'form-message success-message';
    successMessage.style.cssText = `
        padding: 1.5rem;
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        border-radius: 12px;
        margin-top: 1.5rem;
        text-align: center;
        font-weight: 600;
        animation: slideInUp 0.5s ease;
    `;
    successMessage.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 2rem; margin-bottom: 0.5rem; display: block;"></i>
        <p style="margin: 0; font-size: 1.1rem;">Thank you for reaching out!</p>
        <p style="margin: 0.5rem 0 0 0; font-size: 0.95rem; opacity: 0.9;">We'll get back to you within 24 hours.</p>
    `;
    
    // Remove any existing messages
    const existingMessages = form.querySelectorAll('.form-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Add success message after form
    form.parentElement.insertBefore(successMessage, form.nextSibling);
    
    // Scroll to message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successMessage.style.animation = 'slideOutDown 0.5s ease';
        setTimeout(() => successMessage.remove(), 500);
    }, 5000);
}

// ========== ERROR MESSAGE ==========
function showErrorMessage(form) {
    // Create error message element
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-message error-message';
    errorMessage.style.cssText = `
        padding: 1.5rem;
        background: linear-gradient(135deg, #dc3545, #c82333);
        color: white;
        border-radius: 12px;
        margin-top: 1.5rem;
        text-align: center;
        font-weight: 600;
        animation: slideInUp 0.5s ease;
    `;
    errorMessage.innerHTML = `
        <i class="fas fa-exclamation-circle" style="font-size: 2rem; margin-bottom: 0.5rem; display: block;"></i>
        <p style="margin: 0; font-size: 1.1rem;">Oops! Something went wrong.</p>
        <p style="margin: 0.5rem 0 0 0; font-size: 0.95rem; opacity: 0.9;">Please try again or contact us directly at swapnil@thekarmicuniverse.com</p>
    `;
    
    // Remove any existing messages
    const existingMessages = form.querySelectorAll('.form-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Add error message after form
    form.parentElement.insertBefore(errorMessage, form.nextSibling);
    
    // Scroll to message
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Remove message after 7 seconds
    setTimeout(() => {
        errorMessage.style.animation = 'slideOutDown 0.5s ease';
        setTimeout(() => errorMessage.remove(), 500);
    }, 7000);
}

// ========== FORM VALIDATION ==========
function validateForm(formData) {
    const errors = [];
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        errors.push('Please enter a valid email address');
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (formData.phone && !phoneRegex.test(formData.phone)) {
        errors.push('Please enter a valid phone number');
    }
    
    // Required fields
    if (!formData.first_name || formData.first_name.trim() === '') {
        errors.push('Please enter your name');
    }
    
    if (!formData.message || formData.message.trim() === '') {
        errors.push('Please enter a message');
    }
    
    return errors;
}

// ========== REAL-TIME VALIDATION ==========
function initRealTimeValidation() {
    const forms = document.querySelectorAll('#contactForm');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateField(input);
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove existing error
    removeFieldError(field);
    
    // Check if required
    if (field.hasAttribute('required') && value === '') {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value !== '') {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    field.style.borderColor = '#dc3545';
    
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.style.cssText = `
        display: block;
        color: #dc3545;
        font-size: 0.85rem;
        margin-top: 0.25rem;
        animation: fadeIn 0.3s ease;
    `;
    errorElement.textContent = message;
    
    field.parentElement.appendChild(errorElement);
}

function removeFieldError(field) {
    field.classList.remove('error');
    field.style.borderColor = '';
    
    const errorElement = field.parentElement.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Initialize real-time validation
document.addEventListener('DOMContentLoaded', () => {
    initRealTimeValidation();
});

// ========== ANIMATIONS FOR MESSAGES ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(30px);
        }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

console.log('%c📧 Form Handler Loaded', 'color: #FF5A1F; font-size: 14px; font-weight: bold;');

/* ==========================================
   SETUP INSTRUCTIONS FOR EMAILJS
   ==========================================
   
   1. Sign up at https://www.emailjs.com/
   2. Create a new Email Service (Gmail, Outlook, etc.)
   3. Create an Email Template with these variables:
      - {{first_name}}
      - {{last_name}}
      - {{email}}
      - {{phone}}
      - {{service}}
      - {{message}}
   4. Get your Service ID, Template ID, and Public Key
   5. Replace the values in EMAILJS_CONFIG at the top of this file
   6. Uncomment the EmailJS code in handleFormSubmit function
   7. Comment out or remove the FormSubmit.co code
   
   ==========================================
   ALTERNATIVE: FormSubmit.co (Current Setup)
   ==========================================
   
   The current code uses FormSubmit.co which requires no setup.
   Just replace 'swapnil@thekarmicuniverse.com' with your email.
   
   FormSubmit.co will send you a confirmation email on first use.
   Click the link in that email to activate the endpoint.
   
   ==========================================
*/
