# Akbarhusen Momin portfolio

Live: https://akbarhusen-portfolio.pages.dev
Made with Astro, hosted free on Cloudflare Pages.

## Commands

| Command | Shu kare |
|---|---|
| `npm install` | Astro install kare (fakt pehli var, ke `node_modules` na hoy tyare) |
| `npm run dev` | Computer par site khole: http://localhost:4321 |
| `npm run deploy` | Site build kari ne live kare |

`npm run deploy` login mange to pehla `npx wrangler login` chalavo.

## Folders

| Path | Shu chhe |
|---|---|
| `src/pages/` | Darek file ek page chhe: `about.astro` = `/about` |
| `src/layouts/Base.astro` | Badha page no common bhaag: title, share preview, menu, footer |
| `src/components/` | Menu, footer, main skills (`CoreStack.astro`) ane project na chitra |
| `src/pages.js` | Menu na naam ane links |
| `src/styles/global.css` | Color ane design |
| `src/scripts/site.js` | Phone menu ane Hire me form |
| `public/` | Photo, icon ane CV PDF |

`dist`, `.astro` ane `.wrangler` potani mele bane chhe, ema kai badalvu nahi.
`public/Akbarhusen_Momin_CV.pdf` ma phone number nathi, karan ke site public chhe.
