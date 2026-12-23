# Abdelwaheb Ghoubali — Portfolio

Next.js 14 (App Router) + TypeScript + GSAP + Lenis. Static pages, ready for Vercel.

## Run it
```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Add a project
Open `content/projects.ts`, copy one entry, edit it, save. A page at `/work/<slug>` is created automatically.
`cat` is `"biz"` (Business websites), `"event"` (Events) or `"own"` (Personal projects).
Optional fields `problem`, `solution`, `features` fill the case study page.

## Edit your info
`lib/site.ts` holds your name, email, LinkedIn, GitHub and the site URL (set `url` to your final domain).
Photo: `public/images/abdelwaheb.webp` is a transparent cutout; replace it with another cutout to change it.

## Contact form
It opens the visitor's email app. To send directly from the site, create a free Formspree form and
replace the `submit` function in `components/ContactForm.tsx` with a `fetch` POST to your Formspree URL.

## Deploy
Push to GitHub, import the repo in Vercel, click Deploy.

## Edit your skill levels
`content/skills.ts` — change the numbers (0-100). They are placeholders until you set them.

## Project mockups
Every project shows a browser + phone mockup (project window and `/work/<slug>` page).
To use REAL screenshots: put images in `public/projects/` (e.g. `casa-desktop.png` 1600x1000, `casa-mobile.png` 540x1170)
and add to the project in `content/projects.ts`:
`shots: { desktop: "/projects/casa-desktop.png", mobile: "/projects/casa-mobile.png" }`
Without screenshots a designed placeholder UI is shown (Nahda.Edu has a custom illustrative one).
