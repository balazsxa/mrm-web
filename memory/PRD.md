# MOONRISE MILITARY - FiveM Server Landing Page

## Overview
Modern, responsive FiveM server landing page for "MOONRISE MILITARY" with neon-green glassmorphism design.

## Architecture
- **Frontend-only** React app with all content configurable from `/src/data/mock.js`
- No backend needed - Server Status section has TODO placeholders for CFX API integration
- Neon-tech dark theme with glassmorphism panels

## Sections
1. **Hero** - Military background, title, tagline, Connect + Discord CTAs
2. **Server Status** - Online/Offline, players count (MOCK data), progress bar
3. **Features** - 6 feature cards (glass panels, lucide-react icons)
4. **Community** - Description + Discord invite + bullet points
5. **Team** - Owner & Developer cards with role badges
6. **Roadmap** - Q3 2025 - Q2 2026 timeline cards
7. **Footer** - Brand, Quick Links, Socials, Copyright

## Config File
`/src/data/mock.js` contains all editable content: serverName, tagline, URLs, owners, developers, roadmap, features, theme settings.

## Design
- Background: #1a1c1b (dark)
- Accent: #d9fb06 (neon lime green)
- Glass panels: backdrop-blur + transparent borders
- Font: Inter (Google Fonts)
- Responsive: mobile hamburger menu, grid breakpoints
