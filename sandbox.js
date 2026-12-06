/* ==========================================================================
   Xil'code — Bac à sable SQL : un endroit à part où l'élève crée SES tables,
   ajoute SES lignes et pose SES questions. La base reste enregistrée sur l'appareil.
   Utilise libLoad('sql') (engines.js) : même moteur SQLite que les leçons.
   ========================================================================== */
(() => {
  const KEY = 'xb.sbx.db';
  const root = document.createElement('div'); root.id = 'sbx';
  document.body.appendChild(root);
  const st = document.createElement('style');
  st.textContent = `
#sbx{position:fixed;inset:0;z-index:55;background:var(--bg);display:none;flex-direction:column;padding:env(safe-area-inset-top,0) env(safe-area-inset-right,0) 0 env(safe-area-inset-left,0);color:var(--t)}
#sbx.open{display:flex;animation:fade .15s ease-out}
#sbx .sb-top{flex:none;display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(var(--g1),var(--p));border-bottom:1px solid var(--line)}
#sbx .sb-top h1{margin:0;flex:1;font:900 18px/1.1 system-ui}
#sbx .sb-top h1 em{font:italic 700 19px Georgia,serif;color:var(--or)}
#sbx button{font:800 14px system-ui;border-radius:10px;border:1px solid var(--line);background:var(--p2);color:var(--t);min-height:38px;padding:0 12px}
#sbx button.pri{background:var(--or);border-color:var(--or);color:#fff}
#sbx button.sm{min-height:32px;padding:0 9px;font-size:13px}
#sbx .sb-body{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}
#sbx .sb-card{background:var(--p);border:1px solid var(--line);border-radius:14px;padding:12px}
#sbx h2{margin:0 0 8px;font:900 15px system-ui}
#sbx .sb-hint{color:var(--m);font:14px/1.45 system-ui;margin:0 0 8px}
#sbx .sb-chips{display:flex;flex-wrap:wrap;gap:8px}
#sbx .sb-chips button.on{border-color:var(--or);box-shadow:inset 0 -3px 0 var(--or)}
#sbx input,#sbx select,#sbx textarea{font:16px system-ui;color:var(--t);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:8px 10px;min-width:0;box-sizing:border-box}
#sbx textarea{width:100%;min-height:130px;font:15px/1.5 ui-monospace,Consolas,monospace;resize:vertical}
#sbx .sb-col{display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap}
#sbx .sb-col input[type=text]{flex:1 1 110px}
#sbx .sb-col label{font:13px system-ui;color:var(--m);display:flex;gap:4px;align-items:center}
#sbx .sb-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
#sbx .sb-tw{overflow:auto;border:1px solid var(--line);border-radius:10px;margin:8px 0}
#sbx table{border-collapse:collapse;width:100%;font:14px system-ui}
#sbx th{background:var(--p2);text-align:left;color:var(--or2)}
#sbx th,#sbx td{padding:6px 10px;border-bottom:1px solid var(--line);white-space:nowrap}
#sbx td.nul{color:var(--m);font-style:italic}
#sbx .sb-err{color:#ff9d8a;background:rgba(217,90,60,.12);border:1px solid rgba(217,90,60,.5);border-radius:10px;padding:8px 10px;font:14px/1.4 system-ui;margin-top:8px}
#sbx .sb-ok,#sbx .sb-err{white-space:pre-wrap}
#sbx .sb-ok{color:var(--sage);font:700 14px system-ui;margin-top:8px}
#sbx pre.sb-code{margin:8px 0 0;padding:10px;background:var(--bg);border:1px solid var(--line);border-radius:10px;font:14px/1.5 ui-monospace,Consolas,monospace;white-space:pre-wrap;overflow:auto}
`;
  document.head.appendChild(st);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const qid = n => '"' + String(n).replace(/"/g, '""') + '"';
  let SQLm = null, db = null, sel = null, msg = '', cols = [{ n: 'id', t: 'INTEGER', pk: 1, nn: 0 }, { n: '', t: 'TEXT', pk: 0, nn: 0 }], tn = '', last = null, lastQ = '', ready = null;

  const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const save = () => { try { localStorage.setItem(KEY, b64(db.export())); } catch (e) { msg = '⚠️ Je n’ai pas pu enregistrer (place pleine ?).'; } };

  async function init() {
    if (db) return;
    if (!ready) ready = (async () => {
      const libs = await libLoad('sql');
      await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = URL.createObjectURL(new Blob([libs[0]], { type: 'text/javascript' })); s.onload = ok; s.onerror = () => ko(new Error('script')); document.head.appendChild(s); });
      SQLm = await initSqlJs({ wasmBinary: libs[1] });
      let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
      try { db = saved ? new SQLm.Database(unb64(saved)) : new SQLm.Database(); } catch (e) { db = new SQLm.Database(); }
    })();
    try { await ready; } catch (e) { ready = null; throw e; }
  }

  const tables = () => { const r = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"); return r.length ? r[0].values.map(v => v[0]) : []; };
  const count = t => db.exec('SELECT COUNT(*) FROM ' + qid(t))[0].values[0][0];
  const tcols = t => db.exec('PRAGMA table_info(' + qid(t) + ')')[0].values.map(v => ({ n: v[1], t: v[2], nn: v[3], pk: v[5] }));

  const grid = r => {
    if (!r) return '';
    return '<div class="sb-tw"><table><tr>' + r.columns.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr>' +
      r.values.map(row => '<tr>' + row.map(v => v === null ? '<td class="nul">vide</td>' : '<td>' + esc(v) + '</td>').join('') + '</tr>').join('') + '</table></div>';
  };

  const friendly = e => {
    const m = String(e && e.message || e);
    if (/no such table/i.test(m)) return 'Cette table n’existe pas. Vérifie son nom (en haut : « Mes tables »).';
    if (/no such column/i.test(m)) return 'Cette colonne n’existe pas dans la table. ' + m;
    if (/already exists/i.test(m)) return 'Ce nom existe déjà. Choisis un autre nom, ou jette l’ancienne table.';
    if (/UNIQUE constraint/i.test(m)) return 'Cette valeur existe déjà dans une colonne qui doit être unique (par exemple l’id).';
    if (/NOT NULL constraint/i.test(m)) return 'Une colonne obligatoire est restée vide.';
    if (/syntax error/i.test(m)) return 'Il y a une faute dans la phrase SQL (' + m.replace('Error: ', '') + '). Regarde les virgules, les parenthèses et le point-virgule.';
    return m;
  };

  function run(sql) {
    msg = ''; last = null;
    try {
      const res = db.exec(sql); save();
      lastQ = sql;
      if (res.length) last = res[res.length - 1];
      else msg = '✅ C’est fait !';
      if (sel && !tables().includes(sel)) sel = null;
    } catch (e) { msg = '❌ ' + friendly(e); }
  }

  function draw() {
    const ts = tables();
    let h = '<div class="sb-top"><button id="sbX" title="Retour">←</button><h1>🗄️ Mon bac à sable <em>SQL</em></h1><button class="sm" id="sbReset" title="Tout effacer">🧹</button></div><div class="sb-body">';
    h += '<div class="sb-card"><h2>📚 Mes tables</h2>' + (ts.length ? '<div class="sb-chips">' + ts.map(t => '<button data-t="' + esc(t) + '"' + (t === sel ? ' class="on"' : '') + '>' + esc(t) + ' (' + count(t) + ')</button>').join('') + '</div>' :
      '<p class="sb-hint">Tu n’as encore aucune table. Crée la première juste en dessous : c’est comme dessiner les colonnes d’un tableau vide.</p>') + '</div>';
    if (sel) {
      const c = tcols(sel), r = db.exec('SELECT * FROM ' + qid(sel) + ' LIMIT 100');
      h += '<div class="sb-card"><h2>👀 Dans « ' + esc(sel) + ' »</h2>' + (r.length ? grid(r[0]) : '<p class="sb-hint">La table est vide. Ajoute une ligne ci-dessous.</p>') +
        '<h2>➕ Ajouter une ligne</h2><div id="sbIns">' + c.map((k, i) => '<div class="sb-col"><label style="min-width:90px">' + esc(k.n) + ' <small>' + esc(k.t || '') + '</small></label><input data-i="' + i + '" placeholder="' + (k.pk ? 'laisse vide : numéro automatique' : 'valeur') + '" inputmode="' + (/INT|REAL/i.test(k.t) ? 'decimal' : 'text') + '"></div>').join('') +
        '</div><div class="sb-row"><button class="pri" id="sbAdd">Ajouter la ligne</button><button id="sbDrop">🗑 Jeter cette table</button></div></div>';
    }
    h += '<div class="sb-card"><h2>🧱 Nouvelle table</h2><p class="sb-hint">Donne un nom à ta table, puis décris chaque colonne (chaque tiroir).</p>' +
      '<div class="sb-col"><input type="text" id="sbTn" placeholder="Nom de la table (ex : animaux)" value="' + esc(tn) + '"></div>' +
      cols.map((c, i) => '<div class="sb-col" data-c="' + i + '"><input type="text" data-f="n" placeholder="colonne" value="' + esc(c.n) + '"><select data-f="t">' + ['INTEGER', 'REAL', 'TEXT'].map(t => '<option' + (c.t === t ? ' selected' : '') + '>' + t + '</option>').join('') + '</select>' +
        '<label><input type="checkbox" data-f="pk"' + (c.pk ? ' checked' : '') + '>clé</label><label><input type="checkbox" data-f="nn"' + (c.nn ? ' checked' : '') + '>obligatoire</label>' + (cols.length > 1 ? '<button class="sm" data-rm="' + i + '">✕</button>' : '') + '</div>').join('') +
      '<div class="sb-row"><button id="sbMore">+ Colonne</button><button class="pri" id="sbMake">Créer la table</button></div>' +
      '<p class="sb-hint" style="margin-top:8px">INTEGER = nombre entier · REAL = nombre à virgule · TEXT = du texte. « clé » = numéro unique de la ligne.</p></div>';
    h += '<div class="sb-card"><h2>✍️ Écrire en SQL</h2><p class="sb-hint">Écris toi-même : CREATE TABLE, INSERT, SELECT, UPDATE, DELETE, ALTER, DROP… Tout reste enregistré.</p><textarea id="sbSql" spellcheck="false" autocapitalize="off" placeholder="SELECT * FROM ma_table;">' + esc(lastQ) + '</textarea>' +
      '<div class="sb-row"><button class="pri" id="sbRun">▶ Exécuter</button><button id="sbEx">💡 Un exemple</button></div></div>';
    h += '<div class="sb-card" id="sbOut"' + (msg || last ? '' : ' hidden') + '><h2>Résultat</h2>' + (last ? grid(last) : '') + (msg ? '<div class="' + (msg[0] === '❌' || msg[0] === '⚠' ? 'sb-err' : 'sb-ok') + '">' + esc(msg) + '</div>' : '') + '</div>';
    h += '</div>';
    const keep = root.querySelector('.sb-body'); const sc = keep ? keep.scrollTop : 0;
    root.innerHTML = h; const nb = root.querySelector('.sb-body'); if (nb) nb.scrollTop = sc;
  }

  const readForm = () => {
    const n = root.querySelector('#sbTn'); if (n) tn = n.value;
    root.querySelectorAll('[data-c]').forEach(r => { const i = +r.dataset.c; cols[i] = { n: r.querySelector('[data-f=n]').value, t: r.querySelector('[data-f=t]').value, pk: r.querySelector('[data-f=pk]').checked ? 1 : 0, nn: r.querySelector('[data-f=nn]').checked ? 1 : 0 }; });
    const q = root.querySelector('#sbSql'); if (q) lastQ = q.value;
  };
  const clean = s => String(s).trim().replace(/\s+/g, '_').replace(/[^\p{L}\p{N}_]/gu, '');
  const lit = (v, t) => /INT|REAL/i.test(t) && v !== '' && !isNaN(Number(v.replace(',', '.'))) ? String(Number(v.replace(',', '.'))) : "'" + v.replace(/'/g, "''") + "'";

  function showOut() { const o = root.querySelector('#sbOut'); if (o) o.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }

  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.id === 'sbX') return close();
    readForm();
    if (t.dataset.t) { sel = sel === t.dataset.t ? null : t.dataset.t; msg = ''; last = null; return draw(); }
    if (t.dataset.rm) { cols.splice(+t.dataset.rm, 1); return draw(); }
    if (t.id === 'sbMore') { cols.push({ n: '', t: 'TEXT', pk: 0, nn: 0 }); return draw(); }
    if (t.id === 'sbMake') {
      const name = clean(tn), cs = cols.map(c => ({ ...c, n: clean(c.n) })).filter(c => c.n);
      if (!name) { msg = '❌ Donne un nom à ta table.'; last = null; draw(); return showOut(); }
      if (!cs.length) { msg = '❌ Ajoute au moins une colonne avec un nom.'; last = null; draw(); return showOut(); }
      const pks = cs.filter(c => c.pk).length;
      const sql = 'CREATE TABLE ' + qid(name) + ' (\n' + cs.map(c => '  ' + qid(c.n) + ' ' + c.t + (c.pk && pks === 1 ? ' PRIMARY KEY' : '') + (c.nn && !(c.pk && pks === 1) ? ' NOT NULL' : '')).join(',\n') + (pks > 1 ? ',\n  PRIMARY KEY (' + cs.filter(c => c.pk).map(c => qid(c.n)).join(', ') + ')' : '') + '\n);';
      run(sql);
      if (msg[0] !== '❌') { sel = name; tn = ''; cols = [{ n: 'id', t: 'INTEGER', pk: 1, nn: 0 }, { n: '', t: 'TEXT', pk: 0, nn: 0 }]; msg = '✅ Table « ' + name + ' » créée ! Voici la phrase SQL que j’ai écrite pour toi :\n' + sql; }
      draw(); return showOut();
    }
    if (t.id === 'sbAdd') {
      const c = tcols(sel), ins = [...root.querySelectorAll('#sbIns input')].map(i => i.value.trim());
      const use = c.map((k, i) => ({ k, v: ins[i] })).filter(x => !(x.v === '' && (x.k.pk || !x.k.nn)));
      const full = c.map((k, i) => ({ k, v: ins[i] })).filter(x => x.v !== '');
      const list = use.length ? use : full;
      const sql = list.length ? 'INSERT INTO ' + qid(sel) + ' (' + list.map(x => qid(x.k.n)).join(', ') + ') VALUES (' + list.map(x => lit(x.v, x.k.t)).join(', ') + ');' : 'INSERT INTO ' + qid(sel) + ' DEFAULT VALUES;';
      const q0 = lastQ; run(sql); lastQ = q0; if (msg[0] !== '❌') msg = '✅ Ligne ajoutée ! Phrase SQL : ' + sql;
      draw(); return showOut();
    }
    if (t.id === 'sbDrop') { if (!confirm('Jeter la table « ' + sel + ' » et toutes ses lignes ?')) return; const n = sel; run('DROP TABLE ' + qid(n) + ';'); sel = null; if (msg[0] !== '❌') msg = '✅ Table « ' + n + ' » jetée.'; draw(); return showOut(); }
    if (t.id === 'sbRun') { if (!lastQ.trim()) { msg = '❌ Écris d’abord une phrase SQL.'; last = null; } else run(lastQ); draw(); return showOut(); }
    if (t.id === 'sbEx') { lastQ = ts().length ? 'SELECT * FROM ' + qid(ts()[0]) + ';' : "CREATE TABLE animaux (id INTEGER PRIMARY KEY, nom TEXT, age INTEGER);\nINSERT INTO animaux (nom, age) VALUES ('Mimi', 3), ('Rex', 5);\nSELECT * FROM animaux;"; return draw(); }
    if (t.id === 'sbReset') { if (!confirm('Tout effacer : toutes tes tables et toutes tes lignes ?')) return; db = new SQLm.Database(); try { localStorage.removeItem(KEY); } catch (x) {} sel = null; msg = ''; last = null; lastQ = ''; return draw(); }
  });
  const ts = tables;

  async function open(sql) {
    root.classList.add('open');
    root.innerHTML = '<div class="sb-top"><button id="sbX">←</button><h1>🗄️ Mon bac à sable <em>SQL</em></h1></div><div class="sb-body"><div class="sb-card"><p class="sb-hint">⏳ Préparation du moteur SQL (une seule fois)…</p></div></div>';
    try { await init(); if (typeof sql === 'string') { run(sql); if (msg[0] !== '❌') msg = '✅ Tes tables sont créées ! Touche-les en haut pour voir leur contenu.'; } draw(); }
    catch (e) { root.querySelector('.sb-body').innerHTML = '<div class="sb-card"><div class="sb-err">Le moteur SQL n’a pas pu être chargé. Connecte-toi à internet une fois, puis réessaie.</div><div class="sb-row"><button class="pri" id="sbRetry">Réessayer</button></div></div>'; const r = root.querySelector('#sbRetry'); if (r) r.onclick = () => open(sql); }
  }
  function close() { root.classList.remove('open'); }
  window.openSandbox = open; window.closeSandbox = close;
})();
