/* ==========================================================================
   Xil'code — Interface : bibliothèque (langages + algorithmes) et exécution
   Chargé APRÈS le script principal (utilise cur, S, ta, load, gutter…)
   ========================================================================== */

/* ═════════════════════════ Mode « un seul langage » ═════════════════════════ */
function updMode() {
  const L = LANG[cur];
  if (!L || isWeb(cur)) { document.title = "Xil'code"; return; }
  ERR[cur] = ERR[cur] || {};
  $('#ctab').innerHTML = '<span>' + L.ic + '</span> main.' + L.ext + ' <i>' + esc(L.n) + '</i>';
  $('#otit').textContent = L.n;
  document.title = "Xil'code · " + L.n;
}

function openLang(id, code) {
  closeLib();
  const L = LANG[id]; if (!L) return;
  if (isWeb(id)) { load(id); return; }
  ERR[id] = {};
  if (S[id] == null || S[id] === '') S[id] = L.tpl;
  load(id);
  if (code != null) { hcommit(); ta.value = code; S[id] = code; render(); }
  hcommit(); hbtn(); save();
  clearOut();
  $('#st').style.color = '';
}

$('#ctab').onclick = () => openLib('lang');
$('#bLib').onclick = () => openLib();
$('#bLib2').onclick = () => { $('#menu').classList.remove('open'); openLib(); };
$('#bJ0').onclick = () => {
  $('#menu').classList.remove('open');
  const u = prompt('Adresse du serveur d’exécution (Judge0) utilisé pour C, Java, Rust, SQL…\nLaisse vide pour revenir au serveur public.', J0.base());
  if (u === null) return;
  try { if (u.trim()) localStorage.setItem('xb.j0', u.trim()); else localStorage.removeItem('xb.j0'); } catch (e) {}
  J0.cache = {};
  flash(u.trim() ? 'Serveur enregistré ✔' : 'Serveur public rétabli ✔');
};

/* ═════════════════════════ Exécution ═════════════════════════ */
let uiRunning = false, uiHooks = null, uiLastOut = '';
const lastRun = () => uiLastOut;
const inpEl = $('#inp');
try { inpEl.value = localStorage.getItem('xb.stdin') || ''; } catch (e) {}
inpEl.addEventListener('input', () => { try { localStorage.setItem('xb.stdin', inpEl.value); } catch (e) {} });

function clearOut() {
  $('#outt').innerHTML = '<div class="hint">Appuie sur ▶ pour exécuter ton code. Le résultat s’affichera ici.</div>';
  $('#ost').textContent = ''; $('#ost').className = '';
}
function setStatus(k, t) { const s = $('#ost'); s.className = k; s.textContent = t; }

async function runCode() {
  if (uiRunning) return;
  S[cur] = ta.value; save();
  const id = cur, L = LANG[id], code = S[id], stdin = inpEl.value, t0 = performance.now();
  ERR[id] = {}; gutter(lc);
  const out = $('#outt'); out.innerHTML = '';
  const pre = document.createElement('pre'); out.appendChild(pre);
  uiRunning = true; $('#bRun').disabled = true; $('#bStop').style.display = '';
  uiHooks = { userStop: false, onStatus: t => setStatus('run', t), maxMs: L.run === 'js' ? 8000 : 20000 };
  setStatus('run', '⏳ Exécution…');
  await new Promise(r => setTimeout(r, 30));
  let res;
  try {
    if (L.run === 'algo') {
      const r = Algo.run(code, { stdin, maxMs: 5000, prompt: m => window.prompt(m) });
      res = { out: r.out.join('\n') + (r.out.length ? '\n' : ''), err: r.error ? (r.phase === 'syntax' ? 'Erreur d’écriture : ' : 'Erreur à l’exécution : ') + r.error.msg : '', line: r.error ? r.error.line : 0 };
    } else if (L.run === 'py') res = await PyRun.run(code, stdin, uiHooks);
    else if (L.run === 'js') res = await JsRun.run(code, stdin, uiHooks);
    else res = await J0.run(L, code, stdin, uiHooks);
  } catch (e) { res = { out: '', err: 'Erreur inattendue : ' + (e && e.message || e), line: 0 }; }
  uiRunning = false; $('#bRun').disabled = false; $('#bStop').style.display = 'none';
  if (cur !== id) return;
  const o = res.out || '';
  pre.textContent = o.length > 60000 ? o.slice(0, 60000) + '\n… (affichage coupé)' : o;
  if (res.err) {
    const e = document.createElement('div'); e.className = 'err';
    const first = res.err.split('\n')[0];
    const ln = res.line > 0 ? res.line : 0;
    const rest = res.err.split('\n').slice(1).join('\n');
    e.innerHTML = '<b>✖ ' + (ln ? 'Erreur ligne ' + ln : 'Erreur') + '</b>' + (ln ? '<a data-goto="' + ln + '">Aller à la ligne ' + ln + '</a><br>' : '') + esc(first) + (rest ? '<code>' + esc(rest) + '</code>' : '');
    out.appendChild(e);
    if (ln) { ERR[id][ln] = first.slice(0, 160); gutter(lc); gotoLineQuiet(ln); }
    setStatus('bad', '✖ Erreur');
  } else {
    if (!o.trim()) { const h = document.createElement('div'); h.className = 'hint'; h.textContent = 'Ton programme s’est bien terminé, mais il n’a rien affiché. Utilise la commande d’affichage du langage pour voir un résultat.'; out.appendChild(h); }
    setStatus('ok', '✔ Terminé en ' + ((performance.now() - t0) / 1000).toFixed(2) + ' s');
  }
  uiLastOut = (o ? o.slice(-800) : '') + (res.err ? '\nERREUR : ' + res.err : '');
}
function gotoLineQuiet(n) { /* met la ligne en évidence sans voler le focus du clavier */
  const lh = parseFloat(getComputedStyle(ta).lineHeight) || 21; ta.scrollTop = Math.max(0, (n - 3) * lh); sync();
}
$('#outt').addEventListener('click', e => { const g = e.target.closest('[data-goto]'); if (g) gotoLine(+g.dataset.goto); });
$('#bStop').onclick = () => {
  if (!uiRunning || !uiHooks) return; uiHooks.userStop = true;
  const L = LANG[cur]; if (L.run === 'py') PyRun.stop(); else if (L.run === 'js') JsRun.stop(); else J0.stop();
};

/* ═════════════════════════ Bibliothèque ═════════════════════════ */
const lib = $('#lib');
const RUN_BADGE = { web: '🌐 aperçu en direct', algo: '⚡ hors-ligne', py: '🐍 dans le navigateur', js: '⚡ dans le navigateur', srv: '☁ via serveur' };
let libTab = 'lang', libQ = '', libAQ = '', libCat = 'all', libLvl = 0, libDetail = null, libLangSel = null, libScroll = 0;
try { libTab = localStorage.getItem('xb.libtab') || 'lang'; } catch (e) {}
const getDone = () => { try { return new Set(JSON.parse(localStorage.getItem('xb.done') || '[]')); } catch (e) { return new Set(); } };
const putDone = s => { try { localStorage.setItem('xb.done', JSON.stringify([...s])); } catch (e) {} };
const algoLabel = l => l === 'algo' ? 'Pseudo-code' : l === 'js' ? 'JavaScript' : LANG[l].n;

function openLib(tab) {
  if (tab) libTab = tab;
  libDetail = null; drawLib(); lib.classList.add('open');
}
function closeLib() { lib.classList.remove('open'); }
function libBack() { if (libDetail) { libDetail = null; drawBody(); const b = $('#lbBody'); if (b) b.scrollTop = libScroll; } else closeLib(); }

function drawLib() {
  lib.innerHTML =
    '<div class="lb-top"><button id="lbX" title="Fermer">✕</button><h1>Xil\'<em>code</em> · bibliothèque</h1></div>' +
    '<div class="lb-seg"><button data-tab="lang">🌍 Langages (' + LANGS.length + ')</button><button data-tab="algo">🧠 Algorithmes (' + ALGOS.length + ')</button></div>' +
    '<div class="lb-body" id="lbBody"></div>';
  drawBody();
}
function drawBody() {
  lib.querySelectorAll('.lb-seg button').forEach(b => b.classList.toggle('on', b.dataset.tab === libTab && !libDetail));
  const body = $('#lbBody'); if (!body) return;
  if (libDetail) { body.innerHTML = viewDetail(libDetail); body.scrollTop = 0; return; }
  if (libTab === 'lang') {
    body.innerHTML = '<input class="lb-search" id="lbq" type="search" placeholder="Chercher un langage (python, sql, jeux, bases…)" value="' + esc(libQ) + '" autocomplete="off"><div id="lbList">' + viewLang() + '</div>';
  } else {
    body.innerHTML = '<input class="lb-search" id="lbaq" type="search" placeholder="Chercher un algorithme (tri, pgcd, graphe…)" value="' + esc(libAQ) + '" autocomplete="off">' + chipsHtml() + '<div id="lbList">' + viewAlgos() + '</div>';
  }
}

function langCard(L) {
  return '<button class="lc' + (L.id === cur ? ' cur' : '') + '" data-lang="' + L.id + '" style="--c:' + L.col + '"><span class="t1"><span class="ic">' + L.ic + '</span>' + esc(L.n) + '</span><span class="d">' + esc(L.d) + '</span><span class="bd">' + RUN_BADGE[L.run] + '</span></button>';
}
function viewLang() {
  const q = fold(libQ.trim()); let h = '', any = false;
  if (!q) {
    h += '<div class="lb-hero"><b>Par où commencer ?</b><p>' + LANGS.length + ' langages et ' + ALGOS.length + ' algorithmes, classés du plus simple au plus avancé. Chaque langage s’ouvre avec un petit programme commenté, que tu peux lancer avec ▶.</p>' +
      '<div class="row"><button data-lang="algo">🧠 Pseudo-code</button><button data-lang="py">🐍 Python</button><button data-lang="html">🧱 HTML</button><button data-go="algo">📖 Algorithmes</button></div></div>';
  }
  CATS.forEach(c => {
    const list = LANGS.filter(L => L.cat === c.id && (!q || fold(L.n + ' ' + L.d + ' ' + c.n + ' ' + c.d).includes(q)));
    if (!list.length) return; any = true;
    h += '<div class="lb-cat"><h2>' + c.ic + ' ' + c.n + '</h2><span>' + c.d + '</span></div><div class="lb-grid">' + list.map(langCard).join('') + '</div>';
  });
  return any ? h : '<div class="lb-empty">Aucun langage ne correspond à « ' + esc(libQ) + ' ».</div>';
}

function chipsHtml() {
  const cnt = id => ALGOS.filter(a => id === 'all' || a.cat === id).length;
  return '<div class="lb-chips">' + [{ id: 'all', n: 'Tous', ic: '' }].concat(ALGO_CATS).map(c => '<button data-acat="' + c.id + '"' + (libCat === c.id ? ' class="on"' : '') + '>' + (c.ic ? c.ic + ' ' : '') + c.n + ' ' + cnt(c.id) + '</button>').join('') + '</div>' +
    '<div class="lb-chips">' + ['Tous niveaux', 'Débutant', 'Intermédiaire', 'Avancé'].map((n, i) => '<button data-alvl="' + i + '"' + (libLvl === i ? ' class="on"' : '') + '>' + n + '</button>').join('') + '</div>';
}
function viewAlgos() {
  const q = fold(libAQ.trim()), done = getDone();
  const list = ALGOS.filter(a => (libCat === 'all' || a.cat === libCat) && (!libLvl || a.lvl === libLvl) && (!q || fold(a.n + ' ' + a.d).includes(q)));
  if (!list.length) return '<div class="lb-empty">Aucun algorithme ne correspond.</div>';
  const nd = ALGOS.filter(a => done.has(a.id)).length;
  let h = nd ? '<div style="color:var(--m);font:12px system-ui;margin:0 0 10px">✓ ' + nd + ' / ' + ALGOS.length + ' algorithmes compris</div>' : '';
  const cat = {}; ALGO_CATS.forEach(c => cat[c.id] = c);
  let last = '';
  list.forEach(a => {
    if (libCat === 'all' && a.cat !== last) { last = a.cat; h += '<div class="lb-cat"><h2>' + cat[a.cat].ic + ' ' + cat[a.cat].n + '</h2><span>' + cat[a.cat].d + '</span></div>'; }
    h += '<button class="al" data-algo="' + a.id + '"><span class="t1">' + esc(a.n) + (done.has(a.id) ? '<span class="ok">✓</span>' : '') + '</span><span class="m"><span class="pill l' + a.lvl + '">' + ALGO_LVL[a.lvl] + '</span>' + (a.cx ? '<span class="pill cx">' + a.cx + '</span>' : '') + Object.keys(a.code).map(l => '<span class="pill">' + algoLabel(l) + '</span>').join('') + '</span></button>';
  });
  return h;
}

function viewDetail(id) {
  const a = ALGO[id], done = getDone(), langs = Object.keys(a.code).sort((x, y) => ALGO_LANGS.indexOf(x) - ALGO_LANGS.indexOf(y));
  if (!libLangSel || !a.code[libLangSel]) libLangSel = langs[0];
  const code = a.code[libLangSel], hlId = libLangSel;
  const same = ALGOS.filter(x => x.cat === a.cat), i = same.indexOf(a), prev = same[i - 1], next = same[i + 1];
  const cat = ALGO_CATS.find(c => c.id === a.cat);
  return '<div class="ad"><div style="color:var(--m);font:12px system-ui;margin-bottom:4px">' + cat.ic + ' ' + cat.n + '</div><h2>' + esc(a.n) + '</h2>' +
    '<div class="m"><span class="pill l' + a.lvl + '">' + ALGO_LVL[a.lvl] + '</span>' + (a.cx ? '<span class="pill cx" title="Complexité : le temps que met l’algorithme quand les données grandissent">' + a.cx + '</span>' : '') + '</div>' +
    '<p>' + esc(a.d) + '</p>' +
    '<div class="lt">' + langs.map(l => '<button data-dl="' + l + '"' + (l === libLangSel ? ' class="on"' : '') + '>' + algoLabel(l) + '</button>').join('') + '</div>' +
    '<pre>' + hl(code, hlId) + '</pre>' +
    '<div class="act"><button class="pri" data-act="try">▶ Essayer dans l’éditeur</button><button data-act="copy">Copier</button><button data-act="done">' + (done.has(a.id) ? '✓ Compris' : 'Marquer comme compris') + '</button></div>' +
    '<div class="nav">' + (prev ? '<button data-algo="' + prev.id + '">← ' + esc(prev.n) + '</button>' : '') + (next ? '<button data-algo="' + next.id + '">' + esc(next.n) + ' →</button>' : '') + '</div></div>';
}

lib.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.id === 'lbX') return closeLib();
  if (t.dataset.tab) { libTab = t.dataset.tab; libDetail = null; try { localStorage.setItem('xb.libtab', libTab); } catch (x) {} return drawBody(); }
  if (t.dataset.go) { libTab = t.dataset.go; libDetail = null; return drawBody(); }
  if (t.dataset.lang) return openLang(t.dataset.lang);
  if (t.dataset.acat) { libCat = t.dataset.acat; return drawBody(); }
  if (t.dataset.alvl) { libLvl = +t.dataset.alvl; return drawBody(); }
  if (t.dataset.algo) { if (!libDetail) libScroll = $('#lbBody').scrollTop; libDetail = t.dataset.algo; return drawBody(); }
  if (t.dataset.dl) { libLangSel = t.dataset.dl; const b = $('#lbBody'), y = b.scrollTop; drawBody(); b.scrollTop = y; return; }
  const act = t.dataset.act; if (!act || !libDetail) return;
  const a = ALGO[libDetail], code = a.code[libLangSel];
  if (act === 'copy') { try { navigator.clipboard.writeText(code); } catch (x) {} t.textContent = 'Copié ✓'; setTimeout(() => { t.textContent = 'Copier'; }, 1500); }
  else if (act === 'done') { const d = getDone(); if (d.has(a.id)) d.delete(a.id); else d.add(a.id); putDone(d); const b = $('#lbBody'), y = b.scrollTop; drawBody(); b.scrollTop = y; }
  else if (act === 'try') {
    const id = libLangSel === 'js' ? 'jsc' : libLangSel;
    openLang(id, code);
    if (['algo', 'py', 'js'].includes(LANG[id].run)) setTimeout(() => { if (cur === id) runCode(); }, 200);
    else flash('Appuie sur ▶ pour exécuter (ce langage utilise un serveur)');
  }
});
lib.addEventListener('input', e => {
  if (e.target.id === 'lbq') { libQ = e.target.value; $('#lbList').innerHTML = viewLang(); }
  else if (e.target.id === 'lbaq') { libAQ = e.target.value; $('#lbList').innerHTML = viewAlgos(); }
});

/* ═════════════════════════ Démarrage ═════════════════════════ */
(function () {
  let sv = ''; try { sv = localStorage.getItem('xb.lang') || ''; } catch (e) {}
  if (sv && LANG[sv] && !isWeb(sv)) openLang(sv);
  try { if (!localStorage.getItem('xb.seen2')) { localStorage.setItem('xb.seen2', '1'); setTimeout(() => flash('📚 Nouveau : tous les langages et algorithmes'), 900); } } catch (e) {}
})();
