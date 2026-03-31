# Chromatic — OKLCH Color System Designer

A perceptually uniform color system generator built on the OKLCH color space. Pick a base color, and Chromatic generates an 11-step scale (50–950) where lightness differences look the same to human eyes — unlike HSL/HSB tools that lie to you.

## Features

- **OKLCH Color Picker** — Manipulate Lightness, Chroma, and Hue directly in perceptual space
- **11-Step Scale Generation** — Automatic sRGB gamut clamping so every color is displayable
- **WCAG Contrast Matrix** — See which pairs pass AAA/AA/AA-Large at a glance
- **Live Preview** — Light and dark theme cards update in real-time
- **Multi-Palette** — Manage multiple color families side-by-side
- **3 Export Formats** — CSS Variables, Tailwind Config, OKLCH CSS
- **Save/Load** — Persist palettes to MongoDB

## Tech Stack

- React 19 + Vite 8 + Tailwind CSS v4
- Hand-written OKLCH ↔ sRGB conversion (no dependencies)
- Express + Mongoose (MongoDB)
- Framer Motion animations
- Zustand state management

## Why OKLCH?

HSL and HSB are mathematically convenient but perceptually broken. A change of 10% in HSL lightness at hue 60° looks completely different from the same change at hue 240°. OKLCH fixes this — equal numeric differences produce equal visual differences.

## Run Locally

```bash
npm install
node server/index.js &   # needs MongoDB on localhost:27017
npm run dev
```

## TODO

- [ ] Import from existing CSS/Tailwind config
- [ ] Color blindness simulation preview
- [ ] Share palettes via URL
- [ ] Dark/light mode toggle for the app itself
- [ ] P3/Display-P3 gamut support
