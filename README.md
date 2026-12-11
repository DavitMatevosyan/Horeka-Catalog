# HOREKA — Hotel & Restaurant Catalog

A static catalog site (GitHub Pages) for showing hotel and restaurant managers what we supply. Armenian by default, with an English toggle.

**Hotel:** welcome boxes, daily amenities, pens & notebooks, souvenirs, mini drinks, slippers, bathrobes, towels, bedding/duvet sets, toilet paper & tissues
**Restaurant:** dinnerware, cutlery, glassware, napkins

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

Products with an empty `imgs` list show a "photo coming soon" placeholder. Add a photo and its number to `imgs`, and the photo replaces it.

## Pricing
Every product comes in up to two branding options, and the price depends on which one the customer picks:

| Option | What it is | Price |
|---|---|---|
| **Clean** | No branding at all | item price |
| **Branded** | The customer's own logo only (our brand never appears on the item) | item price + branding markup |

- Set the item price per piece in AMD with `price` on each product in `assets/js/data.js`. While it's `null`, the site shows "Price TBD".
- Set the branding markup once in `assets/js/config.js` under `pricing.brandingMarkup`, as `{ percent, fixed }`:
  - branded price = price × (1 + percent / 100) + fixed, rounded to whole AMD;
  - e.g. `{ percent: 15 }` turns a 1,000 ֏ item into 1,150 ֏ branded.
- A product can override the markup with its own `markup: { percent, fixed }`.
- Product pages show the price of the selected option. Cards show the clean price. The request list shows line totals and a grand total once every item has a price.

Photos look best in landscape (4:3 or 3:2), about 1600 px wide, saved as WebP.

After editing, bump `?v=N` in `index.html` so browsers reload the new files.

## Run locally
```
python -m http.server 8765
```
Then open http://localhost:8765.
