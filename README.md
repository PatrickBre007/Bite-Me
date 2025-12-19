# 🍔 Bite Me - Hamburgeria Moderna

Un sito web moderno e professionale per l'hamburgeria **Bite Me**, realizzato con React, Vite e Three.js.

## 🌟 Caratteristiche

- **Hamburger 3D Realistico**: Modello 3D interattivo che ruota automaticamente nella hero section
- **Design Responsivo**: Perfettamente ottimizzato per desktop, tablet e mobile
- **Animazioni Fluide**: Utilizzo di Framer Motion per transizioni ed effetti eleganti
- **Menu Completo**: Showcase dettagliato dei prodotti con prezzi e descrizioni
- **Sezioni Informative**: Chi Siamo e Come Lavoriamo
- **Palette Colori**: Arancione, marrone, verde, giallo - i colori naturali di un hamburger
- **Performance Ottimizzate**: Caricamento veloce e esperienza utente fluida

## 🚀 Tecnologie Utilizzate

- **React 18**: Framework UI moderno
- **Vite**: Build tool ultra-veloce
- **Three.js**: Grafica 3D nel browser
- **@react-three/fiber**: React renderer per Three.js
- **@react-three/drei**: Helpers utili per React Three Fiber
- **Framer Motion**: Libreria per animazioni
- **Tailwind CSS**: Framework CSS utility-first
- **React Intersection Observer**: Per animazioni on-scroll

## 📦 Installazione e Avvio

```bash
# Installa le dipendenze (se non già fatto)
npm install

# Avvia il server di sviluppo
npm run dev
```

Il sito sarà disponibile su `http://localhost:5173`

## 🎨 Struttura del Progetto

```
bite-me/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra di navigazione responsive
│   │   ├── Hero.jsx             # Hero section con hamburger 3D
│   │   ├── Hamburger3D.jsx      # Modello 3D dell'hamburger
│   │   ├── Menu.jsx             # Sezione menu prodotti
│   │   ├── About.jsx            # Chi Siamo
│   │   ├── HowWeWork.jsx        # Come Lavoriamo
│   │   └── Footer.jsx           # Footer con contatti
│   ├── App.jsx                  # Componente principale
│   ├── App.css                  # Stili globali
│   └── index.css                # Tailwind imports
├── tailwind.config.js           # Configurazione Tailwind
└── postcss.config.js            # Configurazione PostCSS
```

## 🎯 Funzionalità Principali

### Hamburger 3D
- Modello 3D realistico con tutti gli ingredienti:
  - Pane superiore con semi di sesamo
  - Lattuga fresca con effetto irregolare
  - Pomodoro con semi visibili
  - Formaggio che cola sui lati
  - Carne con grill marks realistici
  - Cipolla, bacon, cetrioli sottaceto
  - Pane inferiore arrotondato
- Rotazione automatica continua
- Luci dinamiche multiple
- Controlli orbitali interattivi

### Sezioni del Sito
1. **Hero**: Hamburger 3D rotante con slogan potenti e CTA
2. **Menu**: 8 burger speciali + contorni + bevande con prezzi
3. **Chi Siamo**: Storia aziendale, valori, team e statistiche
4. **Come Lavoriamo**: Processo produttivo in 6 step
5. **Footer**: Informazioni di contatto e social media

## 🎨 Palette Colori

- **Arancione**: `#F97316` - Colore principale brand
- **Rosso**: `#E74C3C` - Accenti e pomodoro
- **Giallo**: `#FBBF24` - Formaggio e highlights
- **Verde**: `#4CAF50` - Lattuga e opzioni vegetariane
- **Marrone**: `#6B4423` - Carne e pane

## 📱 Responsive Design

- Approccio Mobile First
- Breakpoints ottimizzati per tutti i dispositivi
- Menu hamburger animato su mobile
- Grid responsive per tutte le sezioni
- Perfetta visualizzazione del modello 3D su tutti i device

## 🛠️ Comandi Disponibili

```bash
# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build

# Preview della build di produzione
npm run preview
```

## 🌐 Deploy

Il sito può essere facilmente deployato su:
- **Vercel** (consigliato)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Deploy su Vercel
```bash
npm install -g vercel
vercel
```

## 📄 Licenza

© 2024 Bite Me Hamburgeria. Tutti i diritti riservati.

---

**Bite Me** - Il sapore che ti morde! 🍔🔥
