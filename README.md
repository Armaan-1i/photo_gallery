# LUMINA — Capture the Extraordinary

An editorial, responsive photography gallery built with semantic HTML5, CSS3 (Grid & Flexbox), and modular Vanilla JavaScript (ES6+), created for **CodeAlpha Frontend Development Internship — Task 1**.

## Project Overview

**LUMINA** is designed around an understated darkroom aesthetic (`#0B0D10` obsidian primary canvas, `#15181D` secondary surface, `#F5F5F5` crisp light typography, `#9CA3AF` muted metadata, and `#D4AF37` warm editorial gold accents). Pairing **Playfair Display** for editorial headings with **Inter** for clean UI typography, the gallery eliminates visual clutter in favor of sharp photographic plates, generous negative space, a sticky discipline index, true staggered masonry proportions, and an accessible full-screen lightbox viewer.

---

## Features

- **Editorial Navigation & Hero Showcase**: Sticky glass-matte header with custom SVG aperture mark, active section scroll-spy, mobile drawer menu, and a full-bleed atmospheric Hero section with a direct **Explore Gallery** call to action.
- **24 Curated Gallery Plates (+1 Hero Plate)**: Distributed evenly across **6 photography disciplines** (`Nature`, `Architecture`, `Wildlife`, `Travel`, `Portraits`, and `Urban Photography`).
- **Dynamic Category Filtering**: Instant client-side filtering without page reloads, active discipline indicator (`—` prefix + gold accent), live plate counter, and smooth staggered reveal animations.
- **Responsive Masonry Grid**: Left-to-right reading & keyboard Tab order paired with CSS Grid `grid-auto-rows` height computation for staggered portrait/landscape aspect ratios and zero layout shift (`CLS = 0`).
- **Accessible Full-Screen Lightbox**:
  - Previous and Next plate navigation strictly scoped to the currently selected category.
  - Displays plate title, category, year, photographer attribution, license, and live counter (`01 / 04`).
  - Full keyboard support (`Escape` to close, `ArrowLeft` / `ArrowRight` to navigate, `Tab` focus trap, and focus restoration to the triggering card on close).
  - Touch swipe gestures (`touchstart` / `touchend`) for mobile and tablet devices.
  - Click outside the image/controls (on backdrop) to close.
- **Performance & Accessibility**:
  - Locally hosted JPEG photography with explicit `width` and `height` attributes.
  - Native lazy loading (`loading="lazy"`) for below-the-fold plates and eager priority for above-the-fold frames.
  - Graceful fallback UI if an image fails to load.
  - Respects `@media (prefers-reduced-motion: reduce)`.
- **Responsive Across All Breakpoints**: Verified across `320px`, `375px`, `425px`, `768px`, `1024px`, and `1440px+` viewports with zero horizontal overflow.

---

## Technology Stack

- **HTML5**: Semantic landmarks (`<header>`, `<main>`, `<section>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`) and ARIA dialog attributes.
- **CSS3**: Custom properties, CSS Grid masonry, Flexbox, `writing-mode` vertical plate stamps, responsive breakpoints, and `prefers-reduced-motion`.
- **Vanilla JavaScript (ES6+)**: Modular DOM rendering, dynamic filtering, `IntersectionObserver` scroll-spy, focus-trap lightbox controller, and touch-swipe handling.
- **SVG Icons**: Lightweight custom Lucide-inspired inline & file SVGs (`assets/icons/`).

Zero external UI frameworks or build tools required.

---

## Folder Structure

```text
Photography Gallery/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── icons/
    │   ├── chevron-left.svg
    │   ├── chevron-right.svg
    │   ├── close.svg
    │   ├── expand.svg
    │   └── favicon.svg
    └── images/
        ├── hero-abisko.jpg
        ├── nature-skye-falls.jpg
        ├── nature-vang-mist.jpg
        ├── nature-antelope-canyon.jpg
        ├── nature-chamarel.jpg
        ├── arch-alhambra-pavilion.jpg
        ├── arch-lumbracle.jpg
        ├── arch-kimono-forest.jpg
        ├── arch-santorini-alley.jpg
        ├── wildlife-barn-owl.jpg
        ├── wildlife-red-fox.jpg
        ├── wildlife-leopard.jpg
        ├── wildlife-reindeer.jpg
        ├── travel-erg-chebbi.jpg
        ├── travel-litli-hrutur.jpg
        ├── travel-machu-picchu.jpg
        ├── travel-dolomites.jpg
        ├── portrait-rhodes-monochrome.jpg
        ├── portrait-dundas-subway.jpg
        ├── portrait-fire-dance.jpg
        ├── portrait-pipe-smoking.jpg
        ├── urban-dotonbori.jpg
        ├── urban-copenhagen-lakes.jpg
        ├── urban-singapore-night.jpg
        └── urban-prague-dawn.jpg
```

---

## Local Setup Instructions

Because all asset paths are relative and there are no build dependencies, you can run the project using any static file server:

1. **Clone or download** this repository to your machine.
2. **Start a local static server** from the project root:
   - **VS Code Live Server**: Open `index.html` and click **Go Live**.
   - **Python**: `python -m http.server 8080`
   - **Node (`serve`)**: `npx serve .`
3. Open `http://localhost:8080` (or the port shown by your server) in a modern browser.

*(Opening `index.html` directly via `file://` also works, though a local HTTP server is recommended for consistent browser behavior.)*

---

## Deployment Instructions (GitHub Pages)

1. Push the project folder contents (`index.html`, `css/`, `js/`, `assets/`, `README.md`) to a GitHub repository.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your main branch (`main` / `master`) and `/ (root)` directory, then click **Save**.
5. After deployment finishes, visit `https://<your-username>.github.io/<repository-name>/`. All relative paths (`css/style.css`, `js/script.js`, `assets/images/...`) work seamlessly on GitHub Pages.

---

## Image Credits & Licensing

All photographs are sourced from **Wikimedia Commons** Featured & Quality Picture collections and hosted locally with full photographer attribution and open-license compliance:

| # | Plate Title | Category | Photographer | License |
| --- | --- | --- | --- | --- |
| 00 | Aurora in Abisko near Torneträsk *(Hero)* | Exhibition Hero | Pavel Shyshkouski | CC BY-SA 4.0 |
| 01 | Cliffs of Skye | Nature | Colin | CC BY-SA 4.0 |
| 02 | Luminous Pillars, Kyoto | Architecture | Basile Morin | CC BY-SA 4.0 |
| 03 | Silent Gaze | Wildlife | Michael Gäbler | CC BY 3.0 |
| 04 | Fires of Fagradalsfjall | Travel | Giles Laurent | CC BY-SA 4.0 |
| 05 | Transit in Monochrome | Portraits | Radomianin | CC BY-SA 4.0 |
| 06 | Esplanade After Dark | Urban Photography | Basile Morin | CC BY-SA 4.0 |
| 07 | Morning Vanishing Point | Nature | Basile Morin | CC BY-SA 4.0 |
| 08 | Pavilion of Reflections | Architecture | Jebulon | CC0 |
| 09 | Winter Solitude | Wildlife | Shiretoko-Shari Tourist Association | Attribution |
| 10 | Dunes of Erg Chebbi | Travel | Rosa Cabecinhas & Alcino Cunha | CC BY-SA 2.0 |
| 11 | Lines of Rhodes | Portraits | Martin Hricko | CC BY 3.0 |
| 12 | Neon Canal, Osaka | Urban Photography | Martin Falbisoner | CC BY-SA 4.0 |
| 13 | Sandstone Light | Nature | King of Hearts | CC BY-SA 4.0 |
| 14 | Ribs of Valencia | Architecture | Diliff | CC BY-SA 3.0 |
| 15 | Dusk at Etosha | Wildlife | Axel Tschentscher | CC BY-SA 4.0 |
| 16 | Above the Cloudline | Travel | Allard Schmidt | Public Domain |
| 17 | Embers in Motion | Portraits | Firman Hakim | CC BY-SA 4.0 |
| 18 | Midnight Reflection, Copenhagen | Urban Photography | Kristoffer Trolle | CC BY 2.0 |
| 19 | Veil of Chamarel | Nature | Martin Falbisoner | CC BY-SA 4.0 |
| 20 | Geometry of Emporio | Architecture | Norbert Nagel | CC BY-SA 3.0 |
| 21 | Northern Stampede | Wildlife | Giles Laurent | CC BY-SA 4.0 |
| 22 | Alpenglow on Pordoi | Travel | Bops92 | CC BY-SA 4.0 |
| 23 | Stillness & Smoke | Portraits | ThuyHaBich | CC0 |
| 24 | First Light Over Vltava | Urban Photography | Petar Milošević | CC BY-SA 4.0 |
