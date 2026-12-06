/* ==========================================================================
   Xil'code — Interface : bibliothèque (langages + algorithmes) et exécution
   Chargé APRÈS le script principal (utilise cur, S, ta, load, gutter…)
   ========================================================================== */

/* ═════════════════════════ Mode « un seul langage » ═════════════════════════ */
function updMode() {
  const L = LANG[cur];
  if (window.renderExbar) renderExbar();
  if (!L || isWeb(cur)) { document.title = "Xil'code"; return; }
  ERR[cur] = ERR[cur] || {};
  $('#ctab').innerHTML = '<span>' + L.ic + '</span> main.' + L.ext + ' <i>' + esc(L.n) + '</i>';
  $('#otit').textContent = L.n;
  document.title = "Xil'code · " + L.n;
}

function openLang(id, code) {
  if (!(typeof exKeep!=='undefined'&&exKeep) && window.exQuit) exQuit();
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
$('#bMer').onclick = () => { $('#menu').classList.remove('open'); openMerise(); };
$('#bSbx').onclick = () => { $('#menu').classList.remove('open'); openSandbox(); };
$('#bLib2').onclick = () => { $('#menu').classList.remove('open'); openLib(); };
$('#bOff').onclick = () => { $('#menu').classList.remove('open'); if (typeof pathState!=='undefined') pathState = { v: 'home', trk: null, les: null }; openLib('path'); setTimeout(() => { const c = $('#offCard'); if (c) c.scrollIntoView({ block: 'center' }); }, 60); };
$('#bJ0').onclick = async () => {
  $('#menu').classList.remove('open');
  const u = await xAsk('Adresse du serveur utilisé pour C, Java, Rust, SQL…\nLaisse vide pour revenir au serveur public.', { value: J0.base(), title: '☁ Serveur d’exécution', ok: 'Enregistrer', empty: true });
  if (u === null) return;
  try { if (u.trim()) localStorage.setItem('xb.j0', u.trim()); else localStorage.removeItem('xb.j0'); } catch (e) {}
  J0.cache = {};
  flash(u.trim() ? 'Serveur enregistré ✔' : 'Serveur public rétabli ✔');
};

/* ═════════════════════════ Boîtes de dialogue (à la place de celles du navigateur) ═════════════════════════ */
let xdRes = null;
function xdClose(v) { $('#xd').classList.remove('open'); const r = xdRes; xdRes = null; if (r) r(v); }
function xAsk(msg, o) {
  o = o || {};
  return new Promise(res => {
    if (xdRes) xdClose(null);
    xdRes = res; const d = $('#xd'), i = $('#xdI');
    d.classList.remove('alert'); $('#xdT').textContent = o.title || 'Xil’code';
    $('#xdM').textContent = msg; i.value = o.value || ''; i.placeholder = o.ph || ''; i.inputMode = o.mode || 'text';
    $('#xdOk').textContent = o.ok || 'OK'; $('#xdNo').textContent = o.no || 'Annuler';
    d.classList.add('open'); setTimeout(() => { i.focus(); i.select(); }, 60);
  });
}
function xAlert(msg, title) {
  return new Promise(res => { if (xdRes) xdClose(null); xdRes = res; const d = $('#xd'); d.classList.add('alert', 'open'); $('#xdT').textContent = title || 'Xil’code'; $('#xdM').textContent = msg; $('#xdOk').textContent = 'Compris'; setTimeout(() => $('#xdOk').focus(), 60); });
}
$('#xd .box').addEventListener('submit', e => { e.preventDefault(); xdClose($('#xd').classList.contains('alert') ? true : $('#xdI').value); });
$('#xdNo').onclick = () => xdClose(null);
$('#xd').addEventListener('mousedown', e => { if (e.target.id === 'xd') xdClose(null); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#xd').classList.contains('open')) xdClose(null); });
$('#bUndo2').onclick = () => { $('#menu').classList.remove('open'); $('#bUndo').click(); };
$('#bRedo2').onclick = () => { $('#menu').classList.remove('open'); $('#bRedo').click(); };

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

function domHtml(code) { return code; }
async function runCode() {
  if (uiRunning) return;
  S[cur] = ta.value; save();
  if (LANG[cur].run === 'dom') { const o = $('#outt'); o.innerHTML = '<iframe class="dompv" sandbox="allow-scripts allow-same-origin" title="Aperçu"></iframe>'; o.firstChild.srcdoc = domHtml(S[cur]); setStatus('ok', '✔ Aperçu mis à jour'); return; }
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
      // Si le programme demande une valeur qu'on n'a pas, on la demande dans une boîte à nous, puis on relance (même résultat, déterministe)
      let extra = '', r, asked = 0;
      for (;;) {
        let ask = null;
        r = Algo.run(code, { stdin: stdin + (stdin && !stdin.endsWith('\n') && extra ? '\n' : '') + extra, maxMs: 5000, prompt: m => { ask = m; return null; } });
        if (!(ask && r.error) || ++asked > 200) break;
        const v = await xAsk(ask, { title: '⌨ Ton programme demande une valeur', ok: 'Valider', ph: 'Tape la valeur' });
        if (v === null) { r = { out: [], error: { line: 0, msg: 'Saisie annulée : le programme attendait une valeur.' } }; break; }
        extra += v + '\n';
      }
      res = { out: r.out.join('\n') + (r.out.length ? '\n' : ''), err: r.error ? (r.phase === 'syntax' ? 'Erreur d’écriture : ' : 'Erreur à l’exécution : ') + r.error.msg : '', line: r.error ? r.error.line : 0 };
    } else if (L.run === 'py') res = await PyRun.run(code, stdin, uiHooks);
    else if (L.run === 'js') res = await JsRun.run(code, stdin, uiHooks);
    else {
      // 1) moteur dans le navigateur (aucun serveur)  2) sinon serveur d'exécution public
      if (typeof Eng !== 'undefined' && Eng.has(id)) { res = await Eng.run(L, code, stdin, uiHooks); if (!res.unavailable) { /* terminé */ } else res = null; }
      if (!res) {
        if (navigator.onLine === false) res = { out: '', err: 'Pas de connexion : le moteur de ' + L.n + ' n’est pas encore téléchargé sur cet appareil.\nConnecte-toi une fois, puis touche « 📶 Utiliser sans connexion » (dans le menu ⚙) pour le garder. Sans connexion, tu peux déjà utiliser : web, pseudo-code, JavaScript, TypeScript, Lisp et Python (si préparé).', line: 0 };
        else res = await J0.run(L, code, stdin, uiHooks);
      }
    }
  } catch (e) { res = { out: '', err: 'Erreur inattendue : ' + (e && e.message || e), line: 0 }; }
  uiRunning = false; $('#bRun').disabled = false; $('#bStop').style.display = 'none';
  if (res.err && !stdin.trim() && (L.run === 'py' || L.run === 'js') && /input\s*\(|prompt\s*\(|readline|stdin/.test(code)) res.err += '\nAstuce : ton programme lit une valeur. Écris-la dans « Entrée du programme » (une valeur par ligne), puis relance ▶.';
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
  const L = LANG[cur]; if (L.run === 'py') PyRun.stop(); else if (L.run === 'js') JsRun.stop(); else { if (typeof Eng !== 'undefined') Eng.stop(); JsRun.stop(); J0.stop(); }
};

/* ═════════════════════════ Bibliothèque ═════════════════════════ */
const lib = $('#lib');
const runBadge = L => (typeof Eng !== 'undefined' && L.run === 'srv' && Eng.has(L.id)) ? (Eng.offlineNow(L.id) ? '⚡ dans le navigateur · hors-ligne' : '⚡ dans le navigateur') : RUN_BADGE[L.run];
const RUN_BADGE = { web: '🌐 aperçu en direct', algo: '⚡ hors-ligne', py: '🐍 dans le navigateur', js: '⚡ dans le navigateur', srv: '☁ via serveur · internet' };
let libTab = 'path', libQ = '', libAQ = '', libCat = 'all', libLvl = 0, libDetail = null, libLangSel = null, libScroll = 0;
try { libTab = localStorage.getItem('xb.libtab') || 'lang'; } catch (e) {}
const getDone = () => { try { return new Set(JSON.parse(localStorage.getItem('xb.done') || '[]')); } catch (e) { return new Set(); } };
const putDone = s => { try { localStorage.setItem('xb.done', JSON.stringify([...s])); } catch (e) {} };
const algoLabel = l => l === 'algo' ? 'Pseudo-code' : l === 'js' ? 'JavaScript' : LANG[l].n;

function openLib(tab) {
  if (tab) libTab = tab;
  libDetail = null; drawLib(); lib.classList.add('open');
}
function closeLib() { lib.classList.remove('open'); }
function libBack() { if (window.pathBack && pathBack()) return; if (libDetail) { libDetail = null; drawBody(); const b = $('#lbBody'); if (b) b.scrollTop = libScroll; } else closeLib(); }

function drawLib() {
  lib.innerHTML =
    '<div class="lb-top"><button id="lbX" title="Fermer">✕</button><h1>Xil\'<em>code</em> · bibliothèque</h1><button id="lbMer" title="Atelier Merise">🧩 Merise</button><button id="lbSbx" title="Mon bac à sable SQL">🗄️ Mes tables</button></div>' +
    '<div class="lb-seg"><button data-tab="path">🎓 Parcours</button><button data-tab="lang">🌍 Langages</button><button data-tab="algo">🧠 Algos</button></div>' +
    '<div class="lb-body" id="lbBody"></div>';
  drawBody();
}
function drawBody() {
  lib.querySelectorAll('.lb-seg button').forEach(b => b.classList.toggle('on', b.dataset.tab === libTab && !libDetail));
  const body = $('#lbBody'); if (!body) return;
  if (libDetail) { body.innerHTML = viewDetail(libDetail); body.scrollTop = 0; return; }
  if (libTab === 'path') {
    body.innerHTML = pathView();
  } else if (libTab === 'lang') {
    body.innerHTML = '<input class="lb-search" id="lbq" type="search" placeholder="Chercher un langage (python, sql, jeux, bases…)" value="' + esc(libQ) + '" autocomplete="off"><div id="lbList">' + viewLang() + '</div>';
  } else {
    body.innerHTML = '<input class="lb-search" id="lbaq" type="search" placeholder="Chercher un algorithme (tri, pgcd, graphe…)" value="' + esc(libAQ) + '" autocomplete="off">' + chipsHtml() + '<div id="lbList">' + viewAlgos() + '</div>';
  }
}

function langCard(L) {
  return '<button class="lc' + (L.id === cur ? ' cur' : '') + '" data-lang="' + L.id + '" style="--c:' + L.col + '"><span class="t1"><span class="ic">' + L.ic + '</span>' + esc(L.n) + '</span><span class="d">' + esc(L.d) + '</span><span class="bd">' + runBadge(L) + '</span></button>';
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
  if (t.id === 'lbMer') { closeLib(); return openMerise(); }
  if (t.id === 'lbSbx') { closeLib(); return openSandbox(); }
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

/* ===== Affichage : thèmes, taille, mise en page ===== */
const THEMES = [
  { id: '', n: 'Cuivre', d: 'Le thème d’origine', bg: '#150c08', t: '#efe6d6', a: '#e8622a', k: '#d98e7e', s: '#a9c98f' },
  { id: 'tableau', n: 'Tableau', d: 'Craie sur ardoise', bg: '#0f1f19', t: '#eaf1e6', a: '#f2c14e', k: '#f2a7a0', s: '#9fd8a0' },
  { id: 'papier', n: 'Papier', d: 'Cahier à carreaux', bg: '#fbf8ef', t: '#25283a', a: '#2f4fc7', k: '#b3394a', s: '#2e7d4f' },
  { id: 'nuit', n: 'Nuit', d: 'Bleu profond', bg: '#0b0e17', t: '#e4e8f5', a: '#7aa2ff', k: '#f09ab0', s: '#8fd9b0' }
];
const THEME_BAR = { '': '#150c08', tableau: '#0f1f19', papier: '#fbf8ef', nuit: '#0b0e17' };
let LOOK = {};
try { LOOK = JSON.parse(localStorage.getItem('xb.look') || '{}'); } catch (e) {}
const saveLook = () => { try { localStorage.setItem('xb.look', JSON.stringify(LOOK)); } catch (e) {} };
function applyLook() {
  const h = document.documentElement;
  if (LOOK.th) h.dataset.theme = LOOK.th; else delete h.dataset.theme;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = THEME_BAR[LOOK.th || ''];
  if (LOOK.fs) { h.style.setProperty('--fs', LOOK.fs + 'px'); h.style.setProperty('--lh', Math.round(LOOK.fs * 1.5) + 'px'); }
  else { h.style.removeProperty('--fs'); h.style.removeProperty('--lh'); }
  document.body.classList.toggle('nogut', LOOK.gut === 0);
  document.body.classList.toggle('swap', !!LOOK.swap);
  document.body.classList.toggle('compact', !!LOOK.compact);
  drawAff();
  try { render(); } catch (e) {}
}
function drawAff() {
  $('#thm').innerHTML = THEMES.map(t =>
    '<button data-th="' + t.id + '" class="' + ((LOOK.th || '') === t.id ? 'on' : '') + '">' +
    '<span class="pre" style="background:' + t.bg + ';color:' + t.t + '"><b style="color:' + t.k + '">function</b> <span style="color:' + t.a + '">salut</span>()\n<b style="color:' + t.k + '">return</b> <span style="color:' + t.s + '">"Xil"</span></span>' +
    '<span class="nm">' + t.n + '<small>' + t.d + '</small></span></button>').join('');
  const cs = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs'));
  document.querySelectorAll('#fsz button').forEach(b => b.classList.toggle('on', LOOK.fs ? +b.dataset.fs === LOOK.fs : +b.dataset.fs === 14 && !LOOK.fs));
  const on = { gut: LOOK.gut !== 0, swap: !!LOOK.swap, compact: !!LOOK.compact };
  document.querySelectorAll('#aff [data-tg]').forEach(b => { const v = on[b.dataset.tg]; b.classList.toggle('on', v); b.textContent = v ? 'Oui' : 'Non'; });
}
function setTheme(id, ev) {
  if ((LOOK.th || '') === id) return;
  const go = () => { LOOK.th = id; saveLook(); applyLook(); };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const r = ev && ev.clientX != null ? ev : { clientX: innerWidth / 2, clientY: 0 };
    document.documentElement.style.setProperty('--vx', r.clientX + 'px');
    document.documentElement.style.setProperty('--vy', r.clientY + 'px');
    document.startViewTransition(go);
  } else go();
}
const openAff = () => { $('#menu').classList.remove('open'); drawAff(); $('#aff').classList.add('open'); };
$('#bAff').onclick = openAff;
$('#affX').onclick = () => $('#aff').classList.remove('open');
$('#aff').addEventListener('click', e => {
  if (e.target.id === 'aff') return $('#aff').classList.remove('open');
  const t = e.target.closest('[data-th],[data-fs],[data-tg]'); if (!t) return;
  if (t.dataset.th !== undefined) return setTheme(t.dataset.th, e);
  if (t.dataset.fs) { LOOK.fs = +t.dataset.fs === 14 ? 0 : +t.dataset.fs; saveLook(); return applyLook(); }
  const k = t.dataset.tg;
  if (k === 'gut') LOOK.gut = LOOK.gut === 0 ? 1 : 0; else LOOK[k] = !LOOK[k];
  saveLook(); applyLook();
});
applyLook();
