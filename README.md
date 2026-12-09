# Yunwei Li — Personal Academic Homepage

Pure static, zero-build-step bilingual (English / 中文) academic homepage ready for GitHub Pages (`https://<username>.github.io`).

## Features

- **Bilingual Toggle (`EN / 中文`)**: English default for international academia & industry recruiting, instant switch to Chinese persisted in `localStorage`.
- **Light & Dark Mode**: Warm editorial paper light mode + obsidian dark mode with crisp white figure plates for academic diagrams.
- **Large-Format Research Spotlight Carousel**:
  - 8 full-width visual slides (SPATSG + 2× video, SinD 2.0, NaFR-Diff + qualitative comparison, IEEE ITSC 2026, CovSOTIF + CARLA scenarios, H-SDP, AAP 2025, Survey paradigm SVG)
  - Prev/Next arrows, keyboard `←`/`→` navigation, touch swipe, 8-item quick jump pills, inline sub-view tabs, and full-screen Lightbox zoom
  - Filterable Full Publications & Manuscripts list right below with one-click `View in Carousel ↑` jump links and expandable BibTeX copy drawers
- **Standards, Engineering & Beyond Research**: Dedicated UNECE WP.29/GRVA (`GRVA-23-43/Add.1`) SOTIF Index gallery, Xiaomi AI Lab highlights, BITFSD (`bitfsd/fssim`) onboard telemetry video & racecar gallery, and Original Music showcase (33rd Tsinghua Campus Singer Competition Original Track Champion).

## Directory Structure

```text
yunwei-li.github.io/
├── index.html              # Complete bilingual page content
├── .nojekyll               # Disables Jekyll build overhead on GitHub Pages
├── README.md               # This guide
└── assets/
    ├── css/style.css       # Editorial academic design system (light/dark/responsive)
    ├── js/main.js          # Bilingual toggle, theme, filters, tabs, BibTeX, Lightbox
    ├── img/                # WebP optimized figures, SVG survey abstract, avatar & photos
    └── video/              # H.264 MP4 demos (spatsg-demo.mp4, bitfsd-telemetry.mp4)
```

## Local Preview

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy to GitHub Pages

1. On GitHub, create a **public** repository named **`<your-github-username>.github.io`** (e.g., `yunwei-li.github.io` if your GitHub username is `yunwei-li`).
2. Push this folder to `main`:

```powershell
cd D:\Users\10840\Desktop\codes\yunwei-li.github.io
git init -b main
git add .
git commit -m "Initial academic homepage"
https://github.com/liyunwei-3558/.github.io.git
git push -u origin main
```

3. Go to **Repository → Settings → Pages**, verify **Source** is set to **Deploy from a branch** (`main` / `/ (root)`), and wait ~1–2 minutes.
4. Your site will be live at `https://<your-github-username>.github.io`.

> **Tip:** Both demo videos (`spatsg-demo.mp4` 7.5 MB, `bitfsd-telemetry.mp4` 19.3 MB) are well under GitHub's 100 MB per-file limit and use `preload="none"` with WebP poster thumbnails so the page loads instantaneously.

## Easy Future Updates

- **Add a personal GitHub / CV link**: Edit `.hero-actions` in `index.html`.
- **Add a new paper or news item**: Duplicate one `<li class="news-item">` or `<article class="pub-card">` block in `index.html`, placing English text inside `<span class="lang-en">` and Chinese text inside `<span class="lang-zh">`.
- **Update BibTeX / paper URLs**: Update the corresponding `href` or `<pre>` block inside `index.html` once ITSC 2026, ECCV 2026 Workshop, or TR-C links are published.
