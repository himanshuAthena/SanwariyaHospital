# Shree Sanwariya Hospital — Website

A single, self-contained static website. No backend, no database, no build
step — open `index.html` in a browser or upload the folder to any web host
and it works.

## Folder structure

```
index.html              All page sections (hero, about, services, contact, footer...)
css/style.css           All styling
js/content-data.js      Edit THIS file to change text/images shown on the page
js/script.js            Renders content-data.js into the page — no need to edit normally
assets/images/          Photos & logo (cropped from the hospital's own brochure)
```

## How to edit content (no coding needed)

Open `js/content-data.js` in any text editor:

- **Phone numbers, email, address, WhatsApp number** → edit `HOSPITAL_INFO` at the top.
  The email in the brochure (`wwwwwww@gmail.com`) looked like a placeholder, so a
  temporary one was used instead — update `HOSPITAL_INFO.email` with the real address.
- **Services list** → add/edit/remove objects in the `SERVICES` array.
- **Equipment / facilities photos** → edit the `FACILITIES` array.
- **Gallery photos** → add more objects to the `GALLERY` array (drop new photos into
  `assets/images/` first, then reference the filename).
- **Doctors** → the "Doctors & Specialists" section currently shows placeholder cards
  on purpose (no real doctor names/photos were provided). Edit `renderDoctors()` in
  `js/script.js`, or hand-write real doctor cards directly in `index.html` under the
  `doctors-grid` section, once you have names, photos, qualifications and visiting hours.

No HTML or CSS editing is required for routine content changes.

## How the "contact" features work (no server required)

- **Book Appointment / WhatsApp buttons** open WhatsApp with the hospital's number and
  a pre-filled message — delivered straight to the hospital's phone, in real time.
- **Appointment form** on the Contact section does the same: it packages the entered
  details into a WhatsApp message instead of saving to a database.
- **Call Now** buttons use `tel:` links — they dial directly on mobile.
- **Map** is a plain Google Maps embed by address (no API key needed).

## How to publish it

Any static hosting works, since there's no server/database to set up:

- **Netlify / Vercel** — drag-and-drop the folder, done.
- **GitHub Pages** — push this folder to a repo and enable Pages.
- **Hostinger / GoDaddy / any shared hosting** — upload the folder via File Manager or FTP
  into `public_html`.

## Extending it later

- Add a new page (e.g. `doctors.html`) and link it from the nav in `index.html`.
- Add more photos: drop them in `assets/images/` and reference them in `content-data.js`.
- Swap the WhatsApp-based appointment form for a real backend later if needed — the
  current version works fully without one.
"# SanwariyaHospital" 
