# Liam Kilcoyne — Academic portfolio

A static academic portfolio converted from four Quarto documents to HTML, CSS, and vanilla JavaScript. No Quarto, Node.js, backend, or build step is required for GitHub Pages.

## Publish on GitHub Pages

1. Create a GitHub repository. For a personal homepage, use the name `liamkilcoyne.github.io`; for a project site, any repository name is fine.
2. Extract the ZIP and upload its contents to the root of the repository (not an extra containing directory). Keep the folder structure and include `.nojekyll`.
3. Commit the files. In the repository's **Settings → Pages**, choose **Deploy from a branch**, set the branch to `main` and folder to `/ (root)`, then save.
4. Once deployed, open the website address shown in the Pages settings.

## Included assets

- `profile.jpg` — profile photo
- `sentencing-beliefs.webp` — screenshot of the Shiny application
- `files/cv.pdf` — curriculum vitae
- `files/poster-1.pdf` — Health Justice Conference poster
- `files/poster-2.pdf` — FRI sentencing poster
- `files/poster-3.pdf` — FRI infectious disease poster

All referenced local assets are included. Review the CV, files, and any respondent-level data before publishing, as GitHub Pages makes website assets publicly accessible.

## Preview and edit

Edit the HTML files to update the wording, and `styles.css` to change the appearance. The app and report are links to the originally supplied external Posit Connect Cloud deployments; their underlying source code is not included.

For a local preview, run `python -m http.server 8000` from the extracted folder (or `py -m http.server 8000` on Windows), then open `http://localhost:8000`. You can also open `index.html` directly, but PDF previews require an HTTP server.

## Repository structure

- `index.html` — Home
- `research.html` — Research and CV
- `posters-reports.html` — Posters and reports
- `apps.html` — Research apps
- `styles.css` — Responsive site styling
- `assets.js` — Missing-asset fallbacks and PDF embedding
- `files/` — PDF assets
