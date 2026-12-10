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

## Coffee bean guestbook (Supabase)
1. Create a free project at supabase.com.
2. SQL Editor -> New query -> paste `supabase/guestbook.sql` -> Run.
3. Project Settings -> API: copy the Project URL and the publishable (or anon) key into `guestbook` in `src/data/site.js`.
To remove a bean, delete its row in Table Editor -> beans.
