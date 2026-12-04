# Decor & Design website: plan

Stack: plain HTML, CSS, JS + Bootstrap 5.3 (CDN). No build step: open `index.html` in a browser.

## Structure
| File | Purpose |
|---|---|
| `index.html` | Home: photo slideshow (no text), 3 intro columns, interactive Nepal map |
| `about.html` | About text + GET IN TOUCH link |
| `projects.html` | Filter (All / Residential / Commercial / Educational / Entertainment / Interior) + grid |
| `project.html?id=…` | Single project, ateliergram.com style, **no footer** |
| `services.html` | Our Approach, 4 service cards (click = detail box), How We Work |
| `contact.html` | Tagline, address, contact form |
| `assets/js/data.js` | **Edit content here**: contact details, social links, hero photos, projects |
| `assets/js/layout.js` | Shared nav (active page in blue), hero, brand bar, footer |
| `assets/js/map.js` + `nepal-map-data.js` | Nepal district map (data: github.com/mesaugat/geoJSON-Nepal) |
| `assets/css/style.css` | All styling; brand blue is `--brand` at the top |

## Adding a project
Add an entry to `PROJECTS` in `assets/js/data.js`. It shows up automatically in the grid, gets its own page,
and gets a blue marker on the map (`lat`/`lon`); its `district` name gets labelled on the map.

## Done (demo)
- [x] All 6 pages, responsive, shared nav/footer, active nav item in logo blue
- [x] Interactive map: grey districts, only project districts labelled, blue markers bloom on hover/tap/keyboard focus with info bubble
- [x] Project filter, project detail page, service detail popups, contact form validation

## Waiting on client
- [x] Logo (`assets/img/logo.png`, white footer version `logo-white.png`); ask for a larger or SVG original for sharp display
- [x] Brand blue #228cf9 taken from the logo
- [ ] Real projects: name, category, location, district, coordinates, client, year, status, program, area, text, photos
- [ ] Home slideshow photos (currently Unsplash stock photos)
- [ ] Facebook / Instagram URLs (`SITE.facebook`, `SITE.instagram`)
- [ ] Services page heading wording (client to decide)
- [ ] Contact form destination (email / form service / backend), currently it only validates
- [ ] Map uses the older 75-district boundaries; swap the data if the 77-district map is required

## Launch blockers (do not launch until all are done)
- [ ] Custom domain connected
- [x] Favicon (`assets/img/logo.png`; replace with a square icon when a larger logo arrives)
- [ ] No "made with AI" tag anywhere (none in the code today; check the hosting platform does not add one)
- [ ] Privacy Policy page, wording from the client or their lawyer, linked in the footer
- [ ] Terms & Conditions page, wording from the client or their lawyer, linked in the footer
- [ ] All 9 demo projects in `data.js` replaced with real ones. Their names, clients, figures and
      descriptions are made up placeholder text and must not go live.
- [ ] All Unsplash stock photos replaced with real D&D photos, stored in `assets/img/`
- [ ] Contact form connected; remove the "Demo" line from its success message
- [ ] Test on real phones (map touch interaction, slideshow)
- [ ] Open Graph tags for link previews

## Style rules (from the client, apply to every change)
- No purple gradients, pill-shaped buttons, emoji icons, em dashes, cursor animations,
  or over-the-top scroll animations.
- No fake reviews, fake metrics or fake customer counters.
- No vague hero text, no AI-generated photos, no AI-written filler copy: real content only.
