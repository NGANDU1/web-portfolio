# Ng'andu Katongo — Portfolio

A responsive personal portfolio built with plain HTML, CSS and JavaScript. Its Warm Modern Professional identity uses navy, ivory, warm beige, sky blue and restrained olive accents inspired by the profile photograph. It needs no build step or paid services and can be hosted free with GitHub Pages.

## Preview locally

1. Keep `index.html`, `styles.css`, `script.js` and the `assets/` folder together.
2. Open `index.html` directly in a modern browser, or serve the folder locally:

   ```bash
   cd gandu-portfolio
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

## Files

- `index.html` — semantic page structure, accurate personal information and SEO metadata.
- `styles.css` — complete design system, responsive layout and motion preferences.
- `script.js` — navigation, reveal effects, skills tabs, validation and placeholder notices.
- `assets/WhatsApp Image 2026-12-16 at 1.28.05 PM.jpeg` — your current profile photograph.
- `assets/Katongo Ng'andu - Curriculum Vitae.pdf` — your downloadable CV.
- `assets/profile-placeholder.svg` — spare fallback placeholder.
- `assets/project-smart-waste.svg` — visual concept placeholder for the academic project.
- `assets/Screenshot 2026-12-16 173909.png` — Maid Center Website screenshot.
- `assets/project-slot-web.svg`, `assets/project-slot-app.svg` — spare project illustrations.

## Before publishing

- Your current profile photo and CV are already linked from `index.html`.
- For cleaner URLs, you may rename the photo and CV to simple names such as `profile.jpg` and `ngandu-katongo-cv.pdf`, then update their paths in `index.html`.
- Add real GitHub and LinkedIn profile URLs in `script.js`, then replace the disabled placeholder buttons with anchors. Do not publish placeholder profiles.
- Add real project screenshots and repository links when the work is ready to share.
- The contact form validates locally and opens a pre-filled email draft in the visitor's email app. It does not send messages automatically and needs no backend.

## GitHub Pages

1. Create a public GitHub repository, for example `YOUR-USERNAME.github.io`.
2. Upload the contents of this folder, including the `assets/` directory, to the repository root.
3. In repository **Settings → Pages**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.
5. Visit `https://YOUR-USERNAME.github.io`.

GitHub's Pages documentation: https://docs.github.com/en/pages

The site uses relative local paths, inline SVG icons, locally stored SVG placeholders and Google Fonts with a system-font fallback. No build tools, databases or paid integrations are required.
