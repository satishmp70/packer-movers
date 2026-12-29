# Konnect Packers And Movers — Website

A static, multi-page site for **Konnect Packers And Movers** (Mumbai, Thane, Navi Mumbai), built with plain HTML, CSS and JavaScript. It needs no build step.
The content, logo, contact details and branches come from konnectmoversandpackers.com.

## Run it
Double-click `index.html`, or for the best experience serve the folder:
- VS Code → "Live Server" extension → *Open with Live Server*
- or `npx serve .`

An internet connection is needed for Google Fonts, Three.js (home hero) and MapLibre + OpenFreeMap tiles (3D branch map).

## Pages
| Page | What's on it |
|---|---|
| `index.html` | 3D hero with movers loading a truck, services, why choose us, stats, process, cost calculator, branches teaser, FAQ |
| `about.html` | Company story, vision, quality policy, what we offer, six reasons to choose Konnect |
| `services.html` | Home shifting, packing & unpacking, loading & unloading (with price ranges), office shifting, bike & car transportation |
| `pricing.html` | Published price ranges + instant calculator |
| `branches.html` | Interactive **3D map** (tilted, 3D buildings, slow orbit, fly-to each branch) + all 8 branch cards |
| `contact.html` | Contact details, 3-step quote form, branch list, head-office Google map |
| `404.html` | Not-found page |

## Folder structure
```
assets/
├── css/   main.css (generated bundle: edit the partials, then `node tools/build-css.js .`) ← variables, base, layout, components, sections, animations, responsive
├── js/
│   ├── config.js               ★ Business details + ALL BRANCHES (single source of truth)
│   ├── components/layout.js    Shared header + footer
│   ├── modules/hero-3d.js      Three.js loading scene (truck, ramp, 2 movers, boxes)
│   ├── modules/branches.js     Branch cards/chips + MapLibre 3D map
│   ├── modules/navigation.js   Sticky header, mobile menu, back-to-top
│   ├── modules/effects.js      Preloader, scroll reveal, counters, 3D tilt, process truck
│   ├── modules/widgets.js      Slider + FAQ accordion
│   ├── modules/calculator.js   Cost estimator (edit RATES here)
│   ├── modules/quote-form.js   Multi-step form + validation
│   └── main.js                 Boots everything
└── images/
    ├── logo.png                 Official logo (from konnectmoversandpackers.com)
    ├── favicon/                 Official favicons
    ├── truck.svg
    └── illustrations/           home-shifting, packing, loading, office, vehicle
```

## Customise
- **Phone / email / address / branches:** `assets/js/config.js`. The header, footer, branch cards and 3D map update automatically. Some phone links are also written directly in the HTML (hero, CTA buttons, contact page), so search for `7775999941` when changing the main number.
- **Social media:** the live site has no profile links yet. Paste URLs into `social` in `config.js` and the icons appear automatically; empty ones stay hidden.
- **WhatsApp:** every WhatsApp button and the quote form go to the head office number `7775999941` (`whatsapp` and `leadWhatsapp` in `config.js`).
- **Quote emails:** every enquiry is emailed to the head office inbox set in `api/quote.js` (override with the `LEAD_TO` environment variable on Vercel). `GMAIL_USER` and `GMAIL_APP_PASSWORD` must be set on Vercel for emails to send.
- **Branch map pins:** latitude/longitude come from the Google Maps pins on the live contact page. The **Dadar** pin is approximate (the live site's embed for Dadar was zoomed out), but its *Directions* link still opens the exact Google listing.

## SEO notes
- Header, footer and branch lists are **pre-rendered into every page** so search engines see them without JavaScript. After editing `assets/js/config.js` or `assets/js/components/layout.js`, run: `node tools/prerender.js .`
- Clean URLs (`/about`, `/packers-and-movers-andheri`) are handled by `.htaccess` (Apache), `_redirects` (Netlify/Cloudflare) or `vercel.json`. Test locally with `npx serve .`
- Area landing pages (`packers-and-movers-<branch>.html`) and service pages (`home-shifting-mumbai`, `packing-and-unpacking-mumbai`, `office-shifting-mumbai`, `bike-transportation-mumbai`, `car-transportation-mumbai`) are **generated**. Edit their content in the `AREAS` / `SERVICES` data in `tools/build-seo-pages.js`, not in the HTML, then run:
  `node tools/build-seo-pages.js . && node tools/prerender.js .`
- Each area page has its own intro, local notes and FAQs, so it is not a near-duplicate of the others. Keep it that way when adding a branch, and only state facts the business can confirm.
- "Mumbai to <city>" pages and the all-India page are generated too. The list of routes is `routes` in `assets/js/config.js` and the content is in `tools/routes-data.js`. The prices on them come from the formula in `assets/js/modules/calculator.js`, so **re-run the build after changing rates**. The route links on the home, services and pricing pages are written in the HTML by hand.
- Route pages are added to `sitemap.xml` by the build. Add any other new page by hand.
