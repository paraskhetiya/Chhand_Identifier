# છંદ ઓળખણી — Chhand Identifier

A web application that identifies classical Gujarati poetic metres (**Chhands / છંદ**) from Gujarati stanzas. Paste any Gujarati verse and get an instant, detailed analysis of its metrical pattern, syllable weights, and matching Chhand name.

---

## ✨ Features

- **Automatic Chhand Identification** — Matches input stanzas against a database of classical Aksharmel (અક્ષરમેળ) and Matramel (માત્રામેળ) Chhands
- **Syllable Analysis** — Breaks each line into syllables and classifies them as Laghu (L / લઘુ) or Guru (G / ગુરુ)
- **Gana Recognition** — Extracts the Gana (ગણ) pattern (ય, મ, ત, ર, જ, ભ, ન, સ, etc.)
- **Matra Count** — Calculates the total Matra (માત્રા) count per line
- **Confidence Scoring** — Each match comes with a confidence percentage
- **Chhand Library** — Browse the full built-in database of supported Chhands
- **Dark / Light Theme** — Toggle between themes; preference is saved
- **Gujarati Unicode Support** — Full support for Gujarati script, conjuncts, Anusvār, Visarga, Halant, and more

---

## 🎯 Supported Chhands

### Aksharmel (અક્ષરમેળ)
Fixed syllable count per Charan:

| Chhand | Gujarati | Akshar per Charan | Gana Pattern |
|---|---|---|---|
| Shikharini | શિખરિણી | 17 | ય મ ન સ ભ લ ગા |
| Mandakranta | મંદાક્રાન્તા | 17 | મ ભ ન ત ત ગા ગા |
| Prithvi | પૃથ્વી | 17 | જ સ જ સ ય લ ગા |
| Harini | હરિણી | 17 | ન સ મ ર સ લ ગા |
| Shardulavikridit | શાર્દૂલવિક્રીડિત | 19 | મ સ જ સ ત ત ગા |
| Sragdhara | સ્ત્રગ્ધરા | 21 | મ ર ભ ન ય ય ય |
| Vasantatilaka | વસંતતિલકા | 14 | ત ભ જ જ ગા ગા |
| Malini | માલિની | 15 | ન ન મ ય ય |
| Anushtup | અનુષ્ટુપ | 8 | Variable (5th Laghu, 6th Guru) |
| Indravajra | ઇન્દ્રવજ્રા | 11 | ત ત જ ગા ગા |
| Upendravajra | ઉપેન્દ્રવજ્રા | 11 | જ ત જ ગા ગા |
| Upajati | ઉપજાતિ | 11 | Mixed Indravajra + Upendravajra |
| Shalini | શાલિની | 11 | મ ત ગા ગા |
| Bhujangi | ભુજંગી | 12 | ય ય ય ય |
| Totak | તોટક | 12 | સ સ સ સ |
| Drutvilambit | દ્રુતવિલંબિત | 12 | ન ભ ભ ર |
| Vanshastha | વંશસ્થ | 12 | જ ત જ ર |
| Manhar | મનહર | 31 | 8+8+8+7 Charan |

### Matramel (માત્રામેળ)
Fixed Matra count per Charan:

| Chhand | Gujarati | Description |
|---|---|---|
| Dohro | દોહરો | 13+11 Matras, 2-line couplet |
| Chaupai | ચૌપાઈ | 16 Matras per Charan |
| Sortha | સોરઠો | 11+13 Matras (inverted Dohro) |
| Dodhak | દોઢક | 11 Matras per Charan |
| And more… | | |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
git clone https://github.com/paraskhetiya/Chhand_Identifier.git
cd Chhand_Identifier
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output is placed in the `dist/` folder and can be served by any static web host.

### Preview Production Build

```bash
npm run preview
```

---

## 🗂️ Project Structure

```
chhand-identifier/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── Header.jsx / .css       # App header with theme toggle
│   │   ├── InputPanel.jsx / .css   # Stanza input area
│   │   ├── ResultPanel.jsx / .css  # Analysis results display
│   │   ├── ChhandCard.jsx / .css   # Individual match card
│   │   ├── ChhandLibrary.jsx / .css # Browseable Chhand database
│   │   ├── SyllableGrid.jsx / .css  # Visual syllable weight grid
│   │   └── Footer.jsx / .css
│   ├── engine/
│   │   ├── gujaratiParser.js    # Gujarati Unicode → syllable tokenizer
│   │   ├── laghuguru.js         # Laghu/Guru (L/G) classifier
│   │   ├── ganaMapper.js        # L/G pattern → Gana formula mapper
│   │   ├── chhandDb.js          # Database of all supported Chhands
│   │   └── identifier.js        # Main identification engine
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── tsconfig.json
```

---

## 🔧 How It Works

1. **Parsing** (`gujaratiParser.js`) — The input text is tokenized into individual Gujarati syllable units, correctly handling conjunct consonants (જોડાક્ષર), Halant (્), Anusvār (ં), Visarga (ઃ), and Chandrabindu (ઁ).

2. **L/G Classification** (`laghuguru.js`) — Each syllable is classified as either:
   - **Laghu (L / લઘુ)** — short syllable (weight = 1 Matra)
   - **Guru (G / ગુરુ)** — long syllable (weight = 2 Matras)

3. **Gana Extraction** (`ganaMapper.js`) — The L/G pattern is segmented into groups of three to identify the classical Sanskrit/Gujarati Ganas (ય, મ, ત, ર, જ, ભ, ન, સ, લ, ગા).

4. **Matching** (`identifier.js`) — The extracted Akshar count, Matra count, and Gana pattern are compared against the Chhand database using a similarity scoring algorithm. Results are ranked by confidence.

---

## 🧩 Tech Stack

| Tool | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [TypeScript](https://www.typescriptlang.org/) | Type safety (config only) |
| Vanilla CSS | Styling with CSS variables & glassmorphism |

No external CSS frameworks or component libraries — fully custom UI.

---

## 🤝 Contributing

Contributions are welcome! Areas where help is especially appreciated:

- **Adding more Chhands** to `src/engine/chhandDb.js`
- **Improving the L/G classifier** for edge cases (conjuncts, rare vowel signs)
- **Adding Ardha-sama-vrutta** (half-metre) support
- **Unit tests** for the parsing and identification engine

Please open an issue before submitting a large PR.

---

## 🙏 Acknowledgements

- Unicode Standard for Gujarati script (Unicode Block U+0A80–U+0AFF)
- Inspired by the rich tradition of Gujarati poetry — from Narsinh Mehta to Meera to Dayaram
