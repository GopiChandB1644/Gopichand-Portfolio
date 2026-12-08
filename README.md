# Gopichand Bokkisam — Mobile App Developer Portfolio

A dynamic, modular HTML/CSS/JS portfolio showcasing **Gopichand Bokkisam's** experience, education, personal flagship apps (**KeepRemind**, **BizReview**), and multi-app mobility team projects (**Rutur** & **Movonride**).

## Folder Structure (Separated by Main Heading & Concern)

```text
gopichand-portfolio/
├── index.html                          # Semantic entry point connecting all sections
├── README.md                           # Architecture & usage guide
├── assets/
│   └── images/
│       ├── gopichand-hero.jpg          # Primary hero thumbnail portrait
│       └── gopichand-profile.jpg       # Secondary pose portrait (toggleable in Hero)
├── styles/
│   ├── 01-base/                        # Design tokens, resets & editorial typography
│   │   ├── variables.css
│   │   ├── reset.css
│   │   └── typography.css
│   ├── 02-layout/                      # Grid container, ambient canvas, navbar & footer
│   │   ├── grid.css
│   │   ├── navbar.css
│   │   └── footer.css
│   ├── 03-sections/                    # Dedicated styles per portfolio heading
│   │   ├── hero.css
│   │   ├── experience.css
│   │   ├── projects.css
│   │   ├── skills.css
│   │   ├── education.css
│   │   └── contact.css
│   └── 04-animations/                  # Custom cursor, scroll reveals & 3D flip layers
│       ├── cursor.css
│       ├── scroll-reveal.css
│       └── flip-cards.css
└── scripts/
    ├── 01-data/                        # Central dynamic content store
    │   └── portfolio-data.js
    ├── 02-effects/                     # Reusable interactive motion controllers
    │   ├── cursor.js
    │   ├── scroll-animations.js
    │   ├── tilt-and-flip.js
    │   └── magnetic.js
    ├── 03-sections/                    # Section renderers & interactive UI logic
    │   ├── hero-init.js
    │   ├── experience-renderer.js
    │   ├── projects-renderer.js
    │   ├── skills-renderer.js
    │   ├── education-renderer.js
    │   └── contact-form.js
    └── 04-core/                        # Theme persistence, scroll-spy & bootstrap
        ├── theme-and-nav.js
        └── main.js
```

## Key Features
- **Executive Mobile App Developer Opening**: Immediate role clarity, dynamic typing role bar, animated metrics, and a 3D-tilting portrait thumbnail card with pose switching.
- **Custom Dual-Layer Cursor**: Smooth spring-interpolated outer ring + inner dot with contextual action labels (`FLIP ↻`, `INSPECT`, `COPY`, `EXPLORE`).
- **Scroll-Driven Animations**: Top scroll progress bar, staggered blur-to-sharp reveals, count-up metrics, and a scroll-filled vertical timeline spine.
- **3D Project Flip Cards + Architecture Modal**: Hover or click/tap any of the 7 apps (Rutur Rider/Driver, Movonride User/Driver/Agent, KeepRemind, BizReview) to flip and inspect technical architecture.
- **Dark / Light Mode Toggle**: Persisted in `localStorage`.
