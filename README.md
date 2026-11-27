# CIN & LLPIN Checker

Instantly validate and decode Indian Corporate Identity Numbers (CIN) and LLP Identification Numbers (LLPIN).

## Features

- Paste any number of CINs/LLPINs (one per line)
- Instant client-side validation — no server, no API calls
- Decoded fields: listing status, state, year of incorporation, company type, industry
- Specific error messages for invalid entries — every segment is checked
- Copy results to clipboard
- Responsive design for mobile and desktop
- Handles edge cases: lowercase, extra whitespace, blank lines, mixed valid/invalid

## Tech Stack

- **React 19** (Vite)
- **Tailwind CSS 3**
- Pure frontend — all logic runs in the browser

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

The `dist/` output is ready to deploy on Vercel, Netlify, or GitHub Pages.

## CIN Format

A CIN is a 21-character alphanumeric code:

| Position | Segment             | Example   |
|----------|---------------------|-----------|
| 1        | Listing Status      | `L`       |
| 2–6      | Industry Code (NIC) | `17110`   |
| 7–8      | State Code          | `MH`      |
| 9–12     | Year of Inc.        | `1973`    |
| 13–15    | Company Type        | `PLC`     |
| 16–21    | Registration Number  | `019786`  |

## LLPIN Format

An LLPIN follows the format `AAA-1234` (3 uppercase letters, hyphen, 4 digits).
