# Istiaque Ahmed Riad — Portfolio

"Engineer's Blueprint" themed developer portfolio — deep blueprint-navy background,
copper & teal circuit-trace accents, monospace + clean sans typography.

## Folder structure
```
portfolio/
├── index.html
├── css/
│   ├── variables.css     (colors, type scale, spacing tokens)
│   ├── style.css         (layout + components)
│   ├── animations.css    (keyframes)
│   └── responsive.css    (media queries)
├── js/
│   ├── loader.js         (loading screen)
│   ├── theme.js          (dark/light toggle)
│   ├── particles.js      (animated background config)
│   ├── typing.js         (hero typing animation)
│   ├── cursor.js         (custom cursor + mouse glow)
│   ├── contact.js        (EmailJS contact form)
│   └── app.js            (nav, scroll effects, filters, FAQ, modal)
├── assets/
│   ├── images/profile.jpg
│   ├── resume/Istiaque_Ahmed_Riad_CV.pdf
│   ├── icons/, certificates/, projects/  (empty — add your own)
├── manifest.json
├── robots.txt
└── sitemap.xml
```

## Things to finish before you publish

1. **Favicon** — add a `favicon.ico` into `assets/icons/` (the `<link rel="icon">`
   tag in `index.html` already points there).
2. **Contact form (EmailJS)** — open `js/contact.js` and fill in:
   - `EMAILJS_PUBLIC_KEY`
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   Get these free at [emailjs.com](https://www.emailjs.com) — until they're filled in,
   the form will show a friendly "not configured yet" message instead of failing silently.
3. **Testimonials & Blog sections** — currently placeholder cards on purpose
   (I didn't want to invent fake quotes or posts for you). Swap in real content
   in `index.html` under `#testimonials` and `#blog` whenever you have some.
4. **Certificates** — two real ones are filled in (National Merit Scholar, SSC
   Scholarship). Add more cards under `#certificates` as you earn them.
5. **GitHub stats** — currently pulling live stats for username `riad-472`. If
   that's not correct, update the `username=` parameter in the two `<img>` tags
   under `#github` in `index.html`.
6. **Domain / canonical URL** — `index.html`, `robots.txt`, and `sitemap.xml` all
   assume `https://riad-472.github.io/`. Update if you deploy somewhere else.

## Deploying

- **GitHub Pages**: push this folder to a repo, enable Pages in repo settings
  (branch: main, folder: /root), done.
- **Netlify**: drag-and-drop the whole `portfolio` folder onto
  [app.netlify.com/drop](https://app.netlify.com/drop).

## Features included
Dark/light mode · particle background · typing animation · custom cursor +
mouse glow · scroll progress bar · back-to-top button · animated skill bars ·
education/experience timeline · project filter · GitHub stats · testimonials
template · blog template · FAQ accordion · certificates grid · EmailJS contact
form · CV download · image modal (click the profile photo) · smooth scroll ·
SEO meta/OG tags · sitemap.xml + robots.txt · basic PWA manifest · fully
responsive down to mobile.
