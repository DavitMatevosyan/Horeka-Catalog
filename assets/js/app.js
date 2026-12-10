(function () {
  'use strict';
  var C = window.CATALOG, S = window.SITE;
  var app = document.getElementById('app');

  /* ---------------- storage helpers ---------------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  var lang = load('hk-lang', S.defaultLang || 'hy');
  var brand = load('hk-brand', { name: 'Orion Hotel', sub: '', year: '2021', style: 'laurel', color: '#b08d57', img: '', mode: 'logo' });
  var pos = load('hk-pos', {});
  var cart = load('hk-cart', []);

  /* ---------------- i18n ---------------- */
  var T = {
    hy: {
      'nav.home': 'ԳԼԽԱՎՈՐ', 'nav.hotel': 'ՀՅՈՒՐԱՆՈՑ', 'nav.restaurant': 'ՌԵՍՏՈՐԱՆ', 'nav.brand': 'ԻՄ ԼՈԳՈՆ', 'nav.contact': 'ԿԱՊ',
      'search.ph': 'Որոնել…', 'footer.note': 'Լուսանկարները արտադրողների նմուշներից են։ Լոգոյի տեղադրումը նախնական դիտում է։',
      'home.kicker': 'ԿԱՏԱԼՈԳ 2026', 'home.title': 'Ամեն ինչ հյուրանոցի և ռեստորանի համար՝ ձեր լոգոյով',
      'home.lead': 'Ամենիթիներ, սպիտակեղեն, խալաթներ, սպասք և բաժակներ՝ անմիջապես արտադրողից։ Ընտրեք ապրանքը, տեսեք ձեր լոգոն դրա վրա և ուղարկեք հարցում։',
      'home.ctaHotel': 'Հյուրանոցի կատալոգ', 'home.ctaRest': 'Ռեստորանի կատալոգ',
      'home.brandTitle': 'Տեսեք ձեր լոգոն ապրանքների վրա',
      'home.brandLead': 'Գրեք ձեր հյուրանոցի անունը կամ վերբեռնեք լոգոն, և այն կհայտնվի սրբիչների, խալաթների, հողաթափերի և ամենիթիների վրա։',
      'home.brandCta': 'Փորձել հիմա', 'home.cats': 'Կատեգորիաներ', 'home.how': 'Ինչպես է աշխատում',
      'how1t': 'Ընտրեք ապրանքները', 'how1': 'Ավելացրեք դրանք հարցման ցանկին՝ նշելով քանակը։',
      'how2t': 'Ավելացրեք ձեր լոգոն', 'how2': 'Ասեղնագործություն, դաջում, տպագրություն կամ լազերային փորագրություն։',
      'how3t': 'Ստացեք առաջարկ', 'how3': 'Կուղարկենք գինը, նմուշները և առաքման ժամկետը։',
      'products': 'ապրանք', 'viewAll': 'Դիտել բոլորը', 'moq': 'Նվազ. պատվեր', 'onRequest': 'Ըստ պատվերի', 'priceReq': 'Գինը՝ ըստ քանակի',
      'details': 'ՄԱՆՐԱՄԱՍՆԵՐ', 'material': 'ՆՅՈՒԹ', 'size': 'ՉԱՓՍ', 'weight': 'ՔԱՇ', 'custom': 'ԱՆՀԱՏԱԿԱՆԱՑՈՒՄ', 'moqCap': 'ՆՎԱԶ. ՊԱՏՎԵՐ', 'care': 'ԽՆԱՄՔ',
      'includes': 'Հավաքածուի մեջ', 'withLogo': 'Ձեր լոգոյով', 'plain': 'Առանց լոգոյի', 'addInq': 'ԱՎԵԼԱՑՆԵԼ ՀԱՐՑՄԱՆԸ', 'added': 'Ավելացվեց հարցման ցանկին',
      'badge.branded': 'Լոգոյով', 'badge.plain': 'Առանց լոգոյի', 'badge.eco': 'Էկո', 'filter.all': 'Բոլորը',
      'dragHint': 'Քաշեք լոգոն՝ տեղը փոխելու համար', 'logo.name': 'Հյուրանոցի անուն', 'logo.sub': 'Ենթագիր', 'logo.year': 'Հիմնադրման տարի',
      'logo.style': 'Ոճ', 'logo.color': 'Գույն', 'logo.size': 'Չափ', 'logo.upload': 'Վերբեռնել ձեր լոգոն (PNG / SVG)', 'logo.remove': 'Հեռացնել լոգոն',
      'st.laurel': 'Դափնեպսակ', 'st.mountain': 'Լեռներ', 'st.monogram': 'Մոնոգրամ', 'st.wordmark': 'Միայն անուն',
      'brand.title': 'Ձեր լոգոն մեր ապրանքների վրա', 'brand.lead': 'Կարգավորումները պահպանվում են այս բրաուզերում և կիրառվում են բոլոր ապրանքների էջերում։ Սեղմեք ապրանքի վրա՝ լոգոն տեղափոխելու համար։',
      'inq.title': 'Հարցման ցանկ', 'inq.empty': 'Ցանկը դատարկ է։ Ավելացրեք ապրանքներ կատալոգից։', 'inq.qty': 'Քանակ', 'inq.variant': 'Տարբերակ', 'inq.remove': 'Հեռացնել',
      'inq.hotel': 'Հյուրանոց / ռեստորան', 'inq.person': 'Կոնտակտային անձ', 'inq.phone': 'Հեռախոս', 'inq.note': 'Մեկնաբանություն',
      'inq.email': 'Ուղարկել էլ. փոստով', 'inq.wa': 'Ուղարկել WhatsApp-ով', 'inq.tg': 'Բացել Telegram-ը', 'inq.copy': 'Պատճենել տեքստը', 'inq.print': 'Տպել / PDF',
      'inq.copied': 'Պատճենվեց', 'inq.subject': 'Հարցում կատալոգից', 'inq.send': 'Ուղարկել հարցումը', 'inq.items': 'Ապրանքներ',
      'contact.title': 'Կապ', 'contact.lead': 'Պատրաստ ենք ուղարկել նմուշներ և անհատական առաջարկ ձեր հյուրանոցի կամ ռեստորանի համար։',
      'contact.none': 'Կոնտակտային տվյալները շուտով կավելացվեն։ Մինչ այդ կարող եք կազմել հարցման ցանկը և պատճենել այն։',
      'notFound': 'Էջը չի գտնվել', 'search.title': 'Որոնման արդյունքներ', 'search.none': 'Ոչինչ չի գտնվել', 'related': 'Նմանատիպ ապրանքներ',
      'u.pcs': 'հատ', 'u.pairs': 'զույգ', 'u.sets': 'հավաքածու', 'code': 'Կոդ', 'home': 'Գլխավոր', 'print': 'Տպել'
    },
    en: {
      'nav.home': 'HOME', 'nav.hotel': 'HOTEL', 'nav.restaurant': 'RESTAURANT', 'nav.brand': 'MY LOGO', 'nav.contact': 'CONTACT',
      'search.ph': 'Search…', 'footer.note': 'Photos are manufacturer samples. Logo placement is a preview.',
      'home.kicker': 'CATALOG 2026', 'home.title': 'Everything for your hotel and restaurant — with your logo',
      'home.lead': 'Amenities, linens, robes, dinnerware and glassware direct from manufacturers. Pick a product, preview your logo on it and send a request.',
      'home.ctaHotel': 'Hotel catalog', 'home.ctaRest': 'Restaurant catalog',
      'home.brandTitle': 'See your logo on the products',
      'home.brandLead': 'Type your hotel name or upload your logo and it appears on towels, robes, slippers and amenities.',
      'home.brandCta': 'Try it now', 'home.cats': 'Categories', 'home.how': 'How it works',
      'how1t': 'Choose products', 'how1': 'Add them to your request list with quantities.',
      'how2t': 'Add your logo', 'how2': 'Embroidery, embossing, printing or laser engraving.',
      'how3t': 'Get a quote', 'how3': 'We send pricing, samples and delivery time.',
      'products': 'products', 'viewAll': 'View all', 'moq': 'Min. order', 'onRequest': 'On request', 'priceReq': 'Price on request',
      'details': 'DETAILS', 'material': 'MATERIAL', 'size': 'SIZE', 'weight': 'WEIGHT', 'custom': 'CUSTOMIZATION', 'moqCap': 'MIN. ORDER', 'care': 'CARE',
      'includes': 'Set includes', 'withLogo': 'With your logo', 'plain': 'Unmarked', 'addInq': 'ADD TO REQUEST', 'added': 'Added to your request',
      'badge.branded': 'Logo', 'badge.plain': 'Unmarked', 'badge.eco': 'Eco', 'filter.all': 'All',
      'dragHint': 'Drag the logo to move it', 'logo.name': 'Hotel name', 'logo.sub': 'Subtitle', 'logo.year': 'Est. year',
      'logo.style': 'Style', 'logo.color': 'Colour', 'logo.size': 'Size', 'logo.upload': 'Upload your logo (PNG / SVG)', 'logo.remove': 'Remove logo',
      'st.laurel': 'Laurel', 'st.mountain': 'Mountains', 'st.monogram': 'Monogram', 'st.wordmark': 'Name only',
      'brand.title': 'Your logo on our products', 'brand.lead': 'Settings are saved in this browser and applied on every product page. Open a product to move the logo.',
      'inq.title': 'Request list', 'inq.empty': 'Your list is empty. Add products from the catalog.', 'inq.qty': 'Qty', 'inq.variant': 'Option', 'inq.remove': 'Remove',
      'inq.hotel': 'Hotel / restaurant', 'inq.person': 'Contact person', 'inq.phone': 'Phone', 'inq.note': 'Notes',
      'inq.email': 'Send by email', 'inq.wa': 'Send via WhatsApp', 'inq.tg': 'Open Telegram', 'inq.copy': 'Copy text', 'inq.print': 'Print / PDF',
      'inq.copied': 'Copied', 'inq.subject': 'Catalog request', 'inq.send': 'Send the request', 'inq.items': 'Items',
      'contact.title': 'Contact', 'contact.lead': 'We are ready to send samples and a tailored offer for your hotel or restaurant.',
      'contact.none': 'Contact details coming soon. Meanwhile you can build your request list and copy it.',
      'notFound': 'Page not found', 'search.title': 'Search results', 'search.none': 'Nothing found', 'related': 'Similar products',
      'u.pcs': 'pcs', 'u.pairs': 'pairs', 'u.sets': 'sets', 'code': 'Code', 'home': 'Home', 'print': 'Print'
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function L(o) { return o ? (o[lang] || o.en || o.hy || '') : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function moqText(p) { return p.moq ? fmt(p.moq.n) + ' ' + t('u.' + p.moq.u) : t('onRequest'); }
  function priceText(p) { return p.price ? fmt(p.price) + ' ' + S.currency : t('priceReq'); }
  function img(p, i) { return 'assets/img/' + p.id + '/' + p.imgs[i || 0] + '.webp'; }
  function byId(id) { for (var i = 0; i < C.products.length; i++) if (C.products[i].id === id) return C.products[i]; return null; }
  function inCat(cat) { return C.products.filter(function (p) { return p.cat === cat; }); }

  /* ---------------- icons ---------------- */
  var I = {
    material: '<svg viewBox="0 0 32 32"><path d="M16 27c-5 0-9-3.4-9-8 0-3.6 2.6-6.3 5.6-7.1C13 8.6 14.3 6 16 6s3 2.6 3.4 5.9c3 .8 5.6 3.5 5.6 7.1 0 4.6-4 8-9 8Z"/><path d="M16 27V16M12 20l4-4 4 4"/></svg>',
    size: '<svg viewBox="0 0 32 32"><path d="M6 13V6h7M26 13V6h-7M6 19v7h7M26 19v7h-7M6 6l7 7M26 6l-7 7M6 26l7-7M26 26l-7-7"/></svg>',
    weight: '<svg viewBox="0 0 32 32"><path d="M8 27h16l-2.5-14h-11Z"/><circle cx="16" cy="9" r="3"/></svg>',
    custom: '<svg viewBox="0 0 32 32"><path d="M24 5 9 20M24 5l3 3-15 15M9 20l-3 7 7-3"/><path d="M5 9c3-3 7 2 10-1M18 27c3 0 4-4 8-3"/></svg>',
    moq: '<svg viewBox="0 0 32 32"><path d="m16 4 11 6v12l-11 6-11-6V10Z"/><path d="m5 10 11 6 11-6M16 16v12"/></svg>',
    care: '<svg viewBox="0 0 32 32"><path d="M4 9h24l-2.5 16h-19Z"/><path d="M4 9c2 2 4 2 6 0s4-2 6 0 4 2 6 0 4-2 6 0"/><text x="16" y="21" font-size="7" text-anchor="middle" stroke="none" fill="currentColor" font-family="Montserrat,Arial">40°</text></svg>',
    includes: '<svg viewBox="0 0 32 32"><rect x="5" y="9" width="22" height="17" rx="1.5"/><path d="M5 14h22M12 9V5h8v4"/></svg>'
  };

  /* ---------------- logo overlay ---------------- */
  function logoMarkup() {
    if (brand.img) return '<img src="' + esc(brand.img) + '" alt="logo">';
    return window.makeLogoSVG({ name: brand.name, sub: brand.sub, year: brand.year, style: brand.style, color: brand.color });
  }
  function spotFor(p) {
    var d = p.spot || (C.categories[p.cat].section === 'restaurant' ? { x: 50, y: 50, w: 16 } : { x: 50, y: 50, w: 24 });
    var s = pos[p.id];
    return { x: s ? s.x : d.x, y: s ? s.y : d.y, w: s && s.w ? s.w : d.w };
  }
  function overlayHTML(p, drag) {
    var s = spotFor(p);
    var light = (/^#f|^#e|^#d/i.test(brand.color) && !brand.img) || p.dark || C.categories[p.cat].section === 'restaurant';
    return '<div class="logo-ov' + (drag ? ' drag' : '') + (light ? ' light' : '') + '" data-pid="' + p.id + '" style="left:' + s.x + '%;top:' + s.y + '%;width:' + s.w + '%">' + logoMarkup() + '</div>';
  }
  function enableDrag(stage, p) {
    var ov = stage.querySelector('.logo-ov');
    if (!ov) return;
    var dragging = false;
    ov.addEventListener('pointerdown', function (e) { dragging = true; ov.setPointerCapture(e.pointerId); ov.classList.add('active'); e.preventDefault(); });
    ov.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var r = stage.getBoundingClientRect();
      var x = Math.min(95, Math.max(5, (e.clientX - r.left) / r.width * 100));
      var y = Math.min(95, Math.max(5, (e.clientY - r.top) / r.height * 100));
      ov.style.left = x + '%'; ov.style.top = y + '%';
      var s = spotFor(p); pos[p.id] = { x: +x.toFixed(1), y: +y.toFixed(1), w: s.w };
    });
    function end() { if (dragging) { dragging = false; ov.classList.remove('active'); save('hk-pos', pos); } }
    ov.addEventListener('pointerup', end); ov.addEventListener('pointercancel', end);
  }

  /* ---------------- shared bits ---------------- */
  function badges(p) {
    var b = '';
    if (p.branded) b += '<span class="badge gold">' + t('badge.branded') + '</span>';
    if (p.plain) b += '<span class="badge">' + t('badge.plain') + '</span>';
    if (p.eco) b += '<span class="badge green">' + t('badge.eco') + '</span>';
    return '<div class="badges">' + b + '</div>';
  }
  function card(p, withLogo) {
    return '<a class="card" href="#/p/' + p.id + '">' +
      '<div class="card-img">' + '<img loading="lazy" src="' + img(p) + '" alt="' + esc(L(p.name)) + '">' + (withLogo && p.branded ? overlayHTML(p, false) : '') + '</div>' +
      '<div class="card-body"><span class="code">' + p.code + '</span><h3>' + esc(L(p.name)) + '</h3>' +
      '<p class="meta">' + t('moq') + ': <b>' + moqText(p) + '</b></p>' + badges(p) + '</div></a>';
  }
  function grid(list, withLogo) { return '<div class="grid">' + list.map(function (p) { return card(p, withLogo); }).join('') + '</div>'; }
  function crumbs(items) {
    return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">' + t('home') + '</a>' + items.map(function (i) {
      return '<span>/</span>' + (i[1] ? '<a href="' + i[1] + '">' + esc(i[0]) + '</a>' : '<b>' + esc(i[0]) + '</b>');
    }).join('') + '</nav>';
  }
  function titleBlock(title, lead) {
    return '<div class="title-block"><h1>' + esc(title) + '</h1><span class="rule"></span>' + (lead ? '<p>' + esc(lead) + '</p>' : '') + '</div>';
  }
  function sectionOf(id) { for (var i = 0; i < C.sections.length; i++) if (C.sections[i].id === id) return C.sections[i]; return null; }

  /* ---------------- pages ---------------- */
  function pageHome() {
    var demo = ['jr-600gsm-towels', 'jr-logo-robe', 'aplus-logo-slippers', 'aplus-luxury-kit'].map(byId);
    var allCats = Object.keys(C.categories);
    return '' +
      '<section class="hero"><div class="hero-bg" style="background-image:url(assets/img/jr-bedding-set/1.webp)"></div>' +
      '<div class="wrap hero-in"><span class="kicker">' + t('home.kicker') + '</span><h1>' + t('home.title') + '</h1><p>' + t('home.lead') + '</p>' +
      '<div class="hero-ctas"><a class="btn dark" href="#/s/hotel">' + t('home.ctaHotel') + '</a><a class="btn ghost" href="#/s/restaurant">' + t('home.ctaRest') + '</a></div></div></section>' +

      '<section class="wrap split">' + C.sections.map(function (s) {
        var cover = s.id === 'hotel' ? 'chifang-duvet-set/2' : 'rollin-nordic/1';
        var n = C.products.filter(function (p) { return C.categories[p.cat].section === s.id; }).length;
        return '<a class="split-card" href="#/s/' + s.id + '"><img loading="lazy" src="assets/img/' + cover + '.webp" alt=""><div><h2>' + esc(L(s.name)) + '</h2><p>' + esc(L(s.lead)) +
          '</p><span class="more">' + n + ' ' + t('products') + ' →</span></div></a>';
      }).join('') + '</section>' +

      '<section class="band"><div class="wrap band-in"><div class="band-text"><span class="kicker">' + t('nav.brand') + '</span><h2>' + t('home.brandTitle') + '</h2><p>' + t('home.brandLead') +
      '</p><a class="btn gold" href="#/brand">' + t('home.brandCta') + '</a></div><div class="band-grid">' + demo.map(function (p) {
        return '<a href="#/p/' + p.id + '" class="mini"><img loading="lazy" src="' + img(p) + '" alt="' + esc(L(p.name)) + '">' + overlayHTML(p, false) + '</a>';
      }).join('') + '</div></div></section>' +

      '<section class="wrap"><h2 class="h2c">' + t('home.cats') + '</h2><span class="rule c"></span><div class="cats">' + allCats.map(function (k) {
        var c = C.categories[k];
        return '<a class="cat" href="#/c/' + k + '"><img loading="lazy" src="assets/img/' + c.cover + '.webp" alt=""><span>' + esc(L(c.name)) + '<small>' + inCat(k).length + ' ' + t('products') + '</small></span></a>';
      }).join('') + '</div></section>' +

      '<section class="wrap how"><h2 class="h2c">' + t('home.how') + '</h2><span class="rule c"></span><div class="steps">' + [1, 2, 3].map(function (i) {
        return '<div class="step"><span class="num">0' + i + '</span><h3>' + t('how' + i + 't') + '</h3><p>' + t('how' + i) + '</p></div>';
      }).join('') + '</div></section>';
  }

  function pageSection(id) {
    var s = sectionOf(id); if (!s) return pageNotFound();
    return '<div class="wrap page">' + crumbs([[L(s.name)]]) + titleBlock(L(s.name), L(s.lead)) +
      s.cats.map(function (k) {
        var c = C.categories[k], list = inCat(k);
        return '<section class="cat-block"><div class="cat-head"><h2>' + esc(L(c.name)) + '</h2><a href="#/c/' + k + '">' + t('viewAll') + ' (' + list.length + ') →</a></div><p class="muted">' + esc(L(c.lead)) + '</p>' + grid(list.slice(0, 4)) + '</section>';
      }).join('') + '</div>';
  }

  var filter = 'all';
  function pageCategory(k) {
    var c = C.categories[k]; if (!c) return pageNotFound();
    var s = sectionOf(c.section);
    var list = inCat(k).filter(function (p) { return filter === 'all' || (filter === 'branded' && p.branded) || (filter === 'plain' && p.plain) || (filter === 'eco' && p.eco); });
    var chips = ['all', 'branded', 'plain', 'eco'].map(function (f) {
      return '<button type="button" class="chip' + (filter === f ? ' on' : '') + '" data-filter="' + f + '">' + t(f === 'all' ? 'filter.all' : 'badge.' + f) + '</button>';
    }).join('');
    var tabs = s.cats.map(function (x) { return '<a class="tab' + (x === k ? ' on' : '') + '" href="#/c/' + x + '">' + esc(L(C.categories[x].name)) + '</a>'; }).join('');
    return '<div class="wrap page">' + crumbs([[L(s.name), '#/s/' + s.id], [L(c.name)]]) + titleBlock(L(c.name), L(c.lead)) +
      '<div class="tabs">' + tabs + '</div><div class="chips">' + chips + '</div>' + (list.length ? grid(list) : '<p class="empty">' + t('search.none') + '</p>') + '</div>';
  }

  function pageSearch(q) {
    var n = q.toLowerCase();
    var list = C.products.filter(function (p) {
      return [p.code, p.name.hy, p.name.en, p.desc.hy, p.desc.en, L(C.categories[p.cat].name)].join(' ').toLowerCase().indexOf(n) >= 0;
    });
    return '<div class="wrap page">' + titleBlock(t('search.title'), '“' + q + '” — ' + list.length) + (list.length ? grid(list) : '<p class="empty">' + t('search.none') + '</p>') + '</div>';
  }

  var gi = 0;
  function pageProduct(id) {
    var p = byId(id); if (!p) return pageNotFound();
    var c = C.categories[p.cat], s = sectionOf(c.section);
    if (gi >= p.imgs.length) gi = 0;
    var mode = p.branded ? (p.plain ? brand.mode : 'logo') : 'plain';
    var specs = [
      ['material', p.material], ['size', p.size], ['weight', p.weight], ['custom', p.custom], ['care', p.care]
    ].filter(function (x) { return x[1]; });
    specs.push(['moqCap', { hy: moqText(p), en: moqText(p) }]);
    var related = inCat(p.cat).filter(function (x) { return x.id !== p.id; }).slice(0, 4);
    var thumbs = p.imgs.map(function (n, i) {
      return '<button type="button" class="thumb' + (i === gi ? ' on' : '') + '" data-gi="' + i + '"><img src="' + img(p, i) + '" alt=""></button>';
    }).join('');
    var styles = ['laurel', 'mountain', 'monogram', 'wordmark'];
    var colors = ['#b08d57', '#1f2a44', '#1d1d1f', '#7a5230', '#8a8f98', '#ffffff'];

    return '<div class="wrap page product">' + crumbs([[L(s.name), '#/s/' + s.id], [L(c.name), '#/c/' + p.cat], [p.code]]) +
      '<div class="title-block"><h1 class="caps">' + esc(L(p.name)) + '</h1><span class="rule"></span></div>' +
      '<div class="pv">' +
        '<div class="thumbs">' + thumbs + '</div>' +
        '<div class="stage-wrap"><div class="stage" id="stage"><img src="' + img(p, gi) + '" alt="' + esc(L(p.name)) + '">' + (mode === 'logo' ? overlayHTML(p, true) : '') + '</div>' +
          (mode === 'logo' ? '<p class="hint">↔ ' + t('dragHint') + '</p>' : '') + '</div>' +
        (p.branded ? '<aside class="studio">' +
          (p.plain ? '<div class="seg"><button type="button" data-mode="logo" class="' + (mode === 'logo' ? 'on' : '') + '">' + t('withLogo') + '</button><button type="button" data-mode="plain" class="' + (mode === 'plain' ? 'on' : '') + '">' + t('plain') + '</button></div>' : '') +
          (mode === 'logo' ? studioControls(styles, colors, p) : '<p class="muted small">' + esc(L(p.desc)) + '</p>') +
        '</aside>' : '') +
      '</div>' +

      '<section class="details"><h2>' + t('details') + '</h2><span class="rule wide"></span><div class="specs">' + specs.map(function (x) {
        return '<div class="spec"><span class="ic">' + I[x[0] === 'moqCap' ? 'moq' : x[0]] + '</span><div><b>' + t(x[0]) + ':</b><span>' + esc(L(x[1])) + '</span></div></div>';
      }).join('') + '</div>' +
      (p.includes ? '<div class="includes"><span class="ic">' + I.includes + '</span><div><b>' + t('includes') + ':</b> ' + esc(L(p.includes)) + '</div></div>' : '') +
      '<div class="buy"><p class="desc">' + esc(L(p.desc)) + '</p><span class="price">' + priceText(p) + '</span>' +
      '<div class="qty"><button type="button" data-q="-1" aria-label="-">−</button><input id="qty" type="number" min="1" value="' + (p.moq ? p.moq.n : 100) + '" aria-label="' + t('inq.qty') + '"><button type="button" data-q="1" aria-label="+">+</button></div>' +
      '<button class="btn dark" id="addBtn" type="button">' + t('addInq') + '</button>' +
      '<p class="pid">' + t('code') + ': ' + p.code + (p.size ? '<br>' + esc(L(p.size)) : '') + '</p></div></section>' +

      (related.length ? '<section class="related"><h2 class="h2c">' + t('related') + '</h2><span class="rule c"></span>' + grid(related) + '</section>' : '') +
      '</div>';
  }

  function studioControls(styles, colors, p) {
    var s = p ? spotFor(p) : null;
    return '<div class="ctrl"><label>' + t('logo.name') + '<input id="bName" type="text" maxlength="28" value="' + esc(brand.name) + '"' + (brand.img ? ' disabled' : '') + '></label>' +
      '<div class="row2"><label>' + t('logo.sub') + '<input id="bSub" type="text" maxlength="28" value="' + esc(brand.sub) + '"' + (brand.img ? ' disabled' : '') + '></label>' +
      '<label>' + t('logo.year') + '<input id="bYear" type="text" maxlength="4" inputmode="numeric" value="' + esc(brand.year) + '"' + (brand.img ? ' disabled' : '') + '></label></div>' +
      '<div class="lbl">' + t('logo.style') + '</div><div class="styles">' + styles.map(function (st) {
        return '<button type="button" class="st' + (brand.style === st ? ' on' : '') + '" data-style="' + st + '"' + (brand.img ? ' disabled' : '') + '>' +
          window.makeLogoSVG({ name: brand.name || 'Hotel', year: '', style: st, color: '#1d1d1f' }) + '<span>' + t('st.' + st) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="lbl">' + t('logo.color') + '</div><div class="colors">' + colors.map(function (col) {
        return '<button type="button" class="sw' + (brand.color === col ? ' on' : '') + '" data-color="' + col + '" style="background:' + col + '" aria-label="' + col + '"' + (brand.img ? ' disabled' : '') + '></button>';
      }).join('') + '</div>' +
      (p ? '<label class="lbl">' + t('logo.size') + '<input id="bSize" type="range" min="10" max="60" value="' + s.w + '"></label>' : '') +
      '<label class="upload">' + t('logo.upload') + '<input id="bFile" type="file" accept="image/png,image/svg+xml,image/webp,image/jpeg"></label>' +
      (brand.img ? '<button type="button" class="link" id="bRemove">' + t('logo.remove') + '</button>' : '') + '</div>';
  }

  function pageBrand() {
    var styles = ['laurel', 'mountain', 'monogram', 'wordmark'];
    var colors = ['#b08d57', '#1f2a44', '#1d1d1f', '#7a5230', '#8a8f98', '#ffffff'];
    var list = C.products.filter(function (p) { return p.branded && C.categories[p.cat].section === 'hotel'; });
    return '<div class="wrap page">' + crumbs([[t('nav.brand')]]) + titleBlock(t('brand.title'), t('brand.lead')) +
      '<div class="brand-layout"><aside class="studio sticky"><div class="logo-preview">' + logoMarkup() + '</div>' + studioControls(styles, colors, null) + '</aside>' +
      '<div>' + grid(list, true) + '</div></div></div>';
  }

  function pageInquiry() {
    var rows = cart.map(function (it, i) {
      var p = byId(it.id); if (!p) return '';
      return '<div class="inq-row"><img src="' + img(p) + '" alt=""><div class="inq-name"><span class="code">' + p.code + '</span><a href="#/p/' + p.id + '">' + esc(L(p.name)) + '</a><small>' + t('moq') + ': ' + moqText(p) + '</small></div>' +
        '<label class="inq-var">' + t('inq.variant') + '<select data-i="' + i + '" data-k="variant">' +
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
      (cart.length ? '<div class="inq">' + rows + '</div>' +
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
      lines.push((i + 1) + '. ' + p.code + ' ' + L(p.name) + ' — ' + fmt(it.qty) + (p.moq ? ' ' + t('u.' + p.moq.u) : '') + ' — ' + (it.variant === 'logo' ? t('withLogo') : t('plain')));
    });
    lines.push('');
    if (f.hotel) lines.push(t('inq.hotel') + ': ' + f.hotel);
    if (f.person) lines.push(t('inq.person') + ': ' + f.person);
    if (f.phone) lines.push(t('inq.phone') + ': ' + f.phone);
    if (f.note) lines.push(t('inq.note') + ': ' + f.note);
    if (cart.some(function (x) { return x.variant === 'logo'; }) && !brand.img) lines.push('Logo: ' + brand.name + (brand.year ? ' (est. ' + brand.year + ')' : ''));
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
    if (parts[0] !== 'c') filter = filter; // keep filter across categories
    switch (parts[0]) {
      case '': html = pageHome(); break;
      case 's': html = pageSection(parts[1]); nav = parts[1]; break;
      case 'c': html = pageCategory(parts[1]); nav = C.categories[parts[1]] ? C.categories[parts[1]].section : ''; break;
      case 'p': var pp = byId(parts[1]); html = pageProduct(parts[1]); nav = pp ? C.categories[pp.cat].section : ''; break;
      case 'brand': html = pageBrand(); nav = 'brand'; break;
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
    if (!same) window.scrollTo(0, 0);
    bindPage(parts);
    updateTitle(parts);
  }
  function rerender() { var y = window.scrollY; route(); window.scrollTo(0, y); }

  function updateTitle(parts) {
    var base = S.brand + ' — ' + L(S.tagline);
    var p = parts[0] === 'p' && byId(parts[1]);
    document.title = p ? L(p.name) + ' | ' + S.brand : (parts[0] === 'c' && C.categories[parts[1]] ? L(C.categories[parts[1]].name) + ' | ' + S.brand : base);
  }

  /* ---------------- page bindings ---------------- */
  function bindPage(parts) {
    app.querySelectorAll('[data-filter]').forEach(function (b) { b.onclick = function () { filter = b.getAttribute('data-filter'); rerender(); }; });

    if (parts[0] === 'p') {
      var p = byId(parts[1]); if (!p) return;
      var stage = document.getElementById('stage');
      if (stage) enableDrag(stage, p);
      app.querySelectorAll('[data-gi]').forEach(function (b) { b.onclick = function () { gi = +b.getAttribute('data-gi'); rerender(); }; });
      app.querySelectorAll('[data-mode]').forEach(function (b) { b.onclick = function () { brand.mode = b.getAttribute('data-mode'); save('hk-brand', brand); rerender(); }; });
      app.querySelectorAll('[data-q]').forEach(function (b) {
        b.onclick = function () {
          var q = document.getElementById('qty'); var step = p.moq && p.moq.n >= 1000 ? 500 : (p.moq && p.moq.n >= 100 ? 50 : 10);
          q.value = Math.max(1, (+q.value || 0) + step * +b.getAttribute('data-q'));
        };
      });
      document.getElementById('addBtn').onclick = function () {
        var qty = Math.max(1, +document.getElementById('qty').value || 1);
        var variant = p.branded ? (p.plain ? brand.mode : 'logo') : 'plain';
        var ex = cart.filter(function (x) { return x.id === p.id && x.variant === variant; })[0];
        if (ex) ex.qty = qty; else cart.push({ id: p.id, qty: qty, variant: variant });
        save('hk-cart', cart); updateCart(); toast(t('added') + ' ✓');
      };
      var sz = document.getElementById('bSize');
      if (sz) sz.oninput = function () {
        var s = spotFor(p); pos[p.id] = { x: s.x, y: s.y, w: +sz.value }; save('hk-pos', pos);
        var ov = stage.querySelector('.logo-ov'); if (ov) ov.style.width = sz.value + '%';
      };
    }
    bindStudio();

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

  function bindStudio() {
    function upd(k, v) { brand[k] = v; save('hk-brand', brand); }
    var timer;
    function soft() { clearTimeout(timer); timer = setTimeout(refreshLogos, 60); }
    [['bName', 'name'], ['bSub', 'sub'], ['bYear', 'year']].forEach(function (x) {
      var el = document.getElementById(x[0]); if (el) el.oninput = function () { upd(x[1], el.value); soft(); };
    });
    app.querySelectorAll('[data-style]').forEach(function (b) { b.onclick = function () { upd('style', b.getAttribute('data-style')); rerender(); }; });
    app.querySelectorAll('[data-color]').forEach(function (b) { b.onclick = function () { upd('color', b.getAttribute('data-color')); rerender(); }; });
    var file = document.getElementById('bFile');
    if (file) file.onchange = function () {
      var f = file.files[0]; if (!f) return;
      if (f.size > 1.5 * 1024 * 1024) { toast('Max 1.5 MB'); return; }
      var r = new FileReader();
      r.onload = function () { brand.img = r.result; brand.mode = 'logo'; if (!save('hk-brand', brand)) toast('Logo too large to remember; shown for this visit only'); rerender(); };
      r.readAsDataURL(f);
    };
    var rm = document.getElementById('bRemove');
    if (rm) rm.onclick = function () { upd('img', ''); rerender(); };
  }
  function refreshLogos() {
    var m = logoMarkup();
    app.querySelectorAll('.logo-ov, .logo-preview').forEach(function (el) { el.innerHTML = m; });
    app.querySelectorAll('.st[data-style]').forEach(function (b) {
      var st = b.getAttribute('data-style');
      b.innerHTML = window.makeLogoSVG({ name: brand.name || 'Hotel', year: '', style: st, color: '#1d1d1f' }) + '<span>' + t('st.' + st) + '</span>';
    });
  }

  /* ---------------- global UI ---------------- */
  function copy(text) {
    function ok() { toast(t('inq.copied') + ' ✓'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} ta.remove(); }
  }
  var toastT;
  function toast(msg) { var el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 2200); }
  function updateCart() {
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
  window.addEventListener('hashchange', route);
  applyLang(); updateCart(); route();
})();
