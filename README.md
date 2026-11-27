# CIN & LLPIN Checker

A fast, client-side web tool for Chartered Accountants, company secretaries, lawyers, and business owners to validate and decode Indian **Corporate Identity Numbers (CIN)** and **LLP Identification Numbers (LLPIN)** in bulk.

## Features

- **Bulk Validation:** Paste one or hundreds of CINs and LLPINs (one per line or tab-separated from Excel) and check them instantaneously.
- **Complete CIN Decoding:** Extracts and translates listing status, state/UT name, year of incorporation, company legal type, NIC-2008 industry division, and RoC registration number.
- **LLPIN Support:** Validates `AAA-1234` format (and auto-normalises missing hyphens like `AAB1234`).
- **Detailed Segment-Level Errors:** Checks all CIN segments without short-circuiting so you see every invalid segment at once (e.g. invalid state code, future year, unrecognised company type).
- **Resilient Input Handling:** Gracefully handles lowercase text, leading/trailing/internal spaces, blank lines, and mixed valid/invalid/unknown entries.
- **Copy Results:** One-click formatted report copy to clipboard.
- **100% Client-Side & Private:** Runs completely in the browser with zero network or API calls.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS 3**
- Pure browser-side parsing and lookup tables (no backend required)

## Project Structure

```
cin-checker/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── EmptyState.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── InputSection.jsx
│   │   ├── ResultCard.jsx
│   │   ├── ResultsSection.jsx
│   │   └── SummaryBar.jsx
│   ├── data/
│   │   ├── companyTypes.js      # 12 MCA company type codes
│   │   ├── industryCodes.js     # 88 NIC-2008 2-digit divisions
│   │   └── stateCodes.js        # All 36 states/UTs + legacy RoC codes
│   ├── utils/
│   │   ├── helpers.js           # Normalisation & line splitting
│   │   ├── parseCIN.js          # 21-char CIN segment validator & decoder
│   │   ├── parseInput.js        # Auto-classifier for mixed input
│   │   └── parseLLPIN.js        # LLPIN validator
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── CIN_LLPIN_Reference.md       # Detailed format documentation
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Deployment

This is a static Vite SPA (`dist/`) with relative asset paths (`base: './'`), ready to deploy anywhere:

- **Vercel:** Import the GitHub repository → Framework preset **Vite** → Build command `npm run build` → Output directory `dist`.
- **Netlify:** Connect repository (or drag-and-drop `dist/`) → Build command `npm run build` → Publish directory `dist`.
- **GitHub Pages:** Publish the `dist/` folder via GitHub Actions or `gh-pages`.

## Documentation

See [CIN_LLPIN_Reference.md](./CIN_LLPIN_Reference.md) for the full breakdown of CIN segments, state/UT codes, company type codes, NIC-2008 divisions, and LLPIN rules.
