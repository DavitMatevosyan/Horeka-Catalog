/* Edit these values to put your own business details on the catalog. */
window.SITE = {
  brand: 'HOREKA',
  tagline: { hy: 'Հյուրանոցների և ռեստորանների մատակարարում', en: 'Hotel & Restaurant Supply' },

  // Contact details used by the "Send request" buttons. Leave '' to hide a button.
  email: '',            // e.g. 'sales@yourcompany.am'
  phone: '',            // e.g. '+374 XX XXX XXX'  (shown in the footer)
  whatsapp: '',         // digits only, with country code, e.g. '374XXXXXXXX'
  telegram: '',         // username without @, e.g. 'yourcompany'

  currency: '֏',

  /* PRICING RULES (prices are AMD per piece)
       Clean   — no branding at all            → item price, no markup
       Branded — the customer's own logo only   → item price + branding markup
                 (our brand never appears on the item)
     - Set `price` on a product in data.js to show it; `price: null` shows "Price TBD".
     - brandingMarkup applies to every product; a product can override it with its own
       `markup: { percent, fixed }`.
     - Branded price = price × (1 + percent / 100) + fixed, rounded to whole AMD.
       e.g. { percent: 15 } → 1,000 ֏ item becomes 1,150 ֏ branded
            { fixed: 120 }  → 1,000 ֏ item becomes 1,120 ֏ branded */
  pricing: {
    brandingMarkup: { percent: 0, fixed: 0 }   // TODO: decide the markup
  },
  defaultLang: 'hy'
};
