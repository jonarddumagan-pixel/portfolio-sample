# Rene A. Mabaso — Portfolio

Personal portfolio site built with plain HTML, CSS and JavaScript (no build step).

**Sections:** Home · About · Skills · Projects (playable calculator and rock-paper-scissors) · Mobile Apps · Certifications · Experience · Contact

## Structure

```
index.html     page structure (all sections)
css/style.css  styles, themes and animations
js/main.js     tabs, transitions, 3D cape, effects, calculator, rock-paper-scissors
assets/        profile photo
```

## Run locally

Open `index.html` in a browser. An internet connection is needed for Google Fonts and Three.js (loaded from cdnjs). Without it the page still works, just with fallback fonts and no 3D cape.

## Host on GitHub Pages

1. Push this folder to a GitHub repository (files at the repo root).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Your site appears at `https://<username>.github.io/<repo-name>/` after a minute or two.

## Easy edits

- Name, course, contact details: `index.html`
- Theme colors: the `:root` and `:root[data-theme=...]` blocks at the top of `css/style.css`
- Projects: the `<section id="projects">` block in `index.html` and the calculator / rock-paper-scissors code at the bottom of `js/main.js`
- Mobile apps, certificates, references: add cards inside their sections in `index.html`
