# Rahma Hassan Ali — Personal Portfolio Website

A clean, responsive personal portfolio built with semantic **HTML5**, **CSS3**, and **vanilla JavaScript**.

## Features

- **Responsive Layout**: Mobile-first grid & flexbox layout with a collapsible mobile navigation drawer.
- **Dark / Light Theme Toggle**: Persisted in `localStorage`.
- **Interactive Projects Showcase**: Filterable project categories (`All`, `Corporate & SaaS`, `Full-Stack & AI`) and a modal view for detailed project highlights.
- **Resume & Experience Timeline**: Includes a **Print / Save as PDF** button styled with `@media print` rules.
- **Smooth Scrolling & Animations**: Scroll progress indicator, active nav scroll-spy, `IntersectionObserver` reveal animations (respecting `prefers-reduced-motion`), and subtle hover transitions.
- **Contact Section**: One-click email/phone copy with toast notifications and a validated contact form.

## Files

- `index.html` — Semantic page structure and CV content
- `styles.css` — Theme variables, responsive layout, animations, hover effects, and print styles
- `script.js` — Theme switcher, scroll-spy, reveal observer, project filters, modal, copy buttons, and form handling

## Preview Locally

Open `index.html` directly in your browser, or run a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy (Bonus)

### Option 1: GitHub Pages

1. Initialize Git and push to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Build personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/Rahma11111/portfolio.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your site will be live at `https://rahma11111.github.io/portfolio/`.

### Option 2: Netlify

- **Drag & Drop**: Visit [app.netlify.com/drop](https://app.netlify.com/drop) and drag the project folder onto the page.
- **Git Deploy**: Connect your GitHub repository in Netlify with **Build command** empty and **Publish directory** set to `.`.
