# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static portfolio/resume website for Alex Hakimzadeh. No build tools, no dependencies, no compilation step — just open HTML files in a browser.

## Architecture

Two pages sharing one stylesheet and one script:

- `index.html` — Landing page with name and link to the resume
- `Resume.html` — Full resume (experience, education, skills, PDF download)
- `styles.css` — All styles for both pages; contains legacy unused component classes from prior iterations
- `script.js` — Two behaviors: dynamic footer year, mobile nav toggle with `aria-expanded`
- `resume.pdf` — Downloadable PDF version

### Design system
- Dark background (`#070707`), gold accents (`#d4af37`), Manrope font (Google Fonts CDN)
- Responsive breakpoints at 720px and 980px
- Glass-morphism cards, radial gradient backgrounds, CSS custom properties throughout

## Development

No install or build step. Open files directly in a browser or use any static file server:

```bash
python3 -m http.server 8080
```

Changes to `styles.css` or `script.js` take effect on page reload.
