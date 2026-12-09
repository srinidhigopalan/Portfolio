# Srinidhi's — portfolio

A café-themed portfolio built with [Astro](https://astro.build).

## Editing links and details
Almost everything you'll want to change is in `src/data/site.js`:
email, LinkedIn, GitHub, CV, project links, certification links,
the contact form endpoint and the guestbook database keys.
Leave a link empty (`''`) and its button won't show.

## Run locally
```
npm install
npm run dev
```

## Pages
`src/pages/` — index (home + café door), projects, research,
experience, education, interests, contact (form + coffee bean guestbook).
Shared side panel and bottom bar: `src/layouts/Base.astro`.
