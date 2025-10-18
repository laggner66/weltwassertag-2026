// Main JavaScript - Animation and Interaction Handler
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations
    initAnimations();
    
    // Add smooth scrolling
    initSmoothScrolling();
    
    // Add intersection observer for scroll animations
    initScrollAnimations();
    
    // Add particle effects on hover
    initParticleEffects();
});

// Initialize entrance animations
function initAnimations() {
    const elements = document.querySelectorAll('.header, .countdown-section, .message-card, .newsletter-card, .cta-section, .social-section');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 150 * index);
    });
}

// Smooth scrolling for internal links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll animations with Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe message texts
    document.querySelectorAll('.message-text').forEach(element => {
        observer.observe(element);
    });
}

// Particle effects on CTA button hover
function initParticleEffects() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', createParticles);
    }
}

function createParticles(e) {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = '50%';
        particle.style.top = '50%';
        
        button.style.position = 'relative';
        button.style.overflow = 'visible';
        button.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const velocity = 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.animate([
            { 
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1
            },
            { 
                transform: `translate(calc(-50% + ${vx}px), calc(-50% + ${vy}px)) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => particle.remove();
    }
}

// Add typing effect to main title (bonus feature)
function addTypingEffect() {
    const titleElement = document.querySelector('.main-title');
    if (!titleElement) return;
    
    const originalText = titleElement.textContent;
    titleElement.textContent = '';
    titleElement.style.opacity = '1';
    
    let index = 0;
    const typingInterval = setInterval(() => {
        if (index < originalText.length) {
            titleElement.textContent += originalText.charAt(index);
            index++;
        } else {
            clearInterval(typingInterval);
        }
    }, 100);
}

// Add parallax effect to background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const waterDrops = document.querySelector('.water-drops');
    
    if (waterDrops) {
        waterDrops.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Keyboard navigation enhancement
document.addEventListener('keydown', (e) => {
    // Press 'L' to change language
    if (e.key === 'l' || e.key === 'L') {
        const currentLangButton = document.querySelector('.lang-btn.active');
        if (currentLangButton) {
            const nextLang = currentLangButton.getAttribute('data-lang') === 'de' ? 'en' : 'de';
            const nextButton = document.querySelector(`.lang-btn[data-lang="${nextLang}"]`);
            if (nextButton) {
                nextButton.click();
            }
        }
    }
    
    // Press 'S' to focus on newsletter
    if (e.key === 's' || e.key === 'S') {
        const emailInput = document.getElementById('emailInput');
        if (emailInput) {
            emailInput.focus();
            emailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// Log page interactions for debugging
const logInteraction = (action, details) => {
    console.log(`[Interaction] ${action}:`, details);
};

// Easter egg - Konami code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);
    
    if (konamiCode.join(',').includes(konamiPattern.join(','))) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    const waterDrops = document.querySelectorAll('.drop');
    waterDrops.forEach(drop => {
        drop.style.background = 'linear-gradient(to bottom, #FFD700, #FFA500)';
        drop.style.animation = 'drop 2s infinite ease-in';
    });
    
    const message = currentLang === 'de' 
        ? '🌊 Wassertropfen-Regen aktiviert! 💧' 
        : '🌊 Water drop rain activated! 💧';
    
    alert(message);
    
    // Reset after 10 seconds
    setTimeout(() => {
        waterDrops.forEach(drop => {
            drop.style.background = '';
            drop.style.animation = '';
        });
    }, 10000);
}

// Performance monitoring
if (window.performance) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
        }, 0);
    });
}