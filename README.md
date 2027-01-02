# MYM DENTIST Website (`mym-company.com`)

Official bilingual (Arabic / English) landing and download portal for **MYM DENTIST**, hosted on **GitHub Pages** and connected to `mym-company.com`.

## Features
- **Live GitHub Releases sync**: Automatically fetches the latest version, file sizes, release notes, SHA-256 checksums, and older releases from [`modstar203-rgb/mym-dentist-updates`](https://github.com/modstar203-rgb/mym-dentist-updates).
- **Rate-limit resilient**: Caches API responses in `localStorage` for 15 minutes and keeps permanent `releases/latest/download/...` fallback links.
- **Smart OS detection**: Highlights Android APK on Android devices and Windows Setup installer on Windows PCs.
- **Bilingual (AR / EN)** with automatic `RTL` / `LTR` switching.
- **Light & Dark themes** matching the app's official `medicalSky` palette.
- **Support via email only**: `support@mym-company.com`.

## Structure
- `index.html` — Page markup and SEO / Open Graph meta tags.
- `styles.css` — Light/dark design tokens and responsive layout.
- `app.js` — Translations, theme switch, platform detection, and GitHub Releases integration.
- `assets/` — Brand logos (`mym_logo_mark.png`, `mym_splash_logo.png`).
- `CNAME` — Custom domain (`mym-company.com`).
