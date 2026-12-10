# HOREKA — Hotel & Restaurant Catalog

A static catalog site (GitHub Pages) for showing hotel and restaurant managers what we supply. Armenian by default, with an English toggle.

**Hotel:** daily amenities (branded or unmarked), slippers, bathrobes, towels, bedding/duvet sets
**Restaurant:** dinnerware, cutlery, glassware

## Features
- Product pages laid out like a premium product sheet: a wide photo gallery, a details row (material, size, weight, customization, care), a price box (currently "Price TBD") and an "add to request" button.
- **Request list:** managers collect products with quantities and logo/unmarked options, then send the list by email or WhatsApp, copy it, or print it to PDF.
- Search, category filters (logo / unmarked / eco), mobile layout, print styles.

## Editing
| What | Where |
|---|---|
| Business name, phone, email, WhatsApp, Telegram | `assets/js/config.js` |
| Products and texts (HY/EN) | `assets/js/data.js` |
| Product photos | `assets/img/<product-id>/<n>.webp`, listed in that product's `imgs` (the first entry is the cover) |
| Home and section banners | `assets/img/hero/` |

Products with an empty `imgs` list are hidden, and categories with no visible products are hidden too. Add a photo and its number to `imgs`, and the product appears.

Photos look best in landscape (4:3 or 3:2), about 1600 px wide, saved as WebP.

After editing, bump `?v=N` in `index.html` so browsers reload the new files.

## Run locally
```
python -m http.server 8765
```
Then open http://localhost:8765.
