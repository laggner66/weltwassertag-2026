// Countdown to World Water Day 2026
const targetDate = new Date('2026-03-22T00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Calculate time units
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update DOM elements
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    if (daysElement) daysElement.textContent = days;
    if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
    if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
    if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');

    // Check if countdown has ended
    if (distance < 0) {
        clearInterval(countdownInterval);
        if (daysElement) daysElement.textContent = '0';
        if (hoursElement) hoursElement.textContent = '00';
        if (minutesElement) minutesElement.textContent = '00';
        if (secondsElement) secondsElement.textContent = '00';
        
        // Display special message when the day arrives
        const countdownSection = document.querySelector('.countdown-section');
        if (countdownSection) {
            const celebrationMsg = document.createElement('div');
            celebrationMsg.className = 'celebration-message';
            celebrationMsg.innerHTML = currentLang === 'de' 
                ? '<i class="fas fa-check-circle"></i> Heute ist Weltwassertag!' 
                : '<i class="fas fa-check-circle"></i> Today is World Water Day!';
            countdownSection.appendChild(celebrationMsg);
        }
    }
}

// Initialize countdown
let countdownInterval;

document.addEventListener('DOMContentLoaded', () => {
    // Update immediately
    updateCountdown();
    
    // Update every second
    countdownInterval = setInterval(updateCountdown, 1000);
});