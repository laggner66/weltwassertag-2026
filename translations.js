// Translations Object
const translations = {
    de: {
        title: "Weltwassertag",
        date: "22. März 2026",
        "countdown-title": "Countdown zum Weltwassertag",
        days: "Tage",
        hours: "Stunden",
        minutes: "Minuten",
        seconds: "Sekunden",
        message1: "Täglich verlieren Millionen Menschen den Zugang zu sauberem Wasser.",
        message2: "Landwirtschaft, Städte und ganze Ökosysteme verdorren.",
        message3: "Doch über unseren Ozeanen verdunstet täglich genug Wasser,<br>um die ganze Menschheit zu versorgen.",
        message4: "Wir holen diesen Kreislauf zurück – mit Sonnenkraft und Verstand.",
        "newsletter-title": "Bleiben Sie informiert",
        "newsletter-desc": "Erhalten Sie Updates und Neuigkeiten zum Weltwassertag 2026",
        "newsletter-placeholder": "Ihre E-Mail-Adresse",
        "newsletter-button": "Anmelden",
        "newsletter-success": "Vielen Dank! Sie wurden erfolgreich angemeldet.",
        "newsletter-error": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        "cta-button": "Mehr erfahren",
        "cta-subtitle": "Entdecken Sie die Lösungen auf weltwassertag.at",
        "social-title": "Teilen Sie diese Botschaft",
        "footer-text": "Gemeinsam für eine nachhaltige Wasserzukunft",
        "share-text": "Weltwassertag 2026 - Gemeinsam für sauberes Wasser. Mit Sonnenkraft den Wasserkreislauf zurückholen. Mehr auf www.weltwassertag.at"
    },
    en: {
        title: "World Water Day",
        date: "March 22, 2026",
        "countdown-title": "Countdown to World Water Day",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
        message1: "Every day, millions of people lose access to clean water.",
        message2: "Agriculture, cities and entire ecosystems are drying out.",
        message3: "Yet over our oceans, enough water evaporates daily<br>to supply all of humanity.",
        message4: "We are bringing this cycle back – with solar power and intelligence.",
        "newsletter-title": "Stay Informed",
        "newsletter-desc": "Receive updates and news about World Water Day 2026",
        "newsletter-placeholder": "Your email address",
        "newsletter-button": "Subscribe",
        "newsletter-success": "Thank you! You have been successfully subscribed.",
        "newsletter-error": "Please enter a valid email address.",
        "cta-button": "Learn More",
        "cta-subtitle": "Discover the solutions at weltwassertag.at",
        "social-title": "Share This Message",
        "footer-text": "Together for a sustainable water future",
        "share-text": "World Water Day 2026 - Together for clean water. Bringing back the water cycle with solar power. Learn more at www.weltwassertag.at"
    }
};

// Current language state
let currentLang = 'de';

// Update page content with translations
function updateContent(lang) {
    currentLang = lang;
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    
    // Update placeholder
    const emailInput = document.getElementById('emailInput');
    if (emailInput) {
        emailInput.placeholder = translations[lang]['newsletter-placeholder'];
    }
    
    // Update language button states
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Save preference to localStorage
    localStorage.setItem('preferredLanguage', lang);
}

// Get current translation
function getTranslation(key) {
    return translations[currentLang][key] || translations['de'][key];
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferredLanguage') || 'de';
    updateContent(savedLang);
    
    // Add event listeners to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            updateContent(lang);
        });
    });
});