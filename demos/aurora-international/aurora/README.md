# Aurora International School: Website Demo

A complete, multi-page demonstration website for a fictional premium school in Guwahati, Assam.
Website concept by ZYVEXStudio.

**All school names, people, addresses, contact details, events, statistics and testimonials are fictional sample content.**

## What is included

| Page | File |
|---|---|
| Home | `index.html` |
| About Us | `about.html` |
| Academics | `academics.html` |
| Admissions (with enquiry form) | `admissions.html` |
| Facilities | `facilities.html` |
| Student Life | `student-life.html` |
| Gallery (filter and lightbox) | `gallery.html` |
| News & Events | `news-events.html` |
| Contact Us (with form) | `contact.html` |

Shared files:

- `assets/css/style.css`: the full design system (colours, type, layout, responsive rules, motion)
- `assets/js/main.js`: mobile menu, form validation, gallery filter, lightbox, photo fallback
- `assets/images/`: place photographs here (see below)

No frameworks, no build step, no backend. Forms validate in the browser and send nothing.

## How to run it locally

Option 1: double-click `index.html` to open it in a browser.

Option 2 (recommended, mirrors a live server):

```bash
cd aurora-international-school
python3 -m http.server 8000
```

Then open http://localhost:8000

## Adding photographs

The site expects these image files in `assets/images/`:

- `hero-campus.jpg`, `principal.jpg`, `facilities.jpg`, `life-1.jpg`, `life-2.jpg`
- `about-building.jpg`, `facilities-wide.jpg`, `safety.jpg`, `admissions.jpg`
- `life-club.jpg`, `life-team.jpg`, `contact.jpg`, `news-1.jpg`, `news-2.jpg`, `news-3.jpg`
- `gal-01.jpg` through `gal-10.jpg`

Until a file exists, its slot shows a labelled frame instead of a broken image.

Recommended free-to-use sources: Unsplash (unsplash.com), Pexels (pexels.com), and Wikimedia Commons (check each licence). Suggested size: about 1600 px wide, compressed to under 300 KB each. Keep a note of the photographer and licence for each file. Do not use photos of identifiable real children without permission.

## Publishing on GitHub Pages

1. Create a new public repository on GitHub, for example `aurora-school-demo`.
2. Upload the contents of this folder to the repository root, so `index.html` sits at the top level.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then select **Save**.
5. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/aurora-school-demo/`.

All links are relative, so the site works from a repository subfolder without changes.

## Customising

- Colours and fonts: edit the `:root` variables at the top of `assets/css/style.css`.
- Text and content: edit the HTML files directly. Each page is self-contained.
- Footer credit: the line "Website concept by ZYVEXStudio" is in the footer of every page.

## Fonts

The site loads Fraunces and Source Sans 3 from Google Fonts. If the connection is unavailable, it falls back to Georgia and the system sans-serif font, so the layout still works.

## Checks made before delivery (static checks)

- Every internal link and navigation item points to an existing page.
- JavaScript passes a syntax check. Form validation, gallery filtering and the lightbox are written to work by mouse and keyboard, but please test them once in a real browser on your phone and laptop before publishing.
- Reduced-motion preference is respected in the CSS.
