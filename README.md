# HOREKA — Hotel & Restaurant Catalog

A static catalog site (GitHub Pages) for showing hotel and restaurant managers what we supply. Armenian by default, with an English toggle.

**Hotel:** daily amenities (branded or unmarked), slippers, bathrobes, towels, bedding/duvet sets
**Restaurant:** dinnerware, cutlery, glassware

## Features
- Product pages laid out like a premium product sheet: gallery, details row (material, size, weight, customization, MOQ), price box, "add to request".
- **Logo preview:** type a hotel name (4 logo styles, 6 colours) or upload a PNG/SVG logo, and it appears on the product photo. Drag it to move it, and use the slider to resize it. Settings are remembered in the browser.
- **Request list:** managers collect products with quantities and logo/unmarked options, then send the list by email or WhatsApp, copy it, or print it to PDF.
- Search, category filters (logo / unmarked / eco), mobile layout, print styles.

## Editing
| What | Where |
|---|---|
| Business name, phone, email, WhatsApp, Telegram | `assets/js/config.js` |
| Products, texts (HY/EN), MOQ, prices | `assets/js/data.js` (`price: null` shows "price on request"; set a number in AMD to show a price) |
| Photos | `assets/img/<product-id>/<n>.webp` (the first entry in `imgs` is the cover) |
| Logo position on the cover photo | `spot: { x, y, w }` in `data.js` (percent) |

After editing, bump `?v=N` in `index.html` so browsers reload the new files.

## Run locally
```
python -m http.server 8765
```
Then open http://localhost:8765.
