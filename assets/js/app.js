(function () {
  'use strict';
  var C = window.CATALOG, S = window.SITE;
  var app = document.getElementById('app');

  /* ---------------- storage helpers ---------------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  var lang = load('hk-lang', S.defaultLang || 'hy');
  var cart = load('hk-cart', []).filter(function (x) { return x && x.id; });

  /* ---------------- i18n ---------------- */
  var T = {
    hy: {
      'nav.home': 'ԳԼԽԱՎՈՐ', 'nav.hotel': 'ՀՅՈՒՐԱՆՈՑ', 'nav.restaurant': 'ՌԵՍՏՈՐԱՆ', 'nav.contact': 'ԿԱՊ',
      'search.ph': 'Որոնել…', 'footer.note': 'Լուսանկարներում ցուցադրված է բրենդավորման օրինակ։ Ձեր պատվերը կպատրաստվի ձեր լոգոյով։',
      'home.kicker': 'ԿԱՏԱԼՈԳ 2026', 'home.title': 'Ամեն ինչ հյուրանոցի և ռեստորանի համար՝ ձեր լոգոյով',
      'home.lead': 'Ողջույնի տուփեր, ամենիթիներ, սպիտակեղեն, խալաթներ, հուշանվերներ, սպասք, անձեռոցիկներ և ավելին՝ ձեր լոգոյով կամ առանց բրենդավորման։',
      'home.ctaHotel': 'Հյուրանոցի կատալոգ', 'home.ctaRest': 'Ռեստորանի կատալոգ',
      'feat.kicker': 'ԲՐԵՆԴԱՎՈՐՈՒՄ', 'feat.title': 'Ձեր լոգոն՝ յուրաքանչյուր իրի վրա',
      'feat.lead': 'Ասեղնագործություն սրբիչների և խալաթների վրա, ոսկե տպագրություն տուփերին, լազերային փորագրություն խցանի, ապակու և պողպատի վրա։',
      'feat.p1': 'Ասեղնագործություն', 'feat.p2': 'Ոսկե տպագրություն', 'feat.p3': 'Լազերային փորագրություն',
      'feat.cta': 'Խցանե ողջույնի տուփ',
      'home.cats': 'Կատեգորիաներ', 'home.how': 'Ինչպես է աշխատում',
      'how1t': 'Ընտրեք ապրանքները', 'how1': 'Ավելացրեք դրանք հարցման ցանկին՝ նշելով քանակը։',
      'how2t': 'Ուղարկեք ձեր լոգոն', 'how2': 'Ասեղնագործություն, տպագրություն կամ լազերային փորագրություն։',
      'how3t': 'Ստացեք առաջարկ', 'how3': 'Կուղարկենք գինը, նմուշները և առաքման ժամկետը։',
      'products': 'ապրանք', 'viewAll': 'Դիտել բոլորը', 'priceTbd': 'Գինը՝ TBD', 'noPhoto': 'Լուսանկարը՝ շուտով', 'total': 'Ընդամենը', 'perPc': '/ հատ',
      'details': 'ՄԱՆՐԱՄԱՍՆԵՐ', 'material': 'ՆՅՈՒԹ', 'size': 'ՉԱՓՍ', 'weight': 'ՔԱՇ', 'custom': 'ԱՆՀԱՏԱԿԱՆԱՑՈՒՄ', 'care': 'ԽՆԱՄՔ',
      'includes': 'Հավաքածուի մեջ', 'withLogo': 'Բրենդավորված (ձեր լոգոյով)', 'plain': 'Մաքուր (առանց բրենդավորման)', 'option': 'Բրենդավորում',
      'addInq': 'ԱՎԵԼԱՑՆԵԼ ՀԱՐՑՄԱՆԸ', 'added': 'Ավելացվեց հարցման ցանկին',
      'badge.branded': 'Բրենդավորված', 'badge.plain': 'Մաքուր', 'badge.eco': 'Էկո', 'filter.all': 'Բոլորը',
      'inq.title': 'Հարցման ցանկ', 'inq.empty': 'Ցանկը դատարկ է։ Ավելացրեք ապրանքներ կատալոգից։', 'inq.qty': 'Քանակ', 'inq.remove': 'Հեռացնել',
      'inq.hotel': 'Հյուրանոց / ռեստորան', 'inq.person': 'Կոնտակտային անձ', 'inq.phone': 'Հեռախոս', 'inq.note': 'Մեկնաբանություն',
      'inq.email': 'Ուղարկել էլ. փոստով', 'inq.wa': 'Ուղարկել WhatsApp-ով', 'inq.tg': 'Բացել Telegram-ը', 'inq.copy': 'Պատճենել տեքստը', 'inq.print': 'Տպել / PDF',
      'inq.copied': 'Պատճենվեց', 'inq.subject': 'Հարցում կատալոգից', 'inq.send': 'Ուղարկել հարցումը', 'pcs': 'հատ',
      'contact.title': 'Կապ', 'contact.lead': 'Պատրաստ ենք ուղարկել նմուշներ և անհատական առաջարկ ձեր հյուրանոցի կամ ռեստորանի համար։',
      'contact.none': 'Կոնտակտային տվյալները շուտով կավելացվեն։ Մինչ այդ կարող եք կազմել հարցման ցանկը և պատճենել այն։',
      'notFound': 'Էջը չի գտնվել', 'search.title': 'Որոնման արդյունքներ', 'search.none': 'Ոչինչ չի գտնվել', 'related': 'Նմանատիպ ապրանքներ',
      'code': 'Կոդ', 'home': 'Գլխավոր'
    },
    en: {
      'nav.home': 'HOME', 'nav.hotel': 'HOTEL', 'nav.restaurant': 'RESTAURANT', 'nav.contact': 'CONTACT',
      'search.ph': 'Search…', 'footer.note': 'Photos show sample branding. Your order is produced with your own logo.',
      'home.kicker': 'CATALOG 2026', 'home.title': 'Everything for your hotel and restaurant — with your logo',
      'home.lead': 'Welcome boxes, amenities, linens, robes, souvenirs, dinnerware, napkins and more — branded with your logo or clean.',
      'home.ctaHotel': 'Hotel catalog', 'home.ctaRest': 'Restaurant catalog',
      'feat.kicker': 'BRANDING', 'feat.title': 'Your logo on every item',
      'feat.lead': 'Embroidery on towels and robes, gold foil on boxes, laser engraving on cork, glass and steel.',
      'feat.p1': 'Embroidery', 'feat.p2': 'Gold foil', 'feat.p3': 'Laser engraving',
      'feat.cta': 'Cork welcome box',
      'home.cats': 'Categories', 'home.how': 'How it works',
      'how1t': 'Choose products', 'how1': 'Add them to your request list with quantities.',
      'how2t': 'Send your logo', 'how2': 'Embroidery, printing or laser engraving.',
      'how3t': 'Get a quote', 'how3': 'We send pricing, samples and delivery time.',
      'products': 'products', 'viewAll': 'View all', 'priceTbd': 'Price TBD', 'noPhoto': 'Photo coming soon', 'total': 'Total', 'perPc': '/ pc',
      'details': 'DETAILS', 'material': 'MATERIAL', 'size': 'SIZE', 'weight': 'WEIGHT', 'custom': 'CUSTOMIZATION', 'care': 'CARE',
      'includes': 'Set includes', 'withLogo': 'Branded (your logo)', 'plain': 'Clean (no branding)', 'option': 'Branding',
      'addInq': 'ADD TO REQUEST', 'added': 'Added to your request',
      'badge.branded': 'Branded', 'badge.plain': 'Clean', 'badge.eco': 'Eco', 'filter.all': 'All',
      'inq.title': 'Request list', 'inq.empty': 'Your list is empty. Add products from the catalog.', 'inq.qty': 'Qty', 'inq.remove': 'Remove',
      'inq.hotel': 'Hotel / restaurant', 'inq.person': 'Contact person', 'inq.phone': 'Phone', 'inq.note': 'Notes',
      'inq.email': 'Send by email', 'inq.wa': 'Send via WhatsApp', 'inq.tg': 'Open Telegram', 'inq.copy': 'Copy text', 'inq.print': 'Print / PDF',
      'inq.copied': 'Copied', 'inq.subject': 'Catalog request', 'inq.send': 'Send the request', 'pcs': 'pcs',
      'contact.title': 'Contact', 'contact.lead': 'We are ready to send samples and a tailored offer for your hotel or restaurant.',
      'contact.none': 'Contact details coming soon. Meanwhile you can build your request list and copy it.',
      'notFound': 'Page not found', 'search.title': 'Search results', 'search.none': 'Nothing found', 'related': 'Similar products',
      'code': 'Code', 'home': 'Home'
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function L(o) { return o ? (o[lang] || o.en || o.hy || '') : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }

  /* every product is listed; products without photos get a placeholder */
  var PRODUCTS = C.products;
  function hasImg(p) { return !!(p.imgs && p.imgs.length); }
  function img(p, i) { return 'assets/img/' + p.id + '/' + p.imgs[i || 0] + '.webp'; }
  function photo(p) {
    return hasImg(p) ? '<img loading="lazy" src="' + img(p) + '" alt="' + esc(L(p.name)) + '">'
      : '<div class="ph"><svg viewBox="0 0 32 32"><path d="M4 10h6l2-3h8l2 3h6v15H4Z"/><circle cx="16" cy="17" r="5"/></svg><span>' + t('noPhoto') + '</span></div>';
  }

  /* ---------------- pricing (rules: SITE.pricing in config.js) ----------------
     clean   (variant 'plain') = item price
     branded (variant 'logo')  = item price + branding markup (product.markup, else the site-wide one) */
  function unitPrice(p, v) {
    if (p.price == null) return null;
    if (v !== 'logo') return p.price;
    var m = p.markup || (S.pricing && S.pricing.brandingMarkup) || {};
    return Math.round(p.price * (1 + (m.percent || 0) / 100) + (m.fixed || 0));
  }
  function money(n) { return fmt(n) + ' ' + S.currency; }
  function priceLabel(p, v) { var n = unitPrice(p, v); return n == null ? t('priceTbd') : money(n); }
  /* category tile: its cover, else the first product photo in it, else a placeholder */
  function coverOf(k) {
    var c = C.categories[k], src = c.cover;
    if (!src) { var p = inCat(k).filter(hasImg)[0]; if (p) src = p.id + '/' + p.imgs[0]; }
    return src ? '<img loading="lazy" src="assets/img/' + src + '.webp" alt="">' : '<div class="ph"><svg viewBox="0 0 32 32"><path d="M4 10h6l2-3h8l2 3h6v15H4Z"/><circle cx="16" cy="17" r="5"/></svg></div>';
  }
  function cheapest(p) { return p.plain ? 'plain' : 'logo'; }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function inCat(cat) { return PRODUCTS.filter(function (p) { return p.cat === cat; }); }
  function sectionOf(id) { for (var i = 0; i < C.sections.length; i++) if (C.sections[i].id === id) return C.sections[i]; return null; }
  function catsOf(s) { return s.cats.filter(function (k) { return inCat(k).length; }); }
  function countIn(s) { return catsOf(s).reduce(function (n, k) { return n + inCat(k).length; }, 0); }
  var BANNER = { hotel: 'hero/hotel-bath', restaurant: 'hero/restaurant-table' };

  /* ---------------- icons ---------------- */
  var I = {
    material: '<svg viewBox="0 0 32 32"><path d="M16 27c-5 0-9-3.4-9-8 0-3.6 2.6-6.3 5.6-7.1C13 8.6 14.3 6 16 6s3 2.6 3.4 5.9c3 .8 5.6 3.5 5.6 7.1 0 4.6-4 8-9 8Z"/><path d="M16 27V16M12 20l4-4 4 4"/></svg>',
    size: '<svg viewBox="0 0 32 32"><path d="M6 13V6h7M26 13V6h-7M6 19v7h7M26 19v7h-7M6 6l7 7M26 6l-7 7M6 26l7-7M26 26l-7-7"/></svg>',
    weight: '<svg viewBox="0 0 32 32"><path d="M8 27h16l-2.5-14h-11Z"/><circle cx="16" cy="9" r="3"/></svg>',
    custom: '<svg viewBox="0 0 32 32"><path d="M24 5 9 20M24 5l3 3-15 15M9 20l-3 7 7-3"/><path d="M5 9c3-3 7 2 10-1M18 27c3 0 4-4 8-3"/></svg>',
    care: '<svg viewBox="0 0 32 32"><path d="M4 9h24l-2.5 16h-19Z"/><path d="M4 9c2 2 4 2 6 0s4-2 6 0 4 2 6 0 4-2 6 0"/><text x="16" y="21" font-size="7" text-anchor="middle" stroke="none" fill="currentColor" font-family="Montserrat,Arial">40°</text></svg>',
    includes: '<svg viewBox="0 0 32 32"><rect x="5" y="9" width="22" height="17" rx="1.5"/><path d="M5 14h22M12 9V5h8v4"/></svg>',
    needle: '<svg viewBox="0 0 32 32"><path d="M25 4 8 21l-2 6 6-2L29 8Z"/><path d="M5 12c4-4 8 3 12-1"/></svg>',
    foil: '<svg viewBox="0 0 32 32"><rect x="5" y="7" width="22" height="18" rx="1.5"/><path d="m16 11 1.6 3.4 3.7.4-2.8 2.5.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.8-2.5 3.7-.4Z"/></svg>',
    laser: '<svg viewBox="0 0 32 32"><path d="M16 3v10M12 9l4 4 4-4"/><path d="M6 27h20M9 27l3-8h8l3 8"/><path d="M14 19l2-6 2 6"/></svg>'
  };

  /* ---------------- shared bits ---------------- */
  function badges(p) {
    var b = '';
    if (p.branded) b += '<span class="badge gold">' + t('badge.branded') + '</span>';
    if (p.plain) b += '<span class="badge">' + t('badge.plain') + '</span>';
    if (p.eco) b += '<span class="badge green">' + t('badge.eco') + '</span>';
    return '<div class="badges">' + b + '</div>';
  }
  function card(p) {
    return '<a class="card" href="#/p/' + p.id + '">' +
      '<div class="card-img">' + photo(p) +
      (p.imgs.length > 1 ? '<span class="count">' + p.imgs.length + ' ◧</span>' : '') + '</div>' +
      '<div class="card-body"><span class="code">' + p.code + '</span><h3>' + esc(L(p.name)) + '</h3>' +
      '<p class="meta">' + esc(L(p.material)) + '</p>' +
      '<div class="card-foot">' + badges(p) + '<span class="tbd">' + priceLabel(p, cheapest(p)) + '</span></div></div></a>';
  }
  function grid(list) { return '<div class="grid">' + list.map(card).join('') + '</div>'; }
  function crumbs(items) {
    return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">' + t('home') + '</a>' + items.map(function (i) {
      return '<span>/</span>' + (i[1] ? '<a href="' + i[1] + '">' + esc(i[0]) + '</a>' : '<b>' + esc(i[0]) + '</b>');
    }).join('') + '</nav>';
  }
  function titleBlock(title, lead) {
    return '<div class="title-block"><h1>' + esc(title) + '</h1><span class="rule"></span>' + (lead ? '<p>' + esc(lead) + '</p>' : '') + '</div>';
  }

  /* ---------------- pages ---------------- */
  function pageHome() {
    var allCats = [];
    C.sections.forEach(function (s) { allCats = allCats.concat(catsOf(s)); });
    return '' +
      '<section class="hero"><img class="hero-img" src="assets/img/hero/hotel-room.webp" alt="">' +
      '<div class="wrap hero-in"><span class="kicker">' + t('home.kicker') + '</span><h1>' + t('home.title') + '</h1><p>' + t('home.lead') + '</p>' +
      '<div class="hero-ctas"><a class="btn light" href="#/s/hotel">' + t('home.ctaHotel') + '</a><a class="btn ghost-light" href="#/s/restaurant">' + t('home.ctaRest') + '</a></div></div></section>' +

      '<section class="wrap split">' + C.sections.map(function (s) {
        return '<a class="split-card" href="#/s/' + s.id + '"><img loading="lazy" src="assets/img/' + BANNER[s.id] + '.webp" alt="">' +
          '<div class="split-txt"><h2>' + esc(L(s.name)) + '</h2><p>' + esc(L(s.lead)) + '</p><span class="more">' + countIn(s) + ' ' + t('products') + ' →</span></div></a>';
      }).join('') + '</section>' +

      '<section class="feature"><div class="wrap feature-in">' +
        '<a class="feature-img" href="#/p/cork-welcome-box"><img loading="lazy" src="assets/img/hero/cork-box.webp" alt=""></a>' +
        '<div class="feature-txt"><span class="kicker">' + t('feat.kicker') + '</span><h2>' + t('feat.title') + '</h2><p>' + t('feat.lead') + '</p>' +
        '<ul class="methods"><li>' + I.needle + t('feat.p1') + '</li><li>' + I.foil + t('feat.p2') + '</li><li>' + I.laser + t('feat.p3') + '</li></ul>' +
        '<a class="btn gold" href="#/p/cork-welcome-box">' + t('feat.cta') + ' →</a></div>' +
      '</div></section>' +

      '<section class="wrap block"><h2 class="h2c">' + t('home.cats') + '</h2><span class="rule c"></span><div class="cats">' + allCats.map(function (k) {
        var c = C.categories[k];
        return '<a class="cat" href="#/c/' + k + '">' + coverOf(k) + '<span>' + esc(L(c.name)) + '<small>' + inCat(k).length + ' ' + t('products') + '</small></span></a>';
      }).join('') + '</div></section>' +

      '<section class="wrap block how"><h2 class="h2c">' + t('home.how') + '</h2><span class="rule c"></span><div class="steps">' + [1, 2, 3].map(function (i) {
        return '<div class="step"><span class="num">0' + i + '</span><h3>' + t('how' + i + 't') + '</h3><p>' + t('how' + i) + '</p></div>';
      }).join('') + '</div></section>';
  }

  function pageSection(id) {
    var s = sectionOf(id); if (!s) return pageNotFound();
    return '<section class="banner"><img src="assets/img/' + BANNER[s.id] + '.webp" alt=""><div class="wrap banner-in">' + crumbs([[L(s.name)]]) +
      '<h1>' + esc(L(s.name)) + '</h1><p>' + esc(L(s.lead)) + '</p></div></section>' +
      '<div class="wrap page">' + catsOf(s).map(function (k) {
        var c = C.categories[k], list = inCat(k);
        return '<section class="cat-block"><div class="cat-head"><h2>' + esc(L(c.name)) + '</h2><a href="#/c/' + k + '">' + t('viewAll') + ' (' + list.length + ') →</a></div><p class="muted">' + esc(L(c.lead)) + '</p>' + grid(list.slice(0, 3)) + '</section>';
      }).join('') + '</div>';
  }

  var filter = 'all';
  function pageCategory(k) {
    var c = C.categories[k]; if (!c || !inCat(k).length) return pageNotFound();
    var s = sectionOf(c.section);
    var all = inCat(k);
    var list = all.filter(function (p) { return filter === 'all' || (filter === 'branded' && p.branded) || (filter === 'plain' && p.plain) || (filter === 'eco' && p.eco); });
    var chips = ['all', 'branded', 'plain', 'eco'].filter(function (f) {
      return f === 'all' || all.some(function (p) { return p[f]; });
    }).map(function (f) {
      return '<button type="button" class="chip' + (filter === f ? ' on' : '') + '" data-filter="' + f + '">' + t(f === 'all' ? 'filter.all' : 'badge.' + f) + '</button>';
    }).join('');
    var tabs = catsOf(s).map(function (x) { return '<a class="tab' + (x === k ? ' on' : '') + '" href="#/c/' + x + '">' + esc(L(C.categories[x].name)) + '</a>'; }).join('');
    return '<div class="wrap page">' + crumbs([[L(s.name), '#/s/' + s.id], [L(c.name)]]) + titleBlock(L(c.name), L(c.lead)) +
      '<div class="tabs">' + tabs + '</div><div class="chips">' + chips + '</div>' + (list.length ? grid(list) : '<p class="empty">' + t('search.none') + '</p>') + '</div>';
  }

  function pageSearch(q) {
    var n = q.toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      return [p.code, p.name.hy, p.name.en, p.desc.hy, p.desc.en, L(C.categories[p.cat].name)].join(' ').toLowerCase().indexOf(n) >= 0;
    });
    return '<div class="wrap page">' + titleBlock(t('search.title'), '“' + q + '” — ' + list.length) + (list.length ? grid(list) : '<p class="empty">' + t('search.none') + '</p>') + '</div>';
  }

  var gi = 0, variant = 'logo';
  function pageProduct(id) {
    var p = byId(id); if (!p) return pageNotFound();
    var c = C.categories[p.cat], s = sectionOf(c.section);
    if (gi >= p.imgs.length) gi = 0;
    if (!p.branded) variant = 'plain'; else if (!p.plain) variant = 'logo';
    var specs = [['material', p.material], ['size', p.size], ['weight', p.weight], ['custom', p.custom], ['care', p.care]].filter(function (x) { return x[1]; });
    var related = inCat(p.cat).filter(function (x) { return x.id !== p.id; }).slice(0, 3);
    var thumbs = p.imgs.length > 1 ? '<div class="thumbs">' + p.imgs.map(function (n, i) {
      return '<button type="button" class="thumb' + (i === gi ? ' on' : '') + '" data-gi="' + i + '" aria-label="' + (i + 1) + '"><img src="' + img(p, i) + '" alt=""></button>';
    }).join('') + '</div>' : '';
    var opts = (p.branded && p.plain) ? '<div class="seg" role="group" aria-label="' + t('option') + '"><button type="button" data-v="logo" class="' + (variant === 'logo' ? 'on' : '') + '">' + t('withLogo') +
      '</button><button type="button" data-v="plain" class="' + (variant === 'plain' ? 'on' : '') + '">' + t('plain') + '</button></div>' : '';

    return '<div class="wrap page product">' + crumbs([[L(s.name), '#/s/' + s.id], [L(c.name), '#/c/' + p.cat], [p.code]]) +
      '<div class="title-block"><h1 class="caps">' + esc(L(p.name)) + '</h1><span class="rule"></span></div>' +
      '<div class="gallery"><div class="stage' + (hasImg(p) ? '' : ' empty') + '">' + (hasImg(p) ? '<img class="stage-bg" src="' + img(p, gi) + '" alt="" aria-hidden="true"><img class="stage-img" src="' + img(p, gi) + '" alt="' + esc(L(p.name)) + '">' : photo(p)) +
        (p.imgs.length > 1 ? '<button type="button" class="nav prev" data-step="-1" aria-label="Previous">‹</button><button type="button" class="nav next" data-step="1" aria-label="Next">›</button>' : '') +
      '</div>' + thumbs + '</div>' +

      '<section class="details"><h2>' + t('details') + '</h2><span class="rule wide"></span><div class="specs">' + specs.map(function (x) {
        return '<div class="spec"><span class="ic">' + I[x[0]] + '</span><div><b>' + t(x[0]) + ':</b><span>' + esc(L(x[1])) + '</span></div></div>';
      }).join('') + '</div>' +
      (p.includes ? '<div class="includes"><span class="ic">' + I.includes + '</span><div><b>' + t('includes') + ':</b> ' + esc(L(p.includes)) + '</div></div>' : '') +
      '<div class="buy"><div class="buy-txt"><p class="desc">' + esc(L(p.desc)) + '</p>' + opts + '</div>' +
      '<span class="price">' + priceLabel(p, variant) + (unitPrice(p, variant) == null ? '' : ' <small>' + t('perPc') + '</small>') + '</span>' +
      '<div class="qty"><button type="button" data-q="-1" aria-label="−">−</button><input id="qty" type="number" min="1" value="100" aria-label="' + t('inq.qty') + '"><button type="button" data-q="1" aria-label="+">+</button></div>' +
      '<button class="btn dark" id="addBtn" type="button">' + t('addInq') + '</button>' +
      '<p class="pid">' + t('code') + ': ' + p.code + (p.size ? '<br>' + esc(L(p.size)) : '') + '</p></div></section>' +

      (related.length ? '<section class="related"><h2 class="h2c">' + t('related') + '</h2><span class="rule c"></span>' + grid(related) + '</section>' : '') +
      '</div>';
  }

  function pageInquiry() {
    var total = 0, allPriced = true;
    var rows = cart.map(function (it, i) {
      var p = byId(it.id); if (!p) return '';
      var u = unitPrice(p, it.variant);
      if (u == null) allPriced = false; else total += u * it.qty;
      return '<div class="inq-row"><div class="inq-thumb">' + photo(p) + '</div><div class="inq-name"><span class="code">' + p.code + '</span><a href="#/p/' + p.id + '">' + esc(L(p.name)) + '</a><small>' +
        (u == null ? t('priceTbd') : money(u) + ' ' + t('perPc') + ' × ' + fmt(it.qty) + ' = ' + money(u * it.qty)) + '</small></div>' +
        '<label class="inq-var">' + t('option') + '<select data-i="' + i + '" data-k="variant">' +
        (p.branded ? '<option value="logo"' + (it.variant === 'logo' ? ' selected' : '') + '>' + t('withLogo') + '</option>' : '') +
        (p.plain ? '<option value="plain"' + (it.variant === 'plain' ? ' selected' : '') + '>' + t('plain') + '</option>' : '') + '</select></label>' +
        '<label class="inq-qty">' + t('inq.qty') + '<input type="number" min="1" data-i="' + i + '" data-k="qty" value="' + it.qty + '"></label>' +
        '<button type="button" class="link" data-rm="' + i + '">' + t('inq.remove') + '</button></div>';
    }).join('');
    var f = load('hk-form', { hotel: '', person: '', phone: '', note: '' });
    var btns = '';
    if (S.email) btns += '<button type="button" class="btn dark" data-send="email">' + t('inq.email') + '</button>';
    if (S.whatsapp) btns += '<button type="button" class="btn green" data-send="wa">' + t('inq.wa') + '</button>';
    if (S.telegram) btns += '<button type="button" class="btn blue" data-send="tg">' + t('inq.tg') + '</button>';
    btns += '<button type="button" class="btn ghost" data-send="copy">' + t('inq.copy') + '</button><button type="button" class="btn ghost" data-send="print">' + t('inq.print') + '</button>';
    return '<div class="wrap page">' + crumbs([[t('inq.title')]]) + titleBlock(t('inq.title')) +
      (rows ? '<div class="inq">' + rows + (allPriced ? '<div class="inq-total">' + t('total') + ': <b>' + money(total) + '</b></div>' : '') + '</div>' +
        '<div class="inq-form"><h2>' + t('inq.send') + '</h2><div class="form-grid">' +
        '<label>' + t('inq.hotel') + '<input data-f="hotel" value="' + esc(f.hotel) + '"></label>' +
        '<label>' + t('inq.person') + '<input data-f="person" value="' + esc(f.person) + '"></label>' +
        '<label>' + t('inq.phone') + '<input data-f="phone" type="tel" value="' + esc(f.phone) + '"></label>' +
        '<label class="full">' + t('inq.note') + '<textarea data-f="note" rows="3">' + esc(f.note) + '</textarea></label></div>' +
        '<div class="send">' + btns + '</div></div>'
        : '<p class="empty">' + t('inq.empty') + '</p><p class="center"><a class="btn dark" href="#/s/hotel">' + t('home.ctaHotel') + '</a> <a class="btn ghost" href="#/s/restaurant">' + t('home.ctaRest') + '</a></p>') +
      '</div>';
  }

  function inquiryText() {
    var f = load('hk-form', {});
    var lines = [t('inq.subject') + ' — ' + S.brand, ''];
    cart.forEach(function (it, i) {
      var p = byId(it.id); if (!p) return;
      lines.push((i + 1) + '. ' + p.code + ' ' + L(p.name) + ' — ' + fmt(it.qty) + ' ' + t('pcs') + ' — ' + (it.variant === 'logo' ? t('withLogo') : t('plain')) +
        (unitPrice(p, it.variant) == null ? '' : ' — ' + money(unitPrice(p, it.variant)) + ' ' + t('perPc')));
    });
    lines.push('');
    if (f.hotel) lines.push(t('inq.hotel') + ': ' + f.hotel);
    if (f.person) lines.push(t('inq.person') + ': ' + f.person);
    if (f.phone) lines.push(t('inq.phone') + ': ' + f.phone);
    if (f.note) lines.push(t('inq.note') + ': ' + f.note);
    return lines.join('\n');
  }

  function pageContact() {
    var items = [];
    if (S.phone) items.push('<a href="tel:' + esc(S.phone.replace(/\s/g, '')) + '">' + esc(S.phone) + '</a>');
    if (S.email) items.push('<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a>');
    if (S.whatsapp) items.push('<a href="https://wa.me/' + esc(S.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a>');
    if (S.telegram) items.push('<a href="https://t.me/' + esc(S.telegram) + '" target="_blank" rel="noopener">Telegram</a>');
    return '<div class="wrap page narrow">' + crumbs([[t('contact.title')]]) + titleBlock(t('contact.title'), t('contact.lead')) +
      (items.length ? '<div class="contact-list">' + items.join('') + '</div>' : '<p class="empty">' + t('contact.none') + '</p>') +
      '<p class="center"><a class="btn dark" href="#/inquiry">' + t('inq.title') + '</a></p></div>';
  }

  function pageNotFound() { return '<div class="wrap page">' + titleBlock(t('notFound')) + '<p class="center"><a class="btn dark" href="#/">' + t('home') + '</a></p></div>'; }

  /* ---------------- router ---------------- */
  var current = '';
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    var parts = h.split('/');
    var html, nav = 'home';
    if (parts[0] !== 'p' || parts[1] !== current.split('/')[1]) gi = 0;
    switch (parts[0]) {
      case '': html = pageHome(); break;
      case 's': html = pageSection(parts[1]); nav = parts[1]; break;
      case 'c': html = pageCategory(parts[1]); nav = C.categories[parts[1]] ? C.categories[parts[1]].section : ''; break;
      case 'p': var pp = byId(parts[1]); html = pageProduct(parts[1]); nav = pp ? C.categories[pp.cat].section : ''; break;
      case 'inquiry': html = pageInquiry(); nav = ''; break;
      case 'contact': html = pageContact(); nav = 'contact'; break;
      case 'search': html = pageSearch(parts.slice(1).join('/')); nav = ''; break;
      default: html = pageNotFound();
    }
    var same = h === current;
    current = h;
    app.innerHTML = html;
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === nav); });
    document.body.classList.remove('menu-open');
    document.body.classList.toggle('over-hero', parts[0] === '' || parts[0] === 's');
    if (!same) window.scrollTo(0, 0);
    bindPage(parts);
    var p = parts[0] === 'p' && byId(parts[1]);
    document.title = p ? L(p.name) + ' | ' + S.brand : (parts[0] === 'c' && C.categories[parts[1]] ? L(C.categories[parts[1]].name) + ' | ' + S.brand : S.brand + ' — ' + L(S.tagline));
  }
  function rerender() { var y = window.scrollY; route(); window.scrollTo(0, y); }

  /* ---------------- page bindings ---------------- */
  function bindPage(parts) {
    app.querySelectorAll('[data-filter]').forEach(function (b) { b.onclick = function () { filter = b.getAttribute('data-filter'); rerender(); }; });

    if (parts[0] === 'p') {
      var p = byId(parts[1]); if (!p) return;
      app.querySelectorAll('[data-gi]').forEach(function (b) { b.onclick = function () { gi = +b.getAttribute('data-gi'); rerender(); }; });
      app.querySelectorAll('[data-step]').forEach(function (b) { b.onclick = function () { gi = (gi + +b.getAttribute('data-step') + p.imgs.length) % p.imgs.length; rerender(); }; });
      app.querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { variant = b.getAttribute('data-v'); rerender(); }; });
      app.querySelectorAll('[data-q]').forEach(function (b) {
        b.onclick = function () { var q = document.getElementById('qty'); q.value = Math.max(1, (+q.value || 0) + 50 * +b.getAttribute('data-q')); };
      });
      document.getElementById('addBtn').onclick = function () {
        var qty = Math.max(1, +document.getElementById('qty').value || 1);
        var ex = cart.filter(function (x) { return x.id === p.id && x.variant === variant; })[0];
        if (ex) ex.qty = qty; else cart.push({ id: p.id, qty: qty, variant: variant });
        save('hk-cart', cart); updateCart(); toast(t('added') + ' ✓');
      };
    }

    if (parts[0] === 'inquiry') {
      app.querySelectorAll('[data-k]').forEach(function (el) {
        el.onchange = function () {
          var it = cart[+el.getAttribute('data-i')]; var k = el.getAttribute('data-k');
          it[k] = k === 'qty' ? Math.max(1, +el.value || 1) : el.value; save('hk-cart', cart); updateCart();
        };
      });
      app.querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = function () { cart.splice(+b.getAttribute('data-rm'), 1); save('hk-cart', cart); updateCart(); rerender(); }; });
      app.querySelectorAll('[data-f]').forEach(function (el) {
        el.oninput = function () { var f = load('hk-form', {}); f[el.getAttribute('data-f')] = el.value; save('hk-form', f); };
      });
      app.querySelectorAll('[data-send]').forEach(function (b) {
        b.onclick = function () {
          var how = b.getAttribute('data-send'), text = inquiryText();
          if (how === 'email') location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent(t('inq.subject')) + '&body=' + encodeURIComponent(text);
          else if (how === 'wa') window.open('https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
          else if (how === 'tg') { copy(text); window.open('https://t.me/' + S.telegram, '_blank', 'noopener'); }
          else if (how === 'copy') copy(text);
          else if (how === 'print') window.print();
        };
      });
    }
  }

  /* ---------------- global UI ---------------- */
  function copy(text) {
    function ok() { toast(t('inq.copied') + ' ✓'); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} ta.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
  }
  var toastT;
  function toast(msg) { var el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 2200); }
  function updateCart() {
    cart = cart.filter(function (x) { return byId(x.id); });
    var n = cart.length, el = document.getElementById('cartCount');
    el.textContent = n; el.hidden = !n;
  }
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('[data-brand]').forEach(function (el) { el.textContent = S.brand; });
    document.querySelectorAll('[data-tagline]').forEach(function (el) { el.textContent = L(S.tagline); });
    document.getElementById('langBtn').textContent = lang === 'hy' ? 'EN' : 'ՀԱՅ';
    var fc = document.getElementById('footerContact'), parts = [];
    if (S.phone) parts.push('<a href="tel:' + esc(S.phone.replace(/\s/g, '')) + '">' + esc(S.phone) + '</a>');
    if (S.email) parts.push('<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a>');
    fc.innerHTML = parts.join('<br>');
  }

  document.getElementById('langBtn').onclick = function () { lang = lang === 'hy' ? 'en' : 'hy'; save('hk-lang', lang); applyLang(); rerender(); };
  document.getElementById('menuBtn').onclick = function () { document.body.classList.toggle('menu-open'); };
  document.getElementById('searchForm').onsubmit = function (e) {
    e.preventDefault(); var q = document.getElementById('searchInput').value.trim(); if (q) location.hash = '#/search/' + encodeURIComponent(q);
  };
  document.addEventListener('keydown', function (e) {
    if (location.hash.indexOf('#/p/') !== 0 || /input|textarea|select/i.test(e.target.tagName)) return;
    var b = e.key === 'ArrowRight' ? app.querySelector('.nav.next') : e.key === 'ArrowLeft' ? app.querySelector('.nav.prev') : null;
    if (b) b.click();
  });
  window.addEventListener('hashchange', route);
  applyLang(); updateCart(); route();
})();
