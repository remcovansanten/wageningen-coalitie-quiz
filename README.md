# Coalitieakkoord Quiz Wageningen

Een interactieve flashcard game voor wethouders en raadsleden om het coalitieakkoord "Samen aan de Slag" (2022-2026) spelenderwijs te leren.

## Features

- **3 moeilijkheidsniveaus:**
  - 🌱 Starter - Basiskennis over de thema's
  - 🌿 Gevorderd - Specifieke doelen en maatregelen
  - 🌳 Expert - Cijfers, percentages en details

- **9 thema's uit het coalitieakkoord:**
  - Diversiteit & Inclusie
  - Armoede & Kansengelijkheid
  - Wonen & Bouwen
  - Economie
  - Cultuur & Sport
  - Klimaat & Energie
  - Mobiliteit
  - Binnenstad
  - Democratische Vernieuwing

- **B1-niveau teksten** - Alle vragen zijn geschreven in eenvoudig Nederlands
- **Originele tekst als tooltip** - Bekijk de originele beleidstekst
- **Score tracking** - Per thema en totaal
- **Deelfunctie** - Deel je score op social media
- **Responsive design** - Werkt op desktop en mobiel

## Deployment

### Optie 1: GitHub Pages (gratis)

1. Maak een GitHub repository aan
2. Upload alle bestanden
3. Ga naar Settings > Pages
4. Selecteer "main" branch als source
5. Je site is live op `https://[username].github.io/[repo-name]`

### Optie 2: Netlify (gratis)

1. Ga naar [netlify.com](https://netlify.com)
2. Klik "Add new site" > "Deploy manually"
3. Sleep de projectmap naar de upload zone
4. Je site is direct live

### Optie 3: Vercel (gratis)

1. Ga naar [vercel.com](https://vercel.com)
2. Klik "New Project"
3. Import vanuit GitHub of upload handmatig
4. Je site is direct live

### Optie 4: Lokaal testen

```bash
cd flashcardgame
python3 -m http.server 8080
# Open http://localhost:8080
```

## Bestanden

```
flashcardgame/
├── index.html        # Hoofdpagina
├── styles.css        # Wageningen huisstijl
├── game.js           # Game logica
├── questions.js      # Alle quiz vragen
├── wageningen-logo.svg  # Logo
└── README.md         # Deze documentatie
```

## Aanpassen

### Vragen toevoegen/wijzigen

Bewerk `questions.js`. Elke vraag heeft dit formaat:

```javascript
{
    id: 1,
    theme: "diversiteit",  // Thema naam
    level: 1,              // 1=starter, 2=gevorderd, 3=expert
    question: "Vraag in B1-niveau",
    originalText: "Originele tekst uit het akkoord",
    answers: [
        { text: "Antwoord optie", correct: true },
        { text: "Fout antwoord", correct: false },
        // etc.
    ],
    explanation: "Uitleg bij het antwoord"
}
```

### Kleuren aanpassen

Bewerk de CSS variabelen in `styles.css`:

```css
:root {
    --wag-green-dark: #006B3F;
    --wag-green: #00A651;
    --wag-green-light: #7DC242;
    /* etc. */
}
```

## Credits

- Coalitieakkoord: Gemeente Wageningen (GroenLinks, PvdA, D66)
- Ontwikkeld voor educatieve doeleinden

## Licentie

Dit is een educatief project voor de Gemeente Wageningen.
