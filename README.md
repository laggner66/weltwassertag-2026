# 🌊 Weltwassertag 2026 - Landing Page

Eine moderne, interaktive Landing Page für den **Weltwassertag am 22. März 2026** mit vollständiger Mehrsprachigkeit (Deutsch/Englisch), Live-Countdown, Newsletter-Anmeldung und Social Media Integration.

---

## ✨ Features

### 🎯 Hauptfunktionen

1. **📅 Live-Countdown**
   - Echtzeit-Countdown bis zum 22. März 2026
   - Anzeige in Tagen, Stunden, Minuten und Sekunden
   - Automatische Aktualisierung jede Sekunde
   - Spezielle Feiertagsmeldung am Zieltag

2. **🌍 Mehrsprachigkeit (DE/EN)**
   - Vollständige Übersetzung aller Inhalte
   - Sprachumschalter mit Flaggen (🇩🇪 Deutsch / 🇬🇧 English)
   - Speicherung der Sprachpräferenz im Browser (localStorage)
   - Tastaturkürzel: Drücken Sie 'L' zum Sprachwechsel

3. **📧 Newsletter-Anmeldung**
   - E-Mail-Validierung in Echtzeit
   - Benutzerfreundliches Feedback (Erfolg/Fehler)
   - Speicherung der Anmeldung im Browser
   - Responsive Formulargestaltung
   - Tastaturkürzel: Drücken Sie 'S' zum Fokussieren

4. **📱 Social Media Share-Buttons**
   - **Facebook** - Teilen auf Facebook
   - **Twitter** - Tweet mit vorformatiertem Text
   - **LinkedIn** - Professionelles Netzwerk teilen
   - **WhatsApp** - Direktes Teilen per Messenger
   - **E-Mail** - Per E-Mail weiterleiten
   - Automatisches Tracking der Share-Events
   - Visuelle Bestätigungsmeldungen

5. **🎨 Modernes Design**
   - Glassmorphism-Effekte mit Blur
   - Animierte Wassertropfen im Hintergrund
   - Ozean-inspirierte Farbpalette (Blau-Türkis-Gold)
   - Smooth Scroll-Animationen
   - Responsive Design für alle Geräte
   - Parallax-Effekte

### 🚀 Weitere Highlights

- **Barrierefreiheit**: Respektiert "Reduce Motion" Browser-Einstellungen
- **Performance**: Keine externen Dependencies, schnelle Ladezeiten
- **SEO-optimiert**: Meta-Tags und semantisches HTML
- **Easter Egg**: Konami-Code für versteckte Animation 🎮
- **Keyboard Navigation**: Vollständige Tastatursteuerung
- **Smooth Animations**: Gestaffelte Fade-in-Effekte

---

## 📂 Projektstruktur

```
weltwassertag-2026/
├── index.html                 # Haupt-HTML-Datei
├── css/
│   └── style.css             # Alle Styles (14.9 KB)
├── js/
│   ├── translations.js       # Mehrsprachigkeits-System (4.5 KB)
│   ├── countdown.js          # Countdown-Logik (2.3 KB)
│   ├── newsletter.js         # Newsletter-Formular (4.5 KB)
│   ├── social.js            # Social Share Funktionen (5.4 KB)
│   └── main.js              # Hauptlogik & Animationen (6.7 KB)
└── README.md                # Diese Datei
```

---

## 🎨 Farbschema

```css
--primary-blue: #0077BE        /* Hauptblau */
--secondary-blue: #00A8CC      /* Sekundärblau */
--accent-cyan: #00D9FF         /* Akzent-Türkis */
--accent-gold: #FFB400         /* Akzent-Gold */
--dark-blue: #003D5B           /* Dunkelblau */
--problem-red: #FF6B6B         /* Problem-Rot */
--hope-cyan: #4ECDC4           /* Hoffnung-Cyan */
```

---

## 🌐 Mehrsprachigkeit

### Unterstützte Sprachen

- **Deutsch (DE)** - Standardsprache
- **English (EN)** - Vollständig übersetzt

### Übersetzte Elemente

- Header & Titel
- Countdown-Labels
- Botschafts-Texte (alle 4 Absätze)
- Newsletter-Sektion
- Call-to-Action Buttons
- Social Media Titel
- Footer-Text
- Benachrichtigungen & Fehlermeldungen

### Hinzufügen weiterer Sprachen

Bearbeiten Sie `js/translations.js` und fügen Sie ein neues Sprachobjekt hinzu:

```javascript
const translations = {
    de: { /* Deutsche Übersetzungen */ },
    en: { /* Englische Übersetzungen */ },
    fr: { /* Französische Übersetzungen */ }
};
```

Dann fügen Sie einen neuen Button in `index.html` hinzu:

```html
<button class="lang-btn" data-lang="fr">
    <span class="flag">🇫🇷</span> FR
</button>
```

---

## 📧 Newsletter-Integration

Die Newsletter-Funktion ist aktuell als **Frontend-Demo** implementiert und simuliert eine Anmeldung.

### Integration mit echtem Backend

Ersetzen Sie in `js/newsletter.js` die Funktion `simulateNewsletterSubmission()` durch einen echten API-Call:

```javascript
async function submitToNewsletter(email) {
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email })
    });
    
    if (!response.ok) {
        throw new Error('Submission failed');
    }
    
    return await response.json();
}
```

### Empfohlene Newsletter-Services

- **Mailchimp** - https://mailchimp.com
- **SendGrid** - https://sendgrid.com
- **Brevo (Sendinblue)** - https://www.brevo.com
- **ConvertKit** - https://convertkit.com

---

## 📱 Social Media Integration

### Unterstützte Plattformen

| Platform | Funktion | URL-Format |
|----------|----------|------------|
| **Facebook** | Teilen | `facebook.com/sharer/sharer.php?u=URL` |
| **Twitter** | Tweet | `twitter.com/intent/tweet?text=TEXT&url=URL` |
| **LinkedIn** | Teilen | `linkedin.com/sharing/share-offsite/?url=URL` |
| **WhatsApp** | Nachricht | `wa.me/?text=TEXT` |
| **E-Mail** | mailto | `mailto:?subject=SUBJECT&body=BODY` |

### Anpassung der Share-Texte

Bearbeiten Sie in `js/translations.js` den Schlüssel `share-text`:

```javascript
de: {
    "share-text": "Ihr individueller Share-Text hier..."
}
```

---

## 🎯 Call-to-Action

Die Landingpage verweist auf **www.weltwassertag.at**. 

### URL ändern

In `index.html` Zeile ~123:

```html
<a href="https://www.weltwassertag.at" target="_blank" ...>
```

Und in `js/social.js` Zeile ~8:

```javascript
const url = 'https://www.weltwassertag.at';
```

---

## 🔧 Technische Details

### Verwendete Technologien

- **HTML5** - Semantisches Markup
- **CSS3** - Custom Properties, Animations, Grid, Flexbox
- **Vanilla JavaScript** - Keine Frameworks, pure ES6+
- **Font Awesome 6.4.0** - Icons (via CDN)
- **Google Fonts** - Inter Font Family (via CDN)

### Browser-Kompatibilität

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  
✅ Mobile Browsers (iOS Safari, Chrome Mobile)

### Performance

- **First Contentful Paint**: < 1s
- **Total Page Size**: ~45 KB (ohne Bilder)
- **JavaScript**: ~24 KB (unkomprimiert)
- **CSS**: ~15 KB (unkomprimiert)

---

## 🚀 Deployment

### Option 1: Statisches Hosting

Die Website kann auf jedem statischen Hosting-Service deployed werden:

- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Cloudflare Pages**

### Option 2: Eigener Server

Laden Sie alle Dateien auf Ihren Webserver und stellen Sie sicher, dass:
- `index.html` im Root-Verzeichnis liegt
- Die Ordnerstruktur (`css/`, `js/`) erhalten bleibt

### Option 3: GenSpark Publish

Nutzen Sie den **Publish-Tab** in GenSpark für One-Click-Deployment!

---

## 📱 Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 768px) {
    /* Anpassungen für Tablets */
}

/* Mobile */
@media (max-width: 480px) {
    /* Anpassungen für Smartphones */
}
```

---

## ⌨️ Tastaturkürzel

- **L** - Sprachwechsel (DE ↔ EN)
- **S** - Newsletter-Feld fokussieren
- **Konami-Code** - Easter Egg aktivieren
  (`↑ ↑ ↓ ↓ ← → ← → B A`)

---

## 🎨 Design-Philosophie

### Die vier Botschaften

1. **Problem** (Rot) - Wassermangel weltweit
2. **Konsequenz** (Orange) - Verdorrende Ökosysteme  
3. **Hoffnung** (Türkis) - Wasser über den Ozeanen ⭐
4. **Lösung** (Gold) - Kreislauf mit Sonnenkraft ⭐

Die letzten beiden Botschaften sind visuell hervorgehoben durch:
- Größere Schrift
- Stärkere Farben
- Box-Shadow-Effekte
- Erhöhtes Font-Weight

---

## 📈 Analytics & Tracking

### Share-Event Tracking

Share-Events werden im Browser localStorage gespeichert:

```javascript
localStorage.getItem('share_history')
// Returns: [{platform: 'facebook', timestamp: '2025-...'}, ...]
```

### Integration mit Analytics-Tools

Fügen Sie in `js/social.js` in der Funktion `trackShareEvent()` Ihren Analytics-Code hinzu:

```javascript
// Google Analytics Example
gtag('event', 'share', {
    'event_category': 'Social',
    'event_label': platform
});
```

---

## 🐛 Bekannte Limitationen

1. **Newsletter**: Frontend-Simulation, kein echtes Backend
2. **Share-Tracking**: Nur client-seitig (localStorage)
3. **Countdown**: Basiert auf Browser-Zeit (kann ungenau sein)

---

## 🔮 Mögliche Erweiterungen

### Zukünftige Features

- [ ] CMS-Integration für Content-Verwaltung
- [ ] Mehrere Event-Termine (nicht nur 2026)
- [ ] Interaktive Wasser-Visualisierung mit Canvas
- [ ] Countdown-Benachrichtigungen (Push Notifications)
- [ ] Download-Bereich für Materialien
- [ ] FAQ-Sektion
- [ ] Testimonials / Zitate-Slider
- [ ] Integration mit Google Maps (Veranstaltungsorte)
- [ ] Video-Hintergrund Option
- [ ] Dark Mode Toggle

---

## 📞 Support & Kontakt

Bei Fragen oder Problemen:

1. Überprüfen Sie die Browser-Konsole auf Fehler
2. Stellen Sie sicher, dass JavaScript aktiviert ist
3. Testen Sie in einem anderen Browser
4. Leeren Sie Browser-Cache und localStorage

---

## 📄 Lizenz

Dieses Projekt wurde für den **Weltwassertag 2026** erstellt.

---

## 🌊 Über den Weltwassertag

Der Weltwassertag findet jährlich am **22. März** statt und wurde 1992 von den Vereinten Nationen ins Leben gerufen. Er dient dazu, auf die Bedeutung von sauberem Wasser aufmerksam zu machen und die nachhaltige Bewirtschaftung von Wasserressourcen zu fördern.

### Mehr Informationen

🔗 **www.weltwassertag.at**

---

**Erstellt mit 💧 und ☀️ für eine nachhaltige Wasserzukunft**