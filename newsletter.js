// Newsletter Form Handler
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('emailInput');
    const messageDiv = document.getElementById('newsletterMessage');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            
            // Validate email
            if (!isValidEmail(email)) {
                showMessage('error', getTranslation('newsletter-error'));
                return;
            }

            // Disable form during submission
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = currentLang === 'de' ? 'Wird angemeldet...' : 'Subscribing...';

            try {
                // Simulate API call (replace with actual API endpoint)
                await simulateNewsletterSubmission(email);
                
                // Show success message
                showMessage('success', getTranslation('newsletter-success'));
                
                // Reset form
                form.reset();
                
                // Store subscription in localStorage (for demo purposes)
                localStorage.setItem('newsletter_subscribed', 'true');
                localStorage.setItem('newsletter_email', email);
                
            } catch (error) {
                showMessage('error', currentLang === 'de' 
                    ? 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' 
                    : 'An error occurred. Please try again later.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });

        // Real-time email validation
        emailInput.addEventListener('input', () => {
            if (messageDiv.textContent) {
                messageDiv.textContent = '';
                messageDiv.className = 'newsletter-message';
            }
        });
    }
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message function
function showMessage(type, message) {
    const messageDiv = document.getElementById('newsletterMessage');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `newsletter-message ${type}`;
        
        // Add animation
        messageDiv.style.animation = 'none';
        setTimeout(() => {
            messageDiv.style.animation = 'fadeInUp 0.5s ease';
        }, 10);
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageDiv.style.animation = 'fadeOut 0.5s ease';
                setTimeout(() => {
                    messageDiv.textContent = '';
                    messageDiv.className = 'newsletter-message';
                }, 500);
            }, 5000);
        }
    }
}

// Simulate newsletter submission (replace with actual API call)
function simulateNewsletterSubmission(email) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate 95% success rate
            if (Math.random() > 0.05) {
                console.log('Newsletter subscription:', email);
                resolve({ success: true });
            } else {
                reject(new Error('Submission failed'));
            }
        }, 1500);
    });
}

// Check if user is already subscribed
function checkExistingSubscription() {
    const isSubscribed = localStorage.getItem('newsletter_subscribed');
    const subscribedEmail = localStorage.getItem('newsletter_email');
    
    if (isSubscribed === 'true' && subscribedEmail) {
        const emailInput = document.getElementById('emailInput');
        const messageDiv = document.getElementById('newsletterMessage');
        
        if (emailInput && messageDiv) {
            emailInput.value = subscribedEmail;
            showMessage('success', currentLang === 'de' 
                ? 'Sie sind bereits angemeldet!' 
                : 'You are already subscribed!');
        }
    }
}

// Check subscription on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(checkExistingSubscription, 500);
});