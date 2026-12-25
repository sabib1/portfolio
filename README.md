# Sabib Sarkar · Portfolio

Local duplicate of [repo-picker-pure.emergent.host](https://repo-picker-pure.emergent.host/), containing the recovered React source project (`src/`, `public/`) and a ready-to-serve production bundle (`build/`).

## Preview right now (no Node.js required)

```sh
python -m http.server 3000 -d build
```

Then open `http://localhost:3000`.

## Develop & rebuild with Node.js

Once Node.js (LTS) is installed:

```sh
npm install
npm start
```

To rebuild `build/`:

```sh
npm run build
```

## Notes

- All 4 images (`sabib-avatar.png`, `hero-sculpture.jpeg`, `auramenu.png`, `truecab.png`) are stored locally in `public/` and `build/` so the site does not depend on external Emergent image URLs.
- Emergent's host-injected analytics/tracking scripts (`emergent-main.js`, PostHog, Cloudflare RUM) were omitted from `public/index.html` and `build/index.html`.
- Clicking **Send your note** in the contact form opens the visitor's default email app (`mailto:sabibsarkar@gmail.com`) with the topic, name, email, and message prefilled—no backend required.
