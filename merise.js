/* ==========================================================================
   Xil'code — Atelier Merise : on construit son MCD (entités, associations, cardinalités),
   puis l'atelier dessine le schéma et calcule le MLD et le MPD (CREATE TABLE).
   ========================================================================== */
(() => {
  const KEY = 'xb.mer.v1';
  const root = document.createElement('div'); root.id = 'mer';
  document.body.appendChild(root);
  const st = document.createElement('style');
  st.textContent = `
#mer{position:fixed;inset:0;z-index:56;background:var(--bg);display:none;flex-direction:column;padding:env(safe-area-inset-top,0) env(safe-area-inset-right,0) 0 env(safe-area-inset-left,0);color:var(--t)}
#mer.open{display:flex;animation:fade .15s ease-out}
#mer .m-top{flex:none;display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(var(--g1),var(--p));border-bottom:1px solid var(--line)}
#mer .m-top h1{margin:0;flex:1;font:900 18px/1.1 system-ui}#mer .m-top h1 em{font:italic 700 19px Georgia,serif;color:var(--or)}
#mer button{font:800 14px system-ui;border-radius:10px;border:1px solid var(--line);background:var(--p2);color:var(--t);min-height:38px;padding:0 12px}
#mer button.pri{background:var(--or);border-color:var(--or);color:#fff}#mer button.sm{min-height:32px;padding:0 9px;font-size:13px}
#mer .m-seg{flex:none;display:flex;gap:6px;padding:10px 12px 0}
#mer .m-seg button{flex:1;border-radius:12px 12px 0 0;border-bottom:3px solid transparent;background:var(--p);color:var(--m);padding:0 4px;font-size:13px}
#mer .m-seg button.on{background:var(--p2);color:var(--t);border-bottom-color:var(--or)}
#mer .m-body{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}
#mer .m-card{background:var(--p);border:1px solid var(--line);border-radius:14px;padding:12px}
#mer h2{margin:0 0 8px;font:900 15px system-ui}#mer h3{margin:10px 0 6px;font:800 13px system-ui;color:var(--or2)}
#mer .m-hint{color:var(--m);font:14px/1.45 system-ui;margin:0 0 8px}
#mer input[type=text],#mer select{font:16px system-ui;color:var(--t);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:7px 9px;min-width:0;box-sizing:border-box}
#mer .m-r{display:flex;gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap}
#mer .m-r input[type=text]{flex:1 1 100px}#mer .m-r label{font:13px system-ui;color:var(--m);display:flex;gap:4px;align-items:center}
#mer .m-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
#mer .m-ent{border-left:4px solid var(--or)}#mer .m-ass{border-left:4px solid var(--teal)}
#mer .m-svg{background:var(--p);border:1px solid var(--line);border-radius:14px;overflow:auto;touch-action:none}
#mer .m-svg svg{display:block}
#mer pre{margin:0;padding:10px;background:var(--bg);border:1px solid var(--line);border-radius:10px;font:13.5px/1.5 ui-monospace,Consolas,monospace;white-space:pre-wrap;overflow:auto}
#mer .m-tb{padding:8px 0;border-bottom:1px dashed var(--line);font:15px/1.6 ui-monospace,Consolas,monospace}
#mer .m-tb:last-child{border:0}#mer .m-tb u{text-decoration-thickness:2px;text-underline-offset:3px;color:var(--or2)}#mer .m-tb i{color:var(--teal);font-style:normal}
#mer .m-note{color:var(--m);font:13.5px/1.45 system-ui;margin-top:4px}
#mer .m-err{color:#ff9d8a;font:14px/1.4 system-ui;margin:6px 0}
`;
  document.head.appendChild(st);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CARDS = ['0,1', '1,1', '0,N', '1,N'], TYPES = ['INTEGER', 'REAL', 'TEXT'];
  const ID = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'x';
  const SAMPLE_BIBLIO = () => ({
    n: 20, pos: {}, ents: [
      { id: 1, name: 'Auteur', attrs: [{ n: 'id', t: 'INTEGER', pk: 1 }, { n: 'nom', t: 'TEXT', pk: 0 }] },
      { id: 2, name: 'Livre', attrs: [{ n: 'id', t: 'INTEGER', pk: 1 }, { n: 'titre', t: 'TEXT', pk: 0 }, { n: 'annee', t: 'INTEGER', pk: 0 }] },
      { id: 3, name: 'Adherent', attrs: [{ n: 'id', t: 'INTEGER', pk: 1 }, { n: 'nom', t: 'TEXT', pk: 0 }] }],
    assocs: [
      { id: 10, name: 'ecrire', links: [{ e: 1, c: '0,N' }, { e: 2, c: '1,1' }], attrs: [] },
      { id: 11, name: 'emprunter', links: [{ e: 3, c: '0,N' }, { e: 2, c: '0,N' }], attrs: [{ n: 'date_emprunt', t: 'TEXT' }] }]
  });
  const SAMPLE = () => ({
    n: 20, pos: {}, ents: [
      { id: 1, name: 'Classe', attrs: [{ n: 'id', t: 'INTEGER', pk: 1 }, { n: 'nom', t: 'TEXT', pk: 0 }] },
      { id: 2, name: 'Eleve', attrs: [{ n: 'id', t: 'INTEGER', pk: 1 }, { n: 'nom', t: 'TEXT', pk: 0 }, { n: 'age', t: 'INTEGER', pk: 0 }] },
      { id: 3, name: 'Matiere', attrs: [{ n: 'id', t: 'INTEGER', pk: 1 }, { n: 'titre', t: 'TEXT', pk: 0 }] }],
    assocs: [
      { id: 10, name: 'appartient', links: [{ e: 2, c: '1,1' }, { e: 1, c: '0,N' }], attrs: [] },
      { id: 11, name: 'passe', links: [{ e: 2, c: '0,N' }, { e: 3, c: '0,N' }], attrs: [{ n: 'note', t: 'REAL' }] }]
  });
  let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!S || !S.ents) S = { n: 1, pos: {}, ents: [], assocs: [] };
  /* ───────────────  Défis avec correction automatique  ─────────────── */
  const DEFIS = [
    { id: 'ecole', n: 'L’école', ic: '🏫', q: 'Dans une école, chaque élève est dans UNE seule classe, et une classe contient plusieurs élèves. Dessine les entités Eleve et Classe, reliées par une association (par exemple « appartient »).',
      ents: [['eleve', 'etudiant'], ['classe']], assocs: [{ a: ['eleve', 'etudiant'], b: ['classe'], ma: '1', mb: 'N' }], hint: 'Un élève → UNE classe : côté Eleve mets 1,1. Une classe → plusieurs élèves : côté Classe mets 0,N.' },
    { id: 'pizza', n: 'La pizzeria', ic: '🍕', q: 'Un client peut commander plusieurs pizzas, et une pizza peut être commandée par plusieurs clients. On veut garder la quantité commandée. Entités : Client et Pizza. Ajoute l’attribut « quantite » à l’association.',
      ents: [['client'], ['pizza']], assocs: [{ a: ['client'], b: ['pizza'], ma: 'N', mb: 'N', attr: ['quantite', 'qte', 'nombre'] }], hint: 'Plusieurs de chaque côté : mets N des deux côtés. La quantité n’appartient ni au client ni à la pizza, mais à la commande : mets-la dans l’association.' },
    { id: 'livre', n: 'Auteur et livres', ic: '📖', q: 'Un auteur écrit plusieurs livres. Chaque livre a UN seul auteur. Entités : Auteur et Livre.',
      ents: [['auteur'], ['livre']], assocs: [{ a: ['livre'], b: ['auteur'], ma: '1', mb: 'N' }], hint: 'Chaque livre a un seul auteur : côté Livre mets 1,1. Un auteur a plusieurs livres : côté Auteur mets 0,N.' },
    { id: 'hopital', n: 'L’hôpital', ic: '🏥', q: 'Un médecin reçoit plusieurs patients et un patient peut voir plusieurs médecins. Chaque consultation a une date. Entités : Medecin et Patient, association avec l’attribut « date ».',
      ents: [['medecin', 'docteur'], ['patient']], assocs: [{ a: ['medecin', 'docteur'], b: ['patient'], ma: 'N', mb: 'N', attr: ['date', 'date_consultation', 'jour'] }], hint: 'Plusieurs de chaque côté (N,N) et la date va dans l’association, car elle dépend du couple médecin + patient.' },
    { id: 'cle', n: 'Les clés', ic: '🔑', q: 'Crée une entité Eleve avec les attributs id, nom et age, où « id » est la clé primaire (coche « clé »). Ajoute une entité Classe avec un id (clé) et relie-les.',
      ents: [['eleve'], ['classe']], assocs: [{ a: ['eleve'], b: ['classe'] }], keys: ['eleve', 'classe'], attrs: { eleve: ['nom', 'age'] }, hint: 'Dans Construire, coche « clé » à côté de id pour Eleve ET pour Classe, et ajoute nom et age à Eleve.' }
  ];
  let doneD = {}; try { doneD = JSON.parse(localStorage.getItem(KEY + '.d')) || {}; } catch (e) {}
  let curD = null, resD = null;
  const findE = names => S.ents.find(e => names.includes(ID(e.name)));
  function checkDefi(d) {
    const r = [];
    d.ents.forEach(n => r.push([!!findE(n), 'Entité « ' + n[0] + ' »' + (findE(n) ? '' : ' : il manque')]));
    (d.assocs || []).forEach(x => {
      const ea = findE(x.a), eb = findE(x.b); const lbl = x.a[0] + ' — ' + x.b[0];
      if (!ea || !eb) { r.push([false, 'Association ' + lbl + ' : il faut d’abord les deux entités']); return; }
      const as = S.assocs.find(a => a.links.some(l => l.e === ea.id) && a.links.some(l => l.e === eb.id) && a.links.length === 2);
      if (!as) { r.push([false, 'Association entre ' + x.a[0] + ' et ' + x.b[0] + ' : il manque']); return; }
      r.push([true, 'Association entre ' + x.a[0] + ' et ' + x.b[0]]);
      if (x.ma) { const la = as.links.find(l => l.e === ea.id), lb = as.links.find(l => l.e === eb.id), ok = la.c.endsWith(x.ma) && lb.c.endsWith(x.mb); r.push([ok, 'Cardinalités : ' + x.a[0] + ' « ' + la.c + ' », ' + x.b[0] + ' « ' + lb.c + ' »' + (ok ? '' : ' → relis l’énoncé')]); }
      if (x.attr) { const ok = as.attrs.some(t => x.attr.includes(ID(t.n))); r.push([ok, 'Attribut « ' + x.attr[0] + ' » dans l’association' + (ok ? '' : ' : il manque')]); }
    });
    (d.keys || []).forEach(k => { const e = findE([k]); const ok = !!e && e.attrs.some(a => a.pk && a.n.trim()); r.push([ok, 'Clé primaire pour ' + k + (ok ? '' : ' : coche « clé »')]); });
    Object.keys(d.attrs || {}).forEach(k => { const e = findE([k]); d.attrs[k].forEach(a => { const ok = !!e && e.attrs.some(t => ID(t.n) === a); r.push([ok, 'Attribut « ' + a + ' » dans ' + k + (ok ? '' : ' : il manque')]); }); });
    return r;
  }
  function defis() {
    if (!curD) return '<div class="m-card"><h2>🎯 Défis</h2><p class="m-hint">Un énoncé, tu construis le MCD dans ✏️ Construire, et je corrige ici.</p>' + DEFIS.map(d => '<button data-defi="' + d.id + '" style="display:block;width:100%;text-align:left;margin-bottom:8px">' + d.ic + ' ' + d.n + (doneD[d.id] ? ' ✅' : '') + '</button>').join('') + '<p class="m-hint">' + DEFIS.filter(d => doneD[d.id]).length + ' / ' + DEFIS.length + ' réussis</p></div>';
    const d = DEFIS.find(x => x.id === curD);
    let h = '<div class="m-card"><h2>' + d.ic + ' ' + esc(d.n) + '</h2><p class="m-hint" style="font-size:15px">' + esc(d.q) + '</p><div class="m-row"><button class="pri" id="mCheck">✔ Vérifier mon MCD</button><button id="mToBuild">✏️ Aller construire</button><button id="mBackD">← Les défis</button></div></div>';
    if (resD) h += '<div class="m-card"><h2>' + (resD.every(x => x[0]) ? '🎉 Bravo, c’est réussi !' : 'Pas encore…') + '</h2>' + resD.map(x => '<div class="m-note" style="color:' + (x[0] ? 'var(--sage)' : '#ff9d8a') + '">' + (x[0] ? '✓ ' : '✗ ') + esc(x[1]) + '</div>').join('') + (resD.every(x => x[0]) ? '' : '<div class="m-note" style="margin-top:8px">💡 ' + esc(d.hint) + '</div>') + '</div>';
    return h;
  }
  let tab = 'build', err = '';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const nid = () => S.n++;
  const ent = id => S.ents.find(e => e.id === id);

  /* ───────────────  Calcul du MLD / MPD  ─────────────── */
  function derive() {
    const T = [], notes = []; const byEnt = {};
    S.ents.forEach(e => {
      const cols = e.attrs.filter(a => a.n.trim()).map(a => ({ n: ID(a.n), t: a.t, pk: a.pk ? 1 : 0 }));
      if (!cols.some(c => c.pk)) { cols.unshift({ n: 'id', t: 'INTEGER', pk: 1 }); notes.push('« ' + e.name + ' » n’avait pas de clé : j’ai ajouté une colonne id.'); }
      const t = { name: ID(e.name), cols, label: e.name }; T.push(t); byEnt[e.id] = t;
    });
    const uniq = (t, n) => { let k = n, i = 2; while (t.cols.some(c => c.n === k)) k = n + '_' + i++; return k; };
    const fkCols = (holder, target, min1, key) => target.cols.filter(c => c.pk).map(c => ({ n: uniq(holder, target.name + '_' + c.n), t: c.t, pk: key ? 1 : 0, nn: min1 || key ? 1 : 0, fk: { t: target.name, c: c.n } }));
    S.assocs.forEach(a => {
      const L = a.links.filter(l => byEnt[l.e]); const attrs = a.attrs.filter(x => x.n.trim()).map(x => ({ n: ID(x.n), t: x.t, pk: 0 }));
      if (L.length < 2) { notes.push('L’association « ' + a.name + ' » doit relier au moins 2 entités.'); return; }
      const one = l => l.c.endsWith('1');
      if (L.length === 2 && (one(L[0]) || one(L[1]))) {
        const iA = one(L[0]) ? 0 : 1, A = L[iA], B = L[1 - iA], tA = byEnt[A.e], tB = byEnt[B.e];
        tA.cols.push(...fkCols(tA, tB, A.c[0] === '1', false), ...attrs.filter(x => !tA.cols.some(c => c.n === x.n)));
        notes.push('« ' + a.name + ' » : ' + (tA.label) + ' a (' + A.c + ') ' + (tB.label) + ' → on met la clé de ' + tB.label + ' dans la table ' + tA.name + '.');
      } else {
        const t = { name: ID(a.name), cols: [], label: a.name };
        L.forEach(l => t.cols.push(...fkCols(t, byEnt[l.e], 1, true)));
        t.cols.push(...attrs);
        T.push(t); notes.push('« ' + a.name + ' » : plusieurs de chaque côté (N,N) → une nouvelle table « ' + t.name + ' » avec les deux clés ensemble.');
      }
    });
    return { T, notes };
  }
  function ordered(T) {
    const out = [], done = new Set(); let guard = 0;
    while (out.length < T.length && guard++ < 50) T.forEach(t => { if (done.has(t.name)) return; if (t.cols.every(c => !c.fk || c.fk.t === t.name || done.has(c.fk.t))) { out.push(t); done.add(t.name); } });
    T.forEach(t => { if (!done.has(t.name)) out.push(t); });
    return out;
  }
  function sql(T) {
    return ordered(T).map(t => {
      const pks = t.cols.filter(c => c.pk), lines = t.cols.map(c => '  ' + c.n + ' ' + c.t + (c.pk && pks.length === 1 ? ' PRIMARY KEY' : (c.nn ? ' NOT NULL' : '')));
      if (pks.length > 1) lines.push('  PRIMARY KEY (' + pks.map(c => c.n).join(', ') + ')');
      t.cols.filter(c => c.fk).forEach(c => lines.push('  FOREIGN KEY (' + c.n + ') REFERENCES ' + c.fk.t + '(' + c.fk.c + ')'));
      return 'CREATE TABLE ' + t.name + ' (\n' + lines.join(',\n') + '\n);';
    }).join('\n\n');
  }

  /* ───────────────  Dessin du MCD  ─────────────── */
  const EW = 150, RH = 20, HH = 28;
  const eh = e => HH + Math.max(1, e.attrs.length) * RH + 8;
  const aw = a => Math.max(96, a.name.length * 8 + 28);
  const ah = a => 40 + a.attrs.length * 16;
  function layout() {
    const P = {}; let x = 20, y = 20, rowH = 0, c = 0;
    S.ents.forEach(e => { if (c === 2) { c = 0; x = 20; y += rowH + 110; rowH = 0; } P['e' + e.id] = { x, y, w: EW, h: eh(e) }; rowH = Math.max(rowH, eh(e)); x += EW + 170; c++; });
    S.assocs.forEach((a, i) => {
      const ls = a.links.map(l => P['e' + l.e]).filter(Boolean); let cx = 0, cy = 0;
      if (ls.length) { ls.forEach(p => { cx += p.x + p.w / 2; cy += p.y + p.h / 2; }); cx /= ls.length; cy /= ls.length; } else { cx = 100; cy = 100; }
      P['a' + a.id] = { x: cx - aw(a) / 2, y: cy - ah(a) / 2 + (i % 2 ? 0 : 0), w: aw(a), h: ah(a) };
    });
    Object.keys(S.pos).forEach(k => { if (P[k]) { P[k].x = S.pos[k][0]; P[k].y = S.pos[k][1]; } });
    return P;
  }
  const clip = (p, tx, ty, ell) => { const cx = p.x + p.w / 2, cy = p.y + p.h / 2, dx = tx - cx, dy = ty - cy; if (!dx && !dy) return [cx, cy];
    if (ell) { const a = p.w / 2, b = p.h / 2, k = 1 / Math.sqrt((dx * dx) / (a * a) + (dy * dy) / (b * b)); return [cx + dx * k, cy + dy * k]; }
    const k = Math.min(dx ? (p.w / 2) / Math.abs(dx) : 1e9, dy ? (p.h / 2) / Math.abs(dy) : 1e9); return [cx + dx * k, cy + dy * k]; };
  function svg() {
    const P = layout(); let W = 300, H = 160; Object.values(P).forEach(p => { W = Math.max(W, p.x + p.w + 30); H = Math.max(H, p.y + p.h + 30); });
    let s = '<svg id="merSvg" style="width:100%;min-width:' + Math.min(W, 340) + 'px;height:auto" viewBox="0 0 ' + W + ' ' + H + '" font-family="system-ui,sans-serif">';
    S.assocs.forEach(a => a.links.forEach(l => {
      const pe = P['e' + l.e], pa = P['a' + a.id]; if (!pe || !pa) return;
      const ca = [pa.x + pa.w / 2, pa.y + pa.h / 2], ce = [pe.x + pe.w / 2, pe.y + pe.h / 2];
      const p1 = clip(pa, ce[0], ce[1], true), p2 = clip(pe, ca[0], ca[1], false);
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1], d = Math.hypot(dx, dy) || 1, mx = p2[0] - dx / d * 26 + (-dy / d) * 11, my = p2[1] - dy / d * 26 + (dx / d) * 11;
      s += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="var(--m)" stroke-width="2"/><text x="' + mx + '" y="' + (my + 4) + '" text-anchor="middle" font-size="13" font-weight="800" fill="var(--sage)">' + l.c + '</text>';
    }));
    S.assocs.forEach(a => { const p = P['a' + a.id], cx = p.x + p.w / 2, cy = p.y + p.h / 2;
      s += '<g data-k="a' + a.id + '" style="cursor:grab"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + p.w / 2 + '" ry="' + p.h / 2 + '" fill="var(--p2)" stroke="var(--teal)" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (a.attrs.length ? cy - a.attrs.length * 8 + 4 : cy + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="var(--t)">' + esc(a.name) + '</text>' +
        a.attrs.map((x, i) => '<text x="' + cx + '" y="' + (cy - a.attrs.length * 8 + 22 + i * 16) + '" text-anchor="middle" font-size="12" fill="var(--m)">' + esc(x.n) + '</text>').join('') + '</g>'; });
    S.ents.forEach(e => { const p = P['e' + e.id];
      s += '<g data-k="e' + e.id + '" style="cursor:grab"><rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" rx="8" fill="var(--p2)" stroke="var(--or)" stroke-width="2"/>' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + HH + '" rx="8" fill="var(--or)"/><text x="' + (p.x + p.w / 2) + '" y="' + (p.y + 19) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">' + esc(e.name) + '</text>' +
        e.attrs.map((a, i) => '<text x="' + (p.x + 12) + '" y="' + (p.y + HH + 18 + i * RH) + '" font-size="13.5" fill="var(--t)"' + (a.pk ? ' text-decoration="underline" font-weight="800"' : '') + '>' + esc(a.n) + '</text>').join('') + '</g>'; });
    return s + '</svg>';
  }

  /* ───────────────  Écrans  ─────────────── */
  const opt = (arr, v) => arr.map(o => '<option' + (o === v ? ' selected' : '') + '>' + o + '</option>').join('');
  function build() {
    let h = '<div class="m-card"><h2>🧩 Comment ça marche ?</h2><p class="m-hint">1) Crée des <b>entités</b> (les « choses » : élève, classe…). 2) Relie-les avec des <b>associations</b> (les verbes : appartient, passe…). 3) Regarde le schéma 🖼️, puis le MLD 📐 et le SQL 🧱 qui se fabriquent tout seuls.</p>' +
      '<div class="m-row"><button id="mSample">📋 Exemple : école</button><button id="mSample2">📚 Exemple : bibliothèque</button><button id="mClear">🧹 Tout effacer</button></div></div>';
    if (err) h += '<div class="m-err">' + esc(err) + '</div>';
    h += '<div class="m-card"><h2>📦 Entités</h2>';
    S.ents.forEach(e => {
      h += '<div class="m-card m-ent" style="margin-bottom:10px"><div class="m-r"><input type="text" data-k="en" data-e="' + e.id + '" value="' + esc(e.name) + '" placeholder="Nom (ex : Eleve)"><button class="sm" data-del-e="' + e.id + '">🗑</button></div>' +
        e.attrs.map((a, i) => '<div class="m-r"><input type="text" data-k="an" data-e="' + e.id + '" data-i="' + i + '" value="' + esc(a.n) + '" placeholder="attribut"><select data-k="at" data-e="' + e.id + '" data-i="' + i + '">' + opt(TYPES, a.t) + '</select><label><input type="checkbox" data-k="ap" data-e="' + e.id + '" data-i="' + i + '"' + (a.pk ? ' checked' : '') + '>clé</label><button class="sm" data-rm-a="' + e.id + ',' + i + '">✕</button></div>').join('') +
        '<button class="sm" data-add-a="' + e.id + '">+ attribut</button></div>';
    });
    h += '<div class="m-r"><input type="text" id="mNewE" placeholder="Nouvelle entité (ex : Eleve)"><button class="pri" id="mAddE">Ajouter</button></div></div>';
    h += '<div class="m-card"><h2>🔗 Associations</h2><p class="m-hint">Cardinalité (min,max) : combien de fois une entité peut être reliée. <b>0,1</b> = zéro ou un · <b>1,1</b> = exactement un · <b>0,N</b> = zéro ou plusieurs · <b>1,N</b> = au moins un.</p>';
    S.assocs.forEach(a => {
      h += '<div class="m-card m-ass" style="margin-bottom:10px"><div class="m-r"><input type="text" data-k="sn" data-s="' + a.id + '" value="' + esc(a.name) + '" placeholder="verbe (ex : appartient)"><button class="sm" data-del-s="' + a.id + '">🗑</button></div>' +
        a.links.map((l, i) => '<div class="m-r"><select data-k="le" data-s="' + a.id + '" data-i="' + i + '">' + S.ents.map(e => '<option value="' + e.id + '"' + (e.id === l.e ? ' selected' : '') + '>' + esc(e.name) + '</option>').join('') + '</select><select data-k="lc" data-s="' + a.id + '" data-i="' + i + '">' + opt(CARDS, l.c) + '</select>' + (a.links.length > 2 ? '<button class="sm" data-rm-l="' + a.id + ',' + i + '">✕</button>' : '') + '</div>').join('') +
        a.attrs.map((x, i) => '<div class="m-r"><input type="text" data-k="sa" data-s="' + a.id + '" data-i="' + i + '" value="' + esc(x.n) + '" placeholder="attribut de l’association (ex : note)"><select data-k="st" data-s="' + a.id + '" data-i="' + i + '">' + opt(TYPES, x.t) + '</select><button class="sm" data-rm-sa="' + a.id + ',' + i + '">✕</button></div>').join('') +
        '<div class="m-row"><button class="sm" data-add-l="' + a.id + '">+ une patte</button><button class="sm" data-add-sa="' + a.id + '">+ attribut</button></div></div>';
    });
    h += S.ents.length >= 2 ? '<div class="m-r"><input type="text" id="mNewS" placeholder="Nouvelle association (ex : appartient)"><button class="pri" id="mAddS">Ajouter</button></div>' : '<p class="m-hint">Crée d’abord au moins 2 entités.</p>';
    return h + '</div>';
  }
  function checks() {
    const w = [], used = new Set(); S.assocs.forEach(a => a.links.forEach(l => used.add(l.e)));
    const names = {}; S.ents.forEach(e => { const k = ID(e.name); names[k] = (names[k] || 0) + 1; });
    S.ents.forEach(e => {
      if (!e.name.trim()) w.push('Une entité n’a pas de nom.');
      if (!used.has(e.id) && S.assocs.length) w.push('« ' + e.name + ' » n’est reliée à rien : ajoute une association.');
      if (!e.attrs.some(a => a.pk && a.n.trim())) w.push('« ' + e.name + ' » n’a pas de clé (case « clé ») : j’ajoute un id tout seul.');
      if (names[ID(e.name)] > 1) w.push('Deux entités ont le même nom « ' + e.name + ' ».');
    });
    S.assocs.forEach(a => {
      if (!a.name.trim()) w.push('Une association n’a pas de nom : donne-lui un verbe.');
      if (a.links.every(l => l.c.endsWith('N')) && a.links.length === 2 && a.attrs.length === 0) w.push('« ' + a.name + ' » est N,N sans attribut : c’est possible, mais demande-toi s’il manque une info (date, note, quantité…).');
      if (new Set(a.links.map(l => l.e)).size < a.links.length) w.push('« ' + a.name + ' » relie la même entité deux fois (association réflexive) : le SQL aura deux colonnes numérotées.');
    });
    return w;
  }
  function pngOf() {
    const sv = root.querySelector('#merSvg'); if (!sv) return; const cs = getComputedStyle(root), vb = sv.viewBox.baseVal;
    let x = new XMLSerializer().serializeToString(sv).replace(/var\(--([a-z0-9]+)\)/g, (_, k) => cs.getPropertyValue('--' + k).trim() || '#888');
    x = x.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/style="width:100%;min-width:[^"]*"/, 'width="' + vb.width + '" height="' + vb.height + '"');
    const img = new Image(); img.onload = () => { const c = document.createElement('canvas'), k = 2; c.width = vb.width * k; c.height = vb.height * k; const g = c.getContext('2d'); g.fillStyle = cs.getPropertyValue('--p').trim() || '#2a1810'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mon-mcd.png'; document.body.appendChild(a); a.click(); a.remove(); }, 'image/png'); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(x);
  }
  function mcd() {
    if (!S.ents.length) return '<div class="m-card"><p class="m-hint">Rien à dessiner pour l’instant. Va dans ✏️ Construire, ou charge l’exemple.</p></div>';
    const w = checks();
    return '<p class="m-hint" style="margin:0">Glisse un rectangle ou un ovale du doigt pour mieux les ranger.</p><div class="m-svg">' + svg() + '</div><div class="m-row"><button id="mReset">↺ Ranger automatiquement</button><button id="mPng">📥 Télécharger l’image</button></div>' +
      '<div class="m-card"><h2>' + (w.length ? '🔍 À vérifier' : '✅ Tout est bon') + '</h2>' + (w.map(x => '<div class="m-note">• ' + esc(x) + '</div>').join('') || '<div class="m-note">Ton MCD est cohérent : chaque entité est reliée et chaque association a au moins 2 pattes.</div>') + '</div>';
  }
  function mld() {
    const { T, notes } = derive(); if (!T.length) return '<div class="m-card"><p class="m-hint">Construis d’abord ton MCD.</p></div>';
    return '<div class="m-card"><h2>📐 MLD : les tables</h2><p class="m-hint"><u>Souligné</u> = clé primaire. <i style="color:var(--teal);font-style:normal">#nom</i> = clé étrangère (le numéro d’une autre table).</p>' +
      T.map(t => '<div class="m-tb">' + esc(t.name) + ' ( ' + t.cols.map(c => c.fk ? '<i>' + (c.pk ? '<u>#' + esc(c.n) + '</u>' : '#' + esc(c.n)) + '</i>' : (c.pk ? '<u>' + esc(c.n) + '</u>' : esc(c.n))).join(', ') + ' )</div>').join('') + '</div>' +
      '<div class="m-card"><h2>💡 Pourquoi ?</h2>' + (notes.map(n => '<div class="m-note">• ' + esc(n) + '</div>').join('') || '<div class="m-note">Pas encore d’association.</div>') + '</div>';
  }
  function mpd() {
    const { T } = derive(); if (!T.length) return '<div class="m-card"><p class="m-hint">Construis d’abord ton MCD.</p></div>';
    return '<div class="m-card"><h2>🧱 MPD : le SQL</h2><pre id="mSql">' + esc(sql(T)) + '</pre><div class="m-row"><button class="pri" id="mTest">▶ Tester dans le bac à sable</button><button id="mCopy">Copier</button></div><p class="m-hint" style="margin-top:8px">« Tester » crée vraiment ces tables dans ton bac à sable SQL (elles remplacent celles qui ont le même nom).</p></div>';
  }
  function draw() {
    const sc = root.querySelector('.m-body'), top = sc ? sc.scrollTop : 0;
    root.innerHTML = '<div class="m-top"><button id="mX">←</button><h1>🧩 Atelier <em>Merise</em></h1></div><div class="m-seg">' +
      [['build', '✏️ Faire'], ['mcd', '🖼️ MCD'], ['mld', '📐 MLD'], ['mpd', '🧱 SQL'], ['def', '🎯 Défis']].map(x => '<button data-tab="' + x[0] + '"' + (tab === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>').join('') + '</div><div class="m-body">' + ({ build, mcd, mld, mpd, def: defis }[tab])() + '</div>';
    const b = root.querySelector('.m-body'); if (b) b.scrollTop = top;
  }

  /* ───────────────  Actions  ─────────────── */
  const sync = t => {
    const k = t.dataset.k; if (!k) return; const e = t.dataset.e && ent(+t.dataset.e), a = t.dataset.s && S.assocs.find(x => x.id === +t.dataset.s), i = +t.dataset.i, v = t.type === 'checkbox' ? (t.checked ? 1 : 0) : t.value;
    if (k === 'en') e.name = v; else if (k === 'an') e.attrs[i].n = v; else if (k === 'at') e.attrs[i].t = v; else if (k === 'ap') e.attrs[i].pk = v;
    else if (k === 'sn') a.name = v; else if (k === 'le') a.links[i].e = +v; else if (k === 'lc') a.links[i].c = v; else if (k === 'sa') a.attrs[i].n = v; else if (k === 'st') a.attrs[i].t = v;
    save();
  };
  root.addEventListener('input', e => sync(e.target));
  root.addEventListener('change', e => sync(e.target));
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset; err = '';
    if (t.id === 'mX') return close();
    if (d.tab) { tab = d.tab; return draw(); }
    if (t.id === 'mSample2') { S = SAMPLE_BIBLIO(); save(); return draw(); }
    if (t.id === 'mSample') { S = SAMPLE(); save(); return draw(); }
    if (t.id === 'mClear') { if (!confirm('Tout effacer ?')) return; S = { n: 1, pos: {}, ents: [], assocs: [] }; save(); return draw(); }
    if (t.id === 'mAddE') { const v = root.querySelector('#mNewE').value.trim(); if (!v) { err = 'Écris un nom pour l’entité.'; return draw(); } S.ents.push({ id: nid(), name: v, attrs: [{ n: 'id', t: 'INTEGER', pk: 1 }, { n: '', t: 'TEXT', pk: 0 }] }); save(); return draw(); }
    if (t.id === 'mAddS') { const v = root.querySelector('#mNewS').value.trim(); if (!v) { err = 'Écris un verbe pour l’association.'; return draw(); } S.assocs.push({ id: nid(), name: v, links: [{ e: S.ents[0].id, c: '1,1' }, { e: S.ents[1].id, c: '0,N' }], attrs: [] }); save(); return draw(); }
    if (d.delE) { if (!confirm('Supprimer cette entité ?')) return; const id = +d.delE; S.ents = S.ents.filter(x => x.id !== id); S.assocs.forEach(a => a.links = a.links.filter(l => l.e !== id)); S.assocs = S.assocs.filter(a => a.links.length >= 2); save(); return draw(); }
    if (d.delS) { S.assocs = S.assocs.filter(x => x.id !== +d.delS); save(); return draw(); }
    if (d.addA) { ent(+d.addA).attrs.push({ n: '', t: 'TEXT', pk: 0 }); save(); return draw(); }
    if (d.rmA) { const [id, i] = d.rmA.split(',').map(Number); ent(id).attrs.splice(i, 1); save(); return draw(); }
    const as = id => S.assocs.find(x => x.id === +id);
    if (d.addL) { as(d.addL).links.push({ e: S.ents[0].id, c: '0,N' }); save(); return draw(); }
    if (d.rmL) { const [id, i] = d.rmL.split(','); as(id).links.splice(+i, 1); save(); return draw(); }
    if (d.addSa) { as(d.addSa).attrs.push({ n: '', t: 'TEXT' }); save(); return draw(); }
    if (d.rmSa) { const [id, i] = d.rmSa.split(','); as(id).attrs.splice(+i, 1); save(); return draw(); }
    if (d.defi) { curD = d.defi; resD = null; return draw(); }
    if (t.id === 'mBackD') { curD = null; resD = null; return draw(); }
    if (t.id === 'mToBuild') { tab = 'build'; return draw(); }
    if (t.id === 'mCheck') { const df = DEFIS.find(x => x.id === curD); resD = checkDefi(df); if (resD.every(x => x[0])) { doneD[curD] = 1; try { localStorage.setItem(KEY + '.d', JSON.stringify(doneD)); } catch (x) {} } return draw(); }
    if (t.id === 'mPng') return pngOf();
    if (t.id === 'mReset') { S.pos = {}; save(); return draw(); }
    if (t.id === 'mCopy') { const v = root.querySelector('#mSql').textContent; try { navigator.clipboard.writeText(v); t.textContent = '✓ Copié'; } catch (x) { t.textContent = 'Copie impossible'; } return; }
    if (t.id === 'mTest') { const { T } = derive(); const s = ordered(T).map(x => 'DROP TABLE IF EXISTS ' + x.name + ';').join('\n') + '\n' + sql(T) + '\n'; if (window.openSandbox) { close(); openSandbox(s); } return; }
  });
  // glisser-déposer des formes dans le MCD
  let drag = null;
  root.addEventListener('pointerdown', e => {
    const g = e.target.closest('#merSvg [data-k]'); if (!g) return; const k = g.dataset.k, P = layout()[k], sv = root.querySelector('#merSvg'), r = sv.getBoundingClientRect(), f = sv.viewBox.baseVal.width / r.width;
    drag = { k, f, dx: (e.clientX - r.left) * f - P.x, dy: (e.clientY - r.top) * f - P.y, sv }; try { sv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault();
  });
  root.addEventListener('pointermove', e => {
    if (!drag) return; drag.sv = root.querySelector('#merSvg'); const r = drag.sv.getBoundingClientRect();
    S.pos[drag.k] = [Math.max(0, (e.clientX - r.left) * drag.f - drag.dx), Math.max(0, (e.clientY - r.top) * drag.f - drag.dy)];
    const box = root.querySelector('.m-svg'), sx = box.scrollLeft, sy = box.scrollTop; box.innerHTML = svg(); box.scrollLeft = sx; box.scrollTop = sy;
    try { root.querySelector('#merSvg').setPointerCapture(e.pointerId); } catch (x) {}
  });
  const end = () => { if (drag) { drag = null; save(); } };
  root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);

  function open() { root.classList.add('open'); draw(); }
  function close() { root.classList.remove('open'); }
  window.openMerise = open; window.closeMerise = close;
  window.__merise = { derive, sql, get S() { return S; }, set S(v) { S = v; } };
})();
