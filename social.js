// Social Media Share Functionality
document.addEventListener('DOMContentLoaded', () => {
    const socialButtons = document.querySelectorAll('.social-btn');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', () => {
            const platform = button.getAttribute('data-share');
            shareOnPlatform(platform);
            
            // Add click animation
            button.style.transform = 'scale(0.9)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

function shareOnPlatform(platform) {
    const url = 'https://www.weltwassertag.at';
    const shareText = getTranslation('share-text');
    const title = currentLang === 'de' ? 'Weltwassertag 2026' : 'World Water Day 2026';
    
    let shareUrl;
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            openShareWindow(shareUrl, 'Facebook');
            break;
            
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
            openShareWindow(shareUrl, 'Twitter');
            break;
            
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
            openShareWindow(shareUrl, 'LinkedIn');
            break;
            
        case 'whatsapp':
            const whatsappText = `${shareText} ${url}`;
            shareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;
            openShareWindow(shareUrl, 'WhatsApp');
            break;
            
        case 'email':
            const emailSubject = title;
            const emailBody = `${shareText}\n\n${url}`;
            shareUrl = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
            window.location.href = shareUrl;
            break;
            
        default:
            console.log('Unknown share platform:', platform);
    }
    
    // Track share event (for analytics)
    trackShareEvent(platform);
}

function openShareWindow(url, platform) {
    const width = 600;
    const height = 500;
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2;
    
    const features = `width=${width},height=${height},left=${left},top=${top},toolbar=no,menubar=no,scrollbars=yes,resizable=yes`;
    
    window.open(url, `share-${platform}`, features);
}

function trackShareEvent(platform) {
    // Log share event to console (replace with actual analytics)
    console.log(`Shared on ${platform} at ${new Date().toISOString()}`);
    
    // Store share history in localStorage
    const shareHistory = JSON.parse(localStorage.getItem('share_history') || '[]');
    shareHistory.push({
        platform: platform,
        timestamp: new Date().toISOString()
    });
    
    // Keep only last 50 shares
    if (shareHistory.length > 50) {
        shareHistory.shift();
    }
    
    localStorage.setItem('share_history', JSON.stringify(shareHistory));
    
    // Show brief thank you message
    showShareConfirmation(platform);
}

function showShareConfirmation(platform) {
    const message = currentLang === 'de' 
        ? `Danke fürs Teilen auf ${getPlatformName(platform)}!` 
        : `Thanks for sharing on ${getPlatformName(platform)}!`;
    
    // Create temporary notification
    const notification = document.createElement('div');
    notification.className = 'share-notification';
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function getPlatformName(platform) {
    const names = {
        facebook: 'Facebook',
        twitter: 'Twitter',
        linkedin: 'LinkedIn',
        whatsapp: 'WhatsApp',
        email: 'E-Mail / Email'
    };
    return names[platform] || platform;
}

// Copy link functionality (bonus feature)
function copyLinkToClipboard() {
    const url = 'https://www.weltwassertag.at';
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            const message = currentLang === 'de' 
                ? 'Link kopiert!' 
                : 'Link copied!';
            showShareConfirmation('clipboard');
        }).catch(err => {
            console.error('Failed to copy link:', err);
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showShareConfirmation('clipboard');
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
        document.body.removeChild(textArea);
    }
}