# Palestinian Historical Timeline

An interactive Gatsby website displaying Palestinian historical narrative from Herodotus's first mention to present day, with timeline navigation and period-specific audio.

## Features

- **Interactive Timeline Navigation**: Navigate through historical periods using arrow buttons or keyboard
- **Arabic RTL Support**: Full right-to-left text support with Arabic typography
- **Responsive Design**: Mobile-friendly interface with glassmorphism effects
- **Audio Integration**: Period-specific sounds for each historical era
- **Expandable Timeline Scale**: Zoom in/out of time periods (yearly, monthly, quarterly, biannual)
- **Keyboard Navigation**: Use arrow keys to navigate periods and change scales

## Navigation Controls

### Mouse/Touch
- Click ↑ button to go to previous period
- Click ↓ button to go to next period
- Click scale buttons to expand/contract timeline view
- Click 🔊 button to play period audio

### Keyboard
- **↑/↓ Arrow Keys**: Navigate between time periods
- **←/→ Arrow Keys**: Expand/contract timeline scale

## Historical Periods Included

1. **ذكر هيرودوتس للفلسطينيين** (Herodotus's Mention): 450 BCE
2. **العصر الروماني والبيزنطي** (Roman & Byzantine Era): 63 BCE - 636 CE
3. **الفتح الإسلامي** (Islamic Conquest): 636-661 CE
4. **العصر الأموي والعباسي** (Umayyad & Abbasid Era): 661-1099 CE
5. **الحروب الصليبية** (Crusades): 1099-1291 CE
6. **العصر العثماني** (Ottoman Era): 1516-1917 CE
7. **الانتداب البريطاني** (British Mandate): 1917-1948 CE
8. **النكبة وتأسيس إسرائيل** (Nakba & Israel): 1948-1967 CE
9. **المقاومة والانتفاضات** (Resistance & Intifadas): 1967-2025 CE

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run develop
```

4. Open http://localhost:8000 in your browser

## Build for Production

```bash
npm run build
npm run serve
```

## Adding Audio Files

1. Place audio files in `static/sounds/` directory
2. Name them according to the pattern in `static/sounds/README.md`
3. Update `src/pages/index.js` to load actual audio files instead of generated tones

## Project Structure

```
src/
├── components/
│   ├── TimelineCard.js      # Main card component
│   └── AudioManager.js      # Audio management utilities
├── data/
│   └── timeline.js          # Historical periods data
├── pages/
│   └── index.js            # Main page with timeline logic
└── styles/
    └── timeline.css        # Styling with Arabic typography
```

## Customization

### Adding New Periods
Edit `src/data/timeline.js` to add new historical periods:

```javascript
{
  id: 10,
  title: "فترة جديدة",
  description: "وصف الفترة التاريخية الفلسطينية",
  date: "2025 - 2030 م",
  year: 2025,
  scale: "yearly",
  sound: "/sounds/new-period.mp3"
}
```

### Styling
Modify `src/styles/timeline.css` for visual customization. The project uses:
- Noto Sans Arabic font for proper Arabic text rendering
- CSS Grid and Flexbox for responsive layouts
- CSS custom properties for easy theme modification
- Glassmorphism effects with backdrop-filter

### Audio System
The current implementation uses Web Audio API to generate period-specific tones. To use actual audio files:

1. Add MP3 files to `static/sounds/`
2. Update the `handlePlaySound` function in `src/pages/index.js`
3. Replace Web Audio API generation with standard HTML Audio API

## Dependencies

- **Gatsby**: Static site generator
- **React**: UI framework
- **React Helmet**: HTML head management
- **Noto Sans Arabic**: Arabic font family

## Browser Support

- Modern browsers with Web Audio API support
- Mobile browsers (iOS Safari, Chrome Mobile)
- RTL text rendering support

## License

ISC License