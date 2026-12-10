# Gobikatheesh's portfolio

A Rexton-inspired personal portfolio built with React, React Router and Framer Motion. Content follows the supplied CV and includes seven case studies.

## Local development

```powershell
npm install
npm start
```

The standard port is 3000. For another port in PowerShell, set `$env:PORT='3001'` before starting.

```powershell
npm test -- --watchAll=false --runInBand
npm run build
```

## Content and media

Edit `src/data/portfolio.js` for biography, roles, projects, skills and professional development. Edit `src/data/media.js` for screenshots and portraits. Missing or failed project media display abstract artwork. Fonts are self-hosted under `src/assets/rexton/fonts/`, with OFL licenses.

The resume is served at `/GobikatheeshCV_FullStack.pdf`. Keep `profile.canonicalBase`, `public/index.html`, `public/sitemap.xml` and `public/robots.txt` aligned if the production domain changes.

## Contact and hosting

Local development defaults to preparing a mailto draft; the visitor sends it from their email application. Netlify builds use `REACT_APP_CONTACT_MODE=netlify` from `netlify.toml`. Netlify detects the hidden contact form in `public/index.html`; the React form posts its URL-encoded fields with the matching form name. The production output includes an SPA fallback in `_redirects`.

No deployment is part of this implementation. Verify Netlify form detection, an authorized test submission, deep-link refreshes and the PDF after publishing.

Implementation decisions, asset provenance and verification notes are under `docs/superpowers/`.
