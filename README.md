# Portfolio V2

Personal portfolio for Shams Alqadri, built with React, JavaScript, and Vite.

## Live website

https://shamso.me/

The site is hosted on Netlify. The public address is the custom domain above.

## Run it locally

```bash
npm install
npm run dev
```

Vite prints a local address, usually http://localhost:5173. Open that in your browser.

## Folder guide

- `src/components` — navbar, hero, project cards, and the case-study layout
- `src/pages` — Home, About, and Work. A project card opens `/work/:id`
- `src/styles/global.css` — shared colors, fonts, and the paper background
- `src/data/projects.js` — the collection cards: titles, descriptions, tools, and images
- `src/data` — one case-study file per project, registered in `caseStudies.js`
- `src/assets` — project images and the paper texture

To change a card, edit `src/data/projects.js`. To change a case study, edit that project's file in `src/data`. Put a new picture in `src/assets` and import it the same way the other images are imported.
