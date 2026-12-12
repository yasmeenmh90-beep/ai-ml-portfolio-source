# Yasmeen Azmat Ali — AI/ML Portfolio

Source code for my personal portfolio: **[yasmeenazmat.com](https://yasmeenazmat.com)**

I'm an AI/ML engineer with a First-Class MSc in Artificial Intelligence (University of West London, ranked #1 in the programme). This site is where I show the projects, internships and certificates behind that, in one place.

## What's on the site

| Section | What it shows |
| --- | --- |
| **Home** | Short intro, CV download, and links to GitHub, LinkedIn and email |
| **Projects** | 12 featured projects (8 shown first, "Show all" for the rest), filterable by area. Includes AgentOps AI, TrustPay AI, NEXA, Clerkly, InvoiceGuard, Multi-Agent RAG, PromptGuard and CivicRelay, plus smaller projects |
| **Internship Tracks** | A timeline of my three internships: **FlyRank AI**, **Syntecxhub** and **CodeAlpha**. Click an internship to open its pass card (dates, stats, skills) and the projects built during it |
| **Education, Skills and Experience** | MSc and BSc, a grouped skills list, and an experience timeline |
| **Certifications** | One-row slider with filters. Each certificate opens the original PDF |
| **Contact** | A Netlify contact form and direct links |

## Features

- **Plum & Blush theme** with a **Light / Dark toggle**. The choice is saved in the browser and there's no flash on reload.
- **Interactive internship timeline:** keyboard accessible (arrow keys, Esc) and built on ARIA tabs.
- **Certificate slider** with arrows, progress bar and category filters.
- **Responsive** from mobile to desktop.
- **Performance and SEO:** WebP images, preloaded hero, Open Graph and Twitter cards, JSON-LD `Person` schema, sitemap and robots.txt.
- **Security headers** via Netlify `_headers` (X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).

## Tech

Plain **HTML, CSS and JavaScript**, with no framework and no build step.
Hosted on **Netlify**. The contact form uses **Netlify Forms**.

## Project structure

```
.
├── index.html          # all page content
├── style.css           # dark theme (default)
├── style-light.css     # light theme
├── script.js           # theme toggle, filters, sliders, scroll-spy, counters
├── _headers            # Netlify security headers
├── robots.txt, sitemap.xml, favicon.ico, favicon-192.png
└── assets/
    ├── projects/       # project screenshots
    ├── internships/    # internship project thumbnails
    ├── certificates/   # certificate PDFs
    ├── cert-previews/  # certificate preview images
    ├── og-image.jpg    # social share image
    └── Yasmeen_Azmat_Ali_CV.pdf
```

## Run locally

```bash
git clone https://github.com/yasmeenmh90-beep/ai-ml-portfolio-source.git
cd ai-ml-portfolio-source
python3 -m http.server 8090
```

Then open <http://localhost:8090>. Use a hard refresh (Cmd/Ctrl + Shift + R) after pulling changes.

The contact form and analytics only work on the live Netlify site, not on localhost.

## Deploy

On Netlify, connect this repository, leave the build command empty and set the publish directory to `/`. A drag-and-drop of the folder at app.netlify.com works too.

## Contact

- Website: [yasmeenazmat.com](https://yasmeenazmat.com)
- GitHub: [@yasmeenmh90-beep](https://github.com/yasmeenmh90-beep)

---

© 2026 Yasmeen Azmat Ali
