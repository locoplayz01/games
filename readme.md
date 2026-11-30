# Vault // Game Hub

A modern, offline-first game hub hosting 100 HTML5 games (50 3D, 25 2D, 25 Multiplayer 2D Duo). Built with vanilla JS, Three.js (for games), and WebRTC (for P2P multiplayer).

## Features
- **3 Themes:** Void (galaxy), Tokyo (neon pink), Retro (cyberpunk blue).
- **Glassmorphism UI:** Frosted glass panels, animated particle background.
- **Built-in Music Player:** Wired to Jamendo API for free, random creative commons music.
- **P2P Multiplayer:** Uses Trystero (WebRTC) for serverless multiplayer.
- **Security:** Games are sandboxed in iframes, strict CSP headers.

## Local Testing
Just open `index.html` in any modern browser. No build step required.

## Deployment (GitHub Pages)
1. Push this repo to GitHub.
2. Go to **Settings > Pages**.
3. Select `main` branch, root folder `/`.
4. Save. The site will be live at `https://locoplayz01.github.io/games/`.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JS
- **Fonts:** Playfair Display, Inter (Google Fonts)
- **Music API:** Jamendo API
- **Multiplayer:** Trystero (WebRTC)
- **Hosting:** GitHub Pages

## Roadmap
- [x] UI Shell + Themes
- [x] Particle Background
- [ ] Music API Integration
- [ ] Dev Tab Overlay
- [ ] Game Grid & Sandbox Loader
- [ ] P2P Multiplayer Lobby (Trystero)
- [ ] 3D / 2D Game Drops
