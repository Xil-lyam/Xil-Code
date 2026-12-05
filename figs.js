/* ==========================================================================
   Xil'code — Fig : petites illustrations (SVG) pour expliquer les leçons
   Tout est dessiné par le code : rien à télécharger, ça marche hors-ligne,
   et les couleurs suivent le thème choisi (Cuivre, Tableau, Papier, Nuit).
   Chaque fonction renvoie du HTML prêt à être affiché ; cap = légende sous l'image.
   ========================================================================== */
const Fig = (() => {
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // largeur approximative d'un texte (les emojis comptent double)
  const tw = (s, px = 14) => { let n = 0; for (const ch of String(s)) n += ch.codePointAt(0) > 0x2000 ? 1.9 : (/[A-Z0-9MW@%]/.test(ch) ? 0.68 : 0.56); return Math.ceil(n * px); };
  const wrap = (w, h, inner, cap, cls) => '<figure class="fg' + (cls ? ' ' + cls : '') + '"><svg viewBox="0 0 ' + Math.ceil(w) + ' ' + Math.ceil(h) + '" style="width:' + Math.ceil(w) + 'px" role="img"' + (cap ? ' aria-label="' + esc(cap) + '"' : '') + ' xmlns="http://www.w3.org/2000/svg">' +
    '<defs><marker id="fgA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fa"/></marker></defs>' + inner + '</svg>' + (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>';
  const T = (x, y, s, o = {}) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" class="' + (o.c || 'ft') + '"' + (o.s ? ' font-size="' + o.s + '"' : '') + (o.w ? ' font-weight="' + o.w + '"' : '') + '>' + esc(s) + '</text>';
  const R = (x, y, w, h, c, r = 10) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" class="' + (c || 'fb') + '"/>';
  const L = (x1, y1, x2, y2, c, arrow) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (c || 'fl') + '"' + (arrow ? ' marker-end="url(#fgA)"' : '') + '/>';

  /* flow : étapes reliées par des flèches.  Fig.flow(['🥚 On casse','🍳 On cuit','🍽 On mange'], {v:true, cap:'…'}) */
  function flow(items, o = {}) {
    const v = o.v !== undefined ? o.v : items.length > 3 || items.some(s => tw(s) > 150);
    const w = Math.max(...items.map(s => tw(s) + 36)), h = 44;
    let g = '';
    if (v) {
      const W = w + 20; items.forEach((s, i) => { const y = 10 + i * (h + 26); g += R(10, y, w, h, i === items.length - 1 && o.end ? 'fb hi' : 'fb') + T(10 + w / 2, y + 28, s); if (i) g += L(10 + w / 2, y - 26, 10 + w / 2, y - 2, 'fl', 1); });
      return wrap(W, 20 + items.length * (h + 26) - 26, g, o.cap);
    }
    let x = 10; items.forEach((s, i) => { const bw = tw(s) + 28; g += R(x, 10, bw, h, 'fb') + T(x + bw / 2, 38, s); if (i) g += L(x - 24, 32, x - 2, 32, 'fl', 1); x += bw + 26; });
    return wrap(x - 16 + 10, 64, g, o.cap);
  }

  /* boxes : des « boîtes » qui contiennent une valeur (variables, cases d'un tableau…).
     Fig.boxes([{label:'age', val:'17', ic:'📦'}, {label:'prénom', val:'"Lina"'}]) */
  function boxes(items, o = {}) {
    const per = o.per || 3, bw = 108, bh = 78, gx = 14, rows = Math.ceil(items.length / per);
    let g = '';
    items.forEach((b, i) => {
      const c = i % per, r = Math.floor(i / per), x = 10 + c * (bw + gx), y = 10 + r * (bh + 34);
      g += R(x, y + 26, bw, bh - 26, 'fb hi', 12) + '<path d="M' + (x + 6) + ' ' + (y + 26) + 'L' + (x + 16) + ' ' + y + 'H' + (x + bw - 16) + 'L' + (x + bw - 6) + ' ' + (y + 26) + 'z" class="fb"/>';
      g += T(x + bw / 2, y + 19, (b.ic ? b.ic + ' ' : '') + b.label, { c: 'ft sm', w: 700 }) + T(x + bw / 2, y + 26 + (bh - 26) / 2 + 7, b.val, { s: 19, w: 800 });
    });
    return wrap(20 + Math.min(items.length, per) * (bw + gx) - gx, 20 + rows * (bh + 34) - 34, g, o.cap);
  }

  /* array : un tableau (liste) avec ses numéros de case.  Fig.array([5,3,8], {from:0}) */
  function array(vals, o = {}) {
    const from = o.from === undefined ? 0 : o.from, cw = Math.max(52, ...vals.map(v => tw(v, 18) + 22));
    let g = '';
    vals.forEach((v, i) => { const x = 10 + i * cw; g += R(x, 10, cw, 48, (o.hl || []).includes(i) ? 'fb hi' : 'fb', 6) + T(x + cw / 2, 41, v, { s: 18, w: 700 }) + T(x + cw / 2, 78, from + i, { c: 'ft sm' }); });
    g += T(10 + (vals.length * cw) / 2, 100, o.name || 'numéros de case', { c: 'ft sm' });
    return wrap(20 + vals.length * cw, 112, g, o.cap);
  }

  /* table : un tableau de base de données.  Fig.table('ELEVE', ['id','nom','age'], [[1,'Lina',12],[2,'Tom',11]], {pk:0, fk:[2], hl:[[0,1]]}) */
  function table(title, cols, rows, o = {}) {
    const ws = cols.map((c, j) => Math.max(tw(c, 13) + 34, ...rows.map(r => tw(r[j] === null ? 'NULL' : r[j], 13) + 22), 56)), W = ws.reduce((a, b) => a + b, 0), rh = 30;
    let g = '', y = 10;
    if (title) { g += T(10 + W / 2, 24, title, { w: 800, s: 15 }); y = 36; }
    let x = 10; cols.forEach((c, j) => { const key = o.pk === j || (Array.isArray(o.pk) && o.pk.includes(j)), fk = (o.fk || []).includes(j); g += R(x, y, ws[j], rh, 'fb th', 0) + T(x + ws[j] / 2, y + 20, (key ? '🔑 ' : fk ? '🔗 ' : '') + c, { w: 800, s: 13 }); x += ws[j]; });
    rows.forEach((r, i) => { x = 10; r.forEach((v, j) => { const hl = (o.hl || []).some(p => p[0] === i && p[1] === j); g += R(x, y + rh * (i + 1), ws[j], rh, hl ? 'fb hi' : 'fb', 0) + T(x + ws[j] / 2, y + rh * (i + 1) + 20, v === null ? 'NULL' : v, { s: 13, c: v === null ? 'ft sm' : 'ft' }); x += ws[j]; }); });
    return wrap(W + 20, y + rh * (rows.length + 1) + 12, g, o.cap);
  }

  /* entity : une entité du MCD (rectangle avec son nom et ses attributs ; le 1er attribut est l'identifiant, souligné).
     Fig.entity('ELEVE', ['numéro','nom','âge']) */
  function entityBox(x, y, w, name, attrs) {
    const h = 34 + attrs.length * 22 + 8; let g = R(x, y, w, h, 'fb', 8) + '<path d="M' + x + ' ' + (y + 30) + 'H' + (x + w) + '" class="fl"/>' + '<path d="M' + x + ' ' + (y + 8) + 'a8 8 0 0 1 8 -8h' + (w - 16) + 'a8 8 0 0 1 8 8v22h-' + w + 'z" class="fb th"/>' + T(x + w / 2, y + 21, name, { w: 800, s: 14 });
    attrs.forEach((a, i) => { g += T(x + 12, y + 52 + i * 22, a, { a: 'start', s: 13, c: i === 0 ? 'ft u' : 'ft' }); });
    return { g, h };
  }
  function entity(name, attrs, o = {}) {
    const w = Math.max(tw(name, 14) + 30, ...attrs.map(a => tw(a, 13) + 28), 110), e = entityBox(10, 10, w, name, attrs);
    return wrap(w + 20, e.h + 20, e.g, o.cap);
  }

  /* mcd : entités + associations avec cardinalités.
     Fig.mcd({ents:[{n:'ELEVE',a:['numéro','nom'],at:[0,0]},{n:'CLASSE',a:['code','salle'],at:[2,0]}],
              rels:[{from:0,to:1,n:'APPARTENIR',cf:'1,1',ct:'0,n'}]})   at = [colonne, ligne] ; cf = cardinalité côté « from », ct = côté « to »  */
  function mcd(d, o = {}) {
    const cw = 130, gap = 190; let maxc = 0, maxr = 0; const E = d.ents.map((e, i) => { const at = e.at || [i * 2, 0]; maxc = Math.max(maxc, at[0]); maxr = Math.max(maxr, at[1]); const w = Math.max(tw(e.n, 14) + 30, ...e.a.map(a => tw(a, 13) + 28), 118); return { e, w, at, h: 34 + e.a.length * 22 + 8 }; });
    const colX = c => 10 + c * ((cw + gap) / 2) + (c % 2 === 0 ? 0 : cw / 2 - 40), step = (cw + gap) / 2;
    // position des centres : colonnes paires = entités, colonnes impaires = place des ellipses
    const rowsY = []; for (let r = 0; r <= maxr; r++) rowsY[r] = 10 + r * (Math.max(...E.map(x => x.h)) + 70);
    E.forEach(x => { x.cx = 10 + (x.at[0] / 2) * (cw + gap) + cw / 2; x.cy = rowsY[x.at[1]] + x.h / 2; x.x = x.cx - x.w / 2; x.y = rowsY[x.at[1]]; });
    const edge = (a, tx, ty) => { const dx = tx - a.cx, dy = ty - a.cy, sx = (a.w / 2) / Math.abs(dx || 1e-6), sy = (a.h / 2) / Math.abs(dy || 1e-6), s = Math.min(sx, sy, 1); return [a.cx + dx * s, a.cy + dy * s]; };
    let lines = '', ells = '', labels = '';
    (d.rels || []).forEach(r => {
      const a = E[r.from], b = E[r.to], mx = r.mx !== undefined ? r.mx : (a.cx + b.cx) / 2, my = r.my !== undefined ? r.my : (a.cy + b.cy) / 2, ew = Math.max(tw(r.n, 12) + 26, 90);
      [[a, r.cf], [b, r.ct]].forEach(([q, card]) => {
        const p = edge(q, mx, my); lines += L(q.cx, q.cy, mx, my, 'fl');
        const vx = mx - p[0], vy = my - p[1], len = Math.hypot(vx, vy) || 1; const lx = p[0] + (vx / len) * 20 - (vy / len) * 12, ly = p[1] + (vy / len) * 20 + (vx / len) * 12 + 4;
        labels += R(lx - 17, ly - 14, 34, 19, 'fb hi', 9) + T(lx, ly, card || '', { s: 12, w: 800 });
      });
      ells += '<ellipse cx="' + mx + '" cy="' + my + '" rx="' + ew / 2 + '" ry="22" class="fb hi"/>' + T(mx, my + 4, r.n, { s: 12, w: 700 });
      (r.a || []).forEach((at, i) => { ells += T(mx, my + 40 + i * 16, at, { c: 'ft sm' }); });
    });
    let boxes = ''; E.forEach(x => { boxes += entityBox(x.x, x.y, x.w, x.e.n, x.e.a).g; });
    const W = 20 + maxc / 2 * (cw + gap) + cw, H = rowsY[maxr] + Math.max(...E.map(x => x.h)) + 50;
    return wrap(Math.max(W, ...E.map(x => x.x + x.w + 10)), H, lines + boxes + ells + labels, o.cap);
  }

  /* scene : une rangée d'images (emojis) avec une légende sous chacune.  Fig.scene([{e:'🐶',t:'un chien'},{e:'🐱',t:'un chat'}]) */
  function scene(items, o = {}) {
    const cw = Math.max(96, ...items.map(i => tw(i.t || '', 13) + 16)), size = o.size || 48; let g = '';
    items.forEach((it, i) => { const cx = 10 + cw / 2 + i * cw; g += '<circle cx="' + cx + '" cy="' + (size / 2 + 8) + '" r="' + (size / 2 + 10) + '" class="fp"/><text x="' + cx + '" y="' + (size + 14) + '" text-anchor="middle" font-size="' + size + '">' + esc(it.e) + '</text>' + T(cx, size + 40, it.t || '', { s: 13 }); if (it.s) g += T(cx, size + 58, it.s, { c: 'ft sm' }); });
    return wrap(20 + items.length * cw, size + (items.some(i => i.s) ? 74 : 58), g, o.cap);
  }

  /* tree : arbre (balises HTML, dossiers, décisions).  Fig.tree({n:'html', c:[{n:'head'},{n:'body', c:[{n:'h1'},{n:'p'}]}]}) */
  function tree(root, o = {}) {
    let leaf = 0; const lw = Math.max(64, ...(function f(n) { return [tw(n.n, 13) + 22].concat((n.c || []).flatMap(f)); })(root));
    (function lay(n, d) { n.d = d; if (!n.c || !n.c.length) { n.x = leaf++; } else { n.c.forEach(c => lay(c, d + 1)); n.x = (n.c[0].x + n.c[n.c.length - 1].x) / 2; } })(root, 0);
    let maxd = 0, g = '', nodes = ''; (function m(n) { maxd = Math.max(maxd, n.d); (n.c || []).forEach(m); })(root);
    (function draw(n) { const x = 10 + n.x * (lw + 10) + lw / 2, y = 10 + n.d * 64 + 18; (n.c || []).forEach(c => { const cx = 10 + c.x * (lw + 10) + lw / 2, cy = 10 + c.d * 64 + 18; g += '<path d="M' + x + ' ' + (y + 18) + 'C' + x + ' ' + (y + 40) + ' ' + cx + ' ' + (cy - 40) + ' ' + cx + ' ' + (cy - 18) + '" class="fl nf"/>'; draw(c); }); nodes += R(x - lw / 2, y - 18, lw, 36, n.hl ? 'fb hi' : 'fb', 18) + T(x, y + 5, n.n, { s: 13, w: 700 }); })(root);
    return wrap(20 + leaf * (lw + 10) - 10, 20 + maxd * 64 + 36, g + nodes, o.cap);
  }

  /* bars : histogramme.  Fig.bars([{l:'Lun',v:3},{l:'Mar',v:5}]) */
  function bars(items, o = {}) {
    const max = Math.max(...items.map(i => i.v), 1), bw = 46, H = 120; let g = L(10, H + 20, 20 + items.length * (bw + 12), H + 20, 'fl');
    items.forEach((it, i) => { const h = Math.max(4, (it.v / max) * H), x = 18 + i * (bw + 12); g += R(x, 20 + H - h, bw, h, i === o.hl ? 'fb hi' : 'fb th', 6) + T(x + bw / 2, 14 + H - h, it.v, { s: 13, w: 800 }) + T(x + bw / 2, H + 40, it.l, { s: 12 }); });
    return wrap(30 + items.length * (bw + 12), H + 52, g, o.cap);
  }

  /* plot : nuage de points, avec éventuellement une droite y = a·x + b.  Fig.plot([[1,2],[2,4]], {line:[2,0], xmax:5, ymax:10}) */
  function plot(pts, o = {}) {
    const W = 300, H = 200, px = 34, py = 14, xm = o.xmax || Math.max(...pts.map(p => p[0])) * 1.1, ym = o.ymax || Math.max(...pts.map(p => p[1])) * 1.1;
    const X = x => px + (x / xm) * (W - px - 10), Y = y => H - 26 - (y / ym) * (H - 26 - py);
    let g = L(px, H - 26, W - 6, H - 26, 'fl') + L(px, H - 26, px, py, 'fl') + T(W - 14, H - 8, o.x || 'x', { c: 'ft sm' }) + T(px - 6, py + 4, o.y || 'y', { c: 'ft sm', a: 'end' });
    if (o.line) g += L(X(0), Y(o.line[1]), X(xm), Y(o.line[0] * xm + o.line[1]), 'fl hl');
    pts.forEach((p, i) => { g += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="6" class="' + (p[2] === 1 ? 'fb hi' : p[2] === 2 ? 'fb th' : 'fb hi') + '"/>'; if (o.label && o.label[i]) g += T(X(p[0]) + 9, Y(p[1]) - 8, o.label[i], { a: 'start', c: 'ft sm' }); });
    return wrap(W, H, g, o.cap);
  }

  /* net : réseau de neurones.  Fig.net([3,4,2], {names:['entrées','cachée','sorties']}) */
  function net(layers, o = {}) {
    const cw = 92, H = Math.max(...layers) * 40 + 40; let g = '', pos = [];
    layers.forEach((n, i) => { pos[i] = []; for (let k = 0; k < n; k++) pos[i].push([24 + i * cw, (H - 24) / 2 + 12 + (k - (n - 1) / 2) * 40]); });
    for (let i = 0; i < layers.length - 1; i++) pos[i].forEach(a => pos[i + 1].forEach(b => { g += L(a[0], a[1], b[0], b[1], 'fl nf'); }));
    pos.forEach((l, i) => l.forEach(p => { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" class="' + (i === 0 ? 'fb' : i === layers.length - 1 ? 'fb hi' : 'fb th') + '"/>'; }));
    (o.names || []).forEach((nm, i) => { g += T(24 + i * cw, H + 6, nm, { c: 'ft sm' }); });
    return wrap(48 + (layers.length - 1) * cw, H + 16, g, o.cap);
  }

  /* compare : deux colonnes « avant / après », « bien / mal »…  Fig.compare({t:'Avant', l:['a','b']}, {t:'Après', l:['c']}) */
  function compare(a, b, o = {}) {
    const w = Math.max(...[a, b].flatMap(c => [tw(c.t, 14) + 20].concat(c.l.map(s => tw(s, 13) + 22))), 130), n = Math.max(a.l.length, b.l.length); let g = '';
    [a, b].forEach((c, k) => { const x = 10 + k * (w + 34); g += R(x, 10, w, 30, 'fb th', 8) + T(x + w / 2, 30, c.t, { w: 800 }); c.l.forEach((s, i) => { g += R(x, 44 + i * 30, w, 28, k ? 'fb hi' : 'fb', 6) + T(x + w / 2, 63 + i * 30, s, { s: 13 }); }); });
    g += L(10 + w + 4, 26, 10 + w + 30, 26, 'fl', 1);
    return wrap(20 + 2 * w + 34, 54 + n * 30, g, o.cap);
  }

  /* raw : ton propre SVG (dans une boîte 300 × 160).  Fig.raw('<circle .../>', {w:300,h:160}) */
  const raw = (inner, o = {}) => wrap(o.w || 300, o.h || 160, inner, o.cap);

  return { flow, boxes, array, table, entity, mcd, scene, tree, bars, plot, net, compare, raw, esc, T, R, L };
})();
