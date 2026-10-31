# S M Lok Kalyan India Foundation — React redesign

A genuine Vite + React application with React Router, GSAP + ScrollTrigger, Lucide React and responsive CSS.

## Run

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

Every About Us submenu item is a **separate React Router page**: `/about/journey`, `/about/mission-vision`, `/about/founder`, `/about/objectives`. Work pages are also independent. All content is embedded on the pages; no source-document download or redirect buttons.

Original readable content is in `src/sourceContent.json` and rendered directly into each relevant page, including Hindi passages. Source photographs are in `public/assets/`. The founder photo is a standard cropped photograph, **not** a cutout/pop-out effect. There is no Where We Work page or map.

The contact form opens the visitor's mail app and does not pretend to submit to a server. Historical letters are shown as images in the Messages of Goodwill page; these are not links to source DOC/PDF documents.

Deployment note: hosting must rewrite unknown URLs to `/index.html` to support React Router's BrowserRouter.
# smlk-india-foundation
