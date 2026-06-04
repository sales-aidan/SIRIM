# SIRIM — Live Mockup

Static HTML/CSS/JS site built from the Figma homepage design with a 5-page
About section connected by a left sidebar, plus a full-featured accessibility
toolbar. Ready for GitHub Pages.

## Pages
- `index.html` — Homepage (taller hero, hover dropdowns, animated stats)
- `about.html` — About SIRIM (intro + links to sub-pages)
- `vision-mission.html` — Vision & Mission
- `team.html` — Board of Directors & Management Committee
- `history.html` — Timeline of milestones from 1964 to today
- `values.html` — Six core values

## Accessibility toolbar
Click the gold accessibility icon (top-right of utility bar, next to EN/BM) to
open a modal with:

**10 toggles** (in a 2-column grid):
- Invert colors / Monochrome (mutually exclusive)
- Dark contrast / Light contrast (mutually exclusive)
- Low saturation / High saturation (mutually exclusive)
- Highlight links / Highlight headings
- Screen reader (click any text to hear it read aloud)
- Read mode (strips decorative images, simplifies layout)

**4 sliders** (- / + steppers and live percentage):
- Content scaling (75–150%)
- Font size (75–150%)
- Line height (75–200%)
- Letter spacing (75–200%)

All settings persist across pages and visits via `localStorage`.
A reset button (undo icon, top of the modal) clears everything in one click.

## Navigation
- Main nav's About menu is a dropdown of all 5 sub-pages.
- Inner About pages have a sticky left sidebar with all 5 sub-pages.
- On mobile, the sidebar becomes a horizontal scrollable pill bar.

## Assets
- `assets/img/hero-engineers.jpg` — your hero photo
- `assets/img/sirim-logo.png` — your SIRIM logo
- Icons throughout: Tabler-style inline SVG. No emoji.

## Deploying to GitHub Pages
**Fresh repo:** github.com -> New repo (don't add a README) -> upload everything ->
Settings -> Pages -> Deploy from a branch -> main -> /(root) -> Save.
Live at `https://<your-username>.github.io/<repo>/` after ~1 min.

**Updating an existing repo:** repo page -> Add file -> Upload files -> drag in
all 6 HTML files + the `assets` folder + this README -> commit. Same-named
files overwrite. Hard-refresh (Cmd/Ctrl+Shift+R) to clear cache.

No frameworks, no dependencies.
