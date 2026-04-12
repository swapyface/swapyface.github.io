# AI Engineer Portfolio

A professional, recruiter-optimized personal portfolio website for **Senior AI Engineer / Principal AI Engineer / AI Architect** roles.

**Live site:** `https://yourusername.github.io` *(replace with your actual URL after deployment)*

---

## Tech Stack

- Pure **HTML5**, **CSS3** (CSS custom properties, Grid, Flexbox), **Vanilla JavaScript**
- Zero runtime dependencies — no frameworks, no bundler required
- Hosted on **GitHub Pages** via GitHub Actions

---

## Features

- Responsive single-page layout with smooth scrolling
- Light / dark mode toggle with OS-preference detection and localStorage persistence
- Sticky navigation with scroll effects and active-section highlighting
- Scroll-reveal animations (IntersectionObserver — no library)
- Sections: Hero · About · Skills · Projects (6 cards) · Experience (timeline) · Resume · Contact · Footer
- SEO basics: page title, meta description, Open Graph tags
- SVG favicon
- Accessibility: skip link, ARIA labels, keyboard navigation, focus styles, reduced-motion support

---

## Project Structure

```
portfolio_webiste/
├── index.html                  ← Main single-page HTML
├── css/
│   └── style.css               ← All styles (light + dark theme)
├── js/
│   └── main.js                 ← Theme, nav, reveal, scroll-spy
├── assets/
│   ├── favicon.svg             ← SVG favicon
│   └── resume.pdf              ← ⚠️  ADD YOUR RESUME HERE
├── .github/
│   └── workflows/
│       └── deploy.yml          ← GitHub Actions auto-deploy
├── .nojekyll                   ← Disables Jekyll processing
└── README.md
```

---

## Quick Start (local)

No build step needed — just open the file directly:

```bash
# Option 1: open directly in your browser
open index.html

# Option 2: serve with Python (avoids any CORS quirks)
python3 -m http.server 8080
# then visit http://localhost:8080

# Option 3: use the VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## Deployment to GitHub Pages

### One-time setup (first deploy)

```bash
# 1. Navigate to your project folder
cd /path/to/portfolio_webiste

# 2. Initialize Git
git init

# 3. Stage all files
git add .

# 4. Initial commit
git commit -m "Initial commit: portfolio website"

# 5. Rename branch to main (if needed)
git branch -M main

# 6. Connect to your GitHub repo
#    Replace <yourusername> and <repo-name> with your actual values
git remote add origin https://github.com/<yourusername>/<repo-name>.git

# 7. Push to GitHub
git push -u origin main
```

### Enable GitHub Pages in the repo settings

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Build and deployment**, set **Source** to **"GitHub Actions"**
4. Click **Save**

The included `deploy.yml` workflow will automatically deploy your site on every push to `main`.
Your site will be live at: `https://<yourusername>.github.io/<repo-name>/`

> **Tip:** If the repo name is `<yourusername>.github.io` (your user site), the URL will simply be `https://<yourusername>.github.io`

### Subsequent updates

```bash
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Actions will automatically rebuild and deploy.

---

## Adding Your Resume

1. Export your resume as a PDF
2. Save it as `assets/resume.pdf`
3. Commit and push:
   ```bash
   git add assets/resume.pdf
   git commit -m "Add resume PDF"
   git push
   ```

---

## Customizing Your Content

All placeholder content is in `index.html`. Search for the following strings to find what to replace:

| Placeholder | Replace with |
|---|---|
| `Your Name` | Your full name |
| `yourusername` | Your GitHub username |
| `yourprofile` | Your LinkedIn profile path |
| `your.email@example.com` | Your real email address |
| `[Your Location]` | Your city / remote |
| Hero summary paragraph | Your personal summary |
| Project titles + descriptions | Your real projects |
| Timeline entries | Your actual work history |
| `$XM+` in About stats | Your real impact metric |
| `5+`, `15+`, `3` stats | Your real numbers |
| `B.Sc. / M.Sc. Computer Science` | Your actual degree(s) |

### Updating the Open Graph / SEO meta tags

In the `<head>` of `index.html`, update:
- `og:url` → your live site URL
- `og:image` → path to a preview image (1200×630px recommended)
- `twitter:image` → same image

### Changing accent color

In `css/style.css`, update the `--color-accent` and `--color-accent-hover` variables in `:root`:

```css
--color-accent:       #6366f1;    /* indigo — change to your preferred color */
--color-accent-hover: #4f46e5;
```

---

## License

MIT — feel free to use this as a personal portfolio template.
