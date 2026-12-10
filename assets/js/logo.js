/* Generates a hotel/restaurant logo as inline SVG for the "your logo" preview. */
(function () {
  var uid = 0;
  function esc(s) {
    return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function rad(d) { return d * Math.PI / 180; }

  function laurel(cx, cy, r, color) {
    var out = '';
    [-1, 1].forEach(function (side) {
      // stem
      var a0 = side < 0 ? 105 : 75, a1 = side < 0 ? 235 : -55;
      var p0 = [cx + r * Math.cos(rad(a0)), cy + r * Math.sin(rad(a0))];
      var p1 = [cx + r * Math.cos(rad(a1)), cy + r * Math.sin(rad(a1))];
      out += '<path d="M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 0 ' + (side < 0 ? 1 : 0) + ' ' +
        p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="1.6"/>';
      var n = 9;
      for (var i = 0; i < n; i++) {
        var t = i / (n - 1);
        var a = a0 + (a1 - a0) * t;
        var px = cx + r * Math.cos(rad(a)), py = cy + r * Math.sin(rad(a));
        var tang = a + (side < 0 ? 90 : -90);
        [-1, 1].forEach(function (k) {
          var off = 6.5;
          var ox = px + Math.cos(rad(a)) * off * k, oy = py + Math.sin(rad(a)) * off * k;
          var rot = tang + 35 * k * (side < 0 ? 1 : -1) + 180;
          var s = 1 - t * 0.35;
          out += '<ellipse cx="' + ox.toFixed(1) + '" cy="' + oy.toFixed(1) + '" rx="' + (7.5 * s).toFixed(1) + '" ry="' + (3.2 * s).toFixed(1) +
            '" transform="rotate(' + rot.toFixed(1) + ' ' + ox.toFixed(1) + ' ' + oy.toFixed(1) + ')" fill="' + color + '"/>';
        });
      }
    });
    return out;
  }

  function mountains(cx, cy, r, color, id) {
    var s = '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 4) + '"/></clipPath></defs>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="2.2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 4) + '" fill="none" stroke="' + color + '" stroke-width=".8"/>';
    s += '<g clip-path="url(#' + id + ')" fill="' + color + '">';
    s += '<path d="M' + (cx - 60) + ' ' + (cy + 20) + ' L' + (cx - 22) + ' ' + (cy - 22) + ' L' + (cx - 10) + ' ' + (cy - 8) + ' L' + (cx + 8) + ' ' + (cy - 34) +
      ' L' + (cx + 60) + ' ' + (cy + 20) + ' Z" opacity=".9"/>';
    s += '<path d="M' + (cx + 8) + ' ' + (cy - 34) + ' L' + (cx + 1) + ' ' + (cy - 22) + ' L' + (cx + 8) + ' ' + (cy - 25) + ' L' + (cx + 14) + ' ' + (cy - 20) +
      ' Z" fill="#fff" opacity=".85"/>';
    for (var i = -6; i <= 6; i++) {
      var x = cx + i * 8.5, h = 18 + ((i * 7 + 13) % 5) * 3, b = cy + r;
      s += '<path d="M' + x + ' ' + (b - 14 - h) + ' L' + (x - 6) + ' ' + (b - 14) + ' L' + (x + 6) + ' ' + (b - 14) + ' Z"/>';
      s += '<rect x="' + (x - 1) + '" y="' + (b - 14) + '" width="2" height="4"/>';
    }
    s += '<rect x="' + (cx - r) + '" y="' + (cy + r - 12) + '" width="' + (2 * r) + '" height="14"/>';
    s += '</g>';
    return s;
  }

  window.makeLogoSVG = function (o) {
    o = o || {};
    var color = o.color || '#b08d57';
    var name = (o.name || 'HOTEL').trim() || 'HOTEL';
    var initial = (o.initial || name.charAt(0)).toUpperCase();
    var sub = (o.sub || '').trim();
    var year = (o.year || '').trim();
    var style = o.style || 'laurel';
    var id = 'lg' + (++uid);
    var serif = "'Cormorant Garamond','Noto Serif Armenian',Georgia,serif";
    var sans = "Montserrat,'Noto Sans Armenian',Arial,sans-serif";
    var nameUp = name.toUpperCase();
    var fs = Math.max(11, Math.min(28, 300 / Math.max(nameUp.length, 1)));
    var body = '';

    if (style === 'laurel') {
      body += laurel(100, 66, 50, color);
      body += '<circle cx="100" cy="66" r="33" fill="none" stroke="' + color + '" stroke-width="1.2"/>';
      body += '<text x="100" y="80" text-anchor="middle" font-family="' + serif + '" font-weight="700" font-size="40" fill="' + color + '">' + esc(initial) + '</text>';
    } else if (style === 'mountain') {
      body += mountains(100, 64, 52, color, id);
    } else if (style === 'monogram') {
      body += '<rect x="68" y="30" width="64" height="64" transform="rotate(45 100 62)" fill="none" stroke="' + color + '" stroke-width="1.6"/>';
      body += '<rect x="74" y="36" width="52" height="52" transform="rotate(45 100 62)" fill="none" stroke="' + color + '" stroke-width=".8"/>';
      body += '<text x="100" y="77" text-anchor="middle" font-family="' + serif + '" font-weight="700" font-size="42" fill="' + color + '">' + esc(initial) + '</text>';
    }
    var top = style === 'wordmark' ? 96 : 150;
    var estW = nameUp.length * (fs * 0.7 + 1.5);
    body += '<text x="100" y="' + top + '" text-anchor="middle" font-family="' + serif + '" font-weight="700" font-size="' + fs.toFixed(1) +
      '" letter-spacing="1.5" fill="' + color + '"' + (estW > 200 ? ' textLength="' + Math.min(226, estW).toFixed(0) + '" lengthAdjust="spacingAndGlyphs"' : '') + '>' + esc(nameUp) + '</text>';
    var y2 = top + 18;
    if (sub) {
      body += '<text x="100" y="' + y2 + '" text-anchor="middle" font-family="' + sans + '" font-weight="500" font-size="9" letter-spacing="2.5" fill="' + color + '">' + esc(sub.toUpperCase()) + '</text>';
      y2 += 15;
    }
    if (year) {
      body += '<line x1="52" y1="' + (y2 - 3) + '" x2="78" y2="' + (y2 - 3) + '" stroke="' + color + '" stroke-width="1"/>';
      body += '<line x1="122" y1="' + (y2 - 3) + '" x2="148" y2="' + (y2 - 3) + '" stroke="' + color + '" stroke-width="1"/>';
      body += '<text x="100" y="' + y2 + '" text-anchor="middle" font-family="' + sans + '" font-weight="500" font-size="8" letter-spacing="2" fill="' + color + '">EST. ' + esc(year) + '</text>';
    }
    var vbH = style === 'wordmark' ? (y2 + 10 - 60) : (y2 + 10);
    var vbY = style === 'wordmark' ? 60 : 0;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 ' + vbY + ' 240 ' + vbH + '" role="img" aria-label="' + esc(name) + '">' + body + '</svg>';
  };
})();
