/* ==========================================================================
   Xil'code — Interface du parcours d'apprentissage
   (progression, leçons, barre d'exercice, correction automatique, hors-ligne)
   Chargé après ui.js
   ========================================================================== */

/* ═════════════════════════ Progression ═════════════════════════ */
const PROG_KEY = 'xb.prog';
function getProg() {
  try { const p = JSON.parse(localStorage.getItem(PROG_KEY) || '{}'); return { ex: p.ex || {}, days: p.days || {}, xp: p.xp || 0, last: p.last || null }; }
  catch (e) { return { ex: {}, days: {}, xp: 0, last: null }; }
}
function putProg(p) { try { localStorage.setItem(PROG_KEY, JSON.stringify(p)); } catch (e) {} }
const dayKey = d => (d || new Date()).toLocaleDateString('sv');
const isPassed = (p, exId, trk) => !!p.ex[exId + ':' + trk];
function trackStats(trk) {
  const p = getProg(), T = TRK[trk]; let n = 0;
  allEx(trk).forEach(e => { if (isPassed(p, e.id, trk)) n++; });
  return { n, total: T.total, pct: T.total ? Math.round(100 * n / T.total) : 0 };
}
function lessonStats(l, trk) { const p = getProg(); return { n: l.ex.filter(e => isPassed(p, e.id, trk)).length, total: l.ex.length }; }
function streakDays(p) {
  let n = 0; const d = new Date();
  if (!p.days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (p.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function markPassed(exId, trk) {
  const p = getProg(), k = exId + ':' + trk, first = !p.ex[k];
  p.ex[k] = Date.now(); if (first) p.xp += 10;
  p.days[dayKey()] = 1; p.last = { trk, ex: exId };
  putProg(p); return first;
}

/* ═════════════════════════ Vues du parcours ═════════════════════════ */
let pathState = { v: 'home', trk: null, les: null };
const bar = pct => '<div class="pt-bar"><i style="width:' + pct + '%"></i></div>';

function pathView() {
  const p = getProg();
  if (pathState.v === 'lesson') return lessonView(p);
  if (pathState.v === 'track') return trackView(p);
  return homeView(p);
}

function homeView(p) {
  const st = streakDays(p);
  const nL = TRACKS.reduce((a, t) => a + t.lessons.length, 0), nE = TRACKS.reduce((a, t) => a + t.total, 0);
  let h = '<div class="pt-hero"><b>Apprends pas à pas, avec des images</b><p>' + TRACKS.length + ' parcours, ' + nL + ' leçons et ' + nE + ' exercices. Chaque leçon est expliquée simplement, avec des dessins et des exemples. Tes réponses sont corrigées tout de suite.</p>' +
    '<div class="pt-stats"><span>⭐ ' + p.xp + ' points</span><span>🔥 ' + st + ' jour' + (st > 1 ? 's' : '') + ' de suite</span></div></div>';
  if (p.last && TRK[p.last.trk] && exOf(p.last.ex, p.last.trk)) {
    const nx = nextExercise(p.last.ex, p.last.trk);
    if (nx) h += '<button class="pt-resume" data-pres="1"><span>▶ Reprendre</span><b>' + TRK[p.last.trk].ic + ' ' + esc(nx.n) + '</b><i>Exercice ' + nx.num + ' · ' + TRK[p.last.trk].n + '</i></button>';
  }
  const GRP = [['base', 'Apprendre à programmer', 'Les bases, avec le langage de ton choix'], ['data', 'Bases de données', 'MCD, MCT, MLD, SQL : ranger et retrouver des informations'], ['web', 'Créer des sites web', 'HTML, CSS et JavaScript'], ['ia', 'Intelligence artificielle', 'Comment une machine apprend'], ['lang', 'Aller plus loin', 'Python avancé et d’autres langages']];
  GRP.forEach(([gid, gn, gd]) => {
  const list = TRACKS.filter(t => (t.grp || 'base') === gid); if (!list.length) return;
  h += '<div class="pt-grp">' + gn + '<small>' + gd + '</small></div>';
  list.forEach(t => {
    const s = trackStats(t.id);
    h += '<button class="pt-card" data-ptrk="' + t.id + '" style="--c:' + t.col + '"><span class="ic">' + t.ic + '</span><span class="tx"><b>' + t.n + '</b><em>' + esc(t.d) + '</em>' + bar(s.pct) + '<small>' + s.n + ' / ' + s.total + ' exercices réussis' + (t.off === 'py' ? ' · 📶 hors-ligne après préparation' : ' · 📶 marche hors-ligne') + '</small></span></button>';
  });
  });
  h += offlineCard();
  h += '<button class="pt-back pt-back-b" data-pclose="1">✕ Fermer la bibliothèque et retourner à l’éditeur</button>';
  return h;
}

const engReady = () => { try { return Object.keys(LIBS).every(k => localStorage.getItem('xb.eng.' + k)); } catch (e) { return false; } };
function offlineCard() {
  let ready = false; try { ready = !!localStorage.getItem('xb.pyready'); } catch (e) {}
  return '<div class="pt-off" id="offCard"><b>📶 Utiliser sans connexion</b>' +
    '<ul><li>✔ <b>Web</b> (HTML, CSS, JavaScript), <b>pseudo-code</b> et <b>JavaScript (console)</b> : toujours disponibles</li>' +
    '<li>✔ <b>TypeScript</b> et <b>Lisp</b> : toujours disponibles, rien à télécharger</li>' +
    '<li>' + (ready ? '✔' : '⬇') + ' <b>Python</b> : ' + (ready ? 'prêt, il marche sans connexion' : 'à préparer une fois (≈ 10 Mo)') + '</li>' +
    '<li>' + (engReady() ? '✔' : '⬇') + ' <b>SQL, Lua, C et C++</b> : ' + (engReady() ? 'prêts, ils marchent sans connexion' : 'à préparer une fois (≈ 2 Mo)') + '</li>' +
    '<li>☁ <b>Java, Rust, Go, PHP, Ruby…</b> : ces langages ont besoin d’un serveur (donc d’internet). Tu peux toujours les lire, les écrire et les apprendre</li></ul>' +
    '<button class="pri" data-poff="py" id="bPyOff">' + (ready && engReady() ? '↻ Vérifier le hors-ligne' : '⬇ Tout préparer pour le hors-ligne') + '</button><div id="offMsg"></div></div>';
}

function trackView(p) {
  const T = TRK[pathState.trk], s = trackStats(T.id);
  let h = '<button class="pt-back" data-pback="home">← Tous les parcours</button><div class="pt-head" style="--c:' + T.col + '"><span class="ic">' + T.ic + '</span><div><h2>' + T.n + '</h2>' + bar(s.pct) + '<small>' + T.lessons.length + ' leçons · ' + s.n + ' / ' + s.total + ' exercices · ' + s.pct + ' %</small></div></div>';
  h += '<p class="pt-sub">' + esc(T.d) + '</p>';
  T.lessons.forEach(l => {
    const ls = lessonStats(l, T.id), done = ls.n === ls.total;
    h += '<button class="pt-les' + (done ? ' done' : '') + '" data-ples="' + l.id + '" style="--c:' + T.col + '"><span class="num">' + (done ? '✓' : l.num) + '</span><span class="tx"><b>' + l.ic + ' ' + esc(l.n) + '</b><small>' + ls.n + ' / ' + ls.total + ' exercices</small></span><span class="ch">›</span></button>';
  });
  return h;
}

/* texte avec un peu de mise en forme : **gras** et `code` */
const mx = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');

/* Une leçon = une histoire en blocs : {p} {h} {fig} {ex,p,code,fig} {code} {say} {tip} {warn} {recap} */
function storyHtml(l, T) {
  const lang = T.ed === 'jsc' ? 'js' : T.ed === 'htmlx' ? 'html' : T.ed;
  let blocks = l.story || LESSON_STORY[l.id] || [{ p: l.intro }, { p: l.txt }, l.demo ? { code: l.demo } : null].filter(Boolean);
  // leçons communes : l'histoire est la même pour tous les langages, puis on montre le programme dans le langage du parcours
  if (!l.story && LESSON_STORY[l.id]) blocks = blocks.concat([{ ex: 'En ' + T.n.replace('Algorithmique', 'pseudo-code'), p: l.txt, code: l.demo }]);
  return blocks.map((b0, i) => {
    let h = ''; const b = typeof b0.code === 'object' && b0.code ? Object.assign({}, b0, { code: b0.code[T.id] }) : b0;
    if (typeof b0.code === 'object' && b0.code && !b.code) { if (!b.p && !b.fig) return ''; }
    if (b.h) h += '<h3>' + mx(b.h) + '</h3>';
    if (b.say) return '<div class="pt-say"><span class="mascot">🦊</span><div>' + mx(b.say) + '</div></div>';
    if (b.tip) return '<div class="pt-box tip"><b>💡 Astuce</b><p>' + mx(b.tip) + '</p></div>';
    if (b.warn) return '<div class="pt-box warn"><b>⚠️ Attention</b><p>' + mx(b.warn) + '</p></div>';
    if (b.recap) return '<div class="pt-box recap"><b>✅ À retenir</b><ul>' + b.recap.map(x => '<li>' + mx(x) + '</li>').join('') + '</ul></div>';
    const card = !!b.ex;
    if (card) h += '<div class="pt-exm"><b>🔎 Exemple : ' + mx(b.ex) + '</b>';
    if (b.p) h += '<p>' + mx(b.p) + '</p>';
    if (b.fig) h += b.fig;
    if (b.code) h += '<pre>' + hl(b.code, lang) + '</pre>' + (b.run === false ? '' : '<div class="act"><button data-pcode="' + i + '">▶ ' + (T.ed === 'htmlx' ? 'Voir le résultat' : 'Essayer ce code') + '</button></div>');
    if (b.code && T.ed === 'htmlx') { const src = /<html|<!doctype/i.test(b.code) ? b.code : '<!DOCTYPE html><meta charset="utf-8"><body style="font:16px system-ui;margin:12px">' + b.code; h += '<div class="pt-browser"><div class="bar"><i></i><i></i><i></i><span>ma-page.html</span></div><iframe sandbox="allow-scripts" srcdoc="' + esc(src).replace(/"/g, '&quot;') + '"></iframe></div>'; }
    if (b.out && !(T.ed === 'htmlx' && /^\(/.test(b.out))) h += '<div class="pt-res"><span>Résultat</span><pre>' + esc(b.out) + '</pre></div>';
    if (card) h += '</div>';
    return h;
  }).join('');
}

function lessonView(p) {
  const T = TRK[pathState.trk], l = lesOf(T.id, pathState.les), ls = lessonStats(l, T.id);
  const L = T.lessons, i = L.indexOf(l), prev = L[i - 1], next = L[i + 1];
  let h = '<div class="ad pt-lesson"><button class="pt-back" data-pback="track">← Retour au parcours</button><div style="color:var(--m);font:12px system-ui;margin-bottom:4px">' + T.ic + ' ' + T.n + ' · Leçon ' + l.num + ' sur ' + L.length + '</div>' +
    '<h2>' + l.ic + ' ' + esc(l.n) + '</h2>' + storyHtml(l, T) +
    '<div class="lb-cat"><h2>🎯 Exercices</h2><span>' + ls.n + ' / ' + ls.total + ' réussis</span></div>';
  l.ex.forEach(e => {
    const ok = isPassed(p, e.id, T.id);
    h += '<button class="al pt-ex' + (ok ? ' ok' : '') + '" data-pex="' + e.id + '"><span class="t1">' + (ok ? '✓ ' : '') + (e.kind === 'qcm' ? 'Question ' : 'Exercice ') + e.num + ' · ' + esc(e.n) + '<span class="ok">' + (ok ? 'Réussi' : 'À faire →') + '</span></span><span class="d" style="display:block;margin-top:5px;color:var(--m);font:13px/1.4 system-ui">' + esc(e.q) + '</span></button>';
  });
  h += '<button class="pt-back pt-back-b" data-pback="track">↩ Retour à la liste des leçons</button><div class="nav">' + (prev ? '<button data-ples="' + prev.id + '">← ' + esc(prev.n) + '</button>' : '') + (next ? '<button data-ples="' + next.id + '">' + esc(next.n) + ' →</button>' : '') + '</div></div>';
  return h;
}

/* retour (appelé par libBack) : renvoie true si on a reculé d'un cran */
function pathBack() {
  if (libTab !== 'path') return false;
  if (pathState.v === 'lesson') { pathState.v = 'track'; drawBody(); return true; }
  if (pathState.v === 'track') { pathState.v = 'home'; drawBody(); return true; }
  return false;
}

function nextExercise(exId, trk) {
  const all = allEx(trk), i = all.findIndex(e => e.id === exId), p = getProg();
  for (let k = 1; k <= all.length; k++) { const e = all[(i + k) % all.length]; if (e.id !== exId && !isPassed(p, e.id, trk)) return e; }
  return null;
}

/* ═════════════════════════ Clics dans la bibliothèque ═════════════════════════ */
lib.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t || libTab !== 'path') return;
  const d = t.dataset, body = $('#lbBody');
  if (d.pclose) closeLib();
  else if (d.pback) { pathState.v = d.pback; if (d.pback === 'home') pathState.trk = null; drawBody(); const bd = $('#lbBody'); if (bd) bd.scrollTop = 0; }
  else if (d.ptrk) { pathState = { v: 'track', trk: d.ptrk, les: null }; drawBody(); }
  else if (d.ples) { pathState.v = 'lesson'; pathState.les = d.ples; drawBody(); }
  else if (d.pex) startExercise(d.pex, pathState.trk);
  else if (d.pcode) { const T = TRK[pathState.trk], l = lesOf(T.id, pathState.les), b = (l.story || LESSON_STORY[l.id] || [])[+d.pcode]; const code = b && (typeof b.code === 'object' ? b.code[T.id] : b.code); if (code) { openLang(T.ed, code); setTimeout(() => { if (cur === T.ed) runCode(); }, 200); } }
  else if (d.pdemo) {
    const T = TRK[pathState.trk], l = lesOf(T.id, pathState.les);
    openLang(T.ed, l.demo); setTimeout(() => { if (cur === T.ed) runCode(); }, 200);
  }
  else if (d.pres) { const p = getProg(), nx = p.last && nextExercise(p.last.ex, p.last.trk); if (nx) startExercise(nx.id, p.last.trk); }
  else if (d.poff) prepareOffline(t);
});

async function prepareOffline(btn) {
  const msg = $('#offMsg'); btn.disabled = true;
  const upd = (f, name) => { btn.textContent = '⏳ Téléchargement… ' + Math.round(f * 100) + ' %'; };
  const fails = [];
  upd(0);
  try { await PyRun.prefetch((f, n) => upd(f * 0.8, n)); } catch (er) { fails.push('Python'); }
  try { await Eng.prefetch(f => upd(0.8 + f * 0.2)); } catch (er) { (er.bad || ['SQL / Lua / C / C++']).forEach(x => fails.push(x)); window.__offWhy = (er.why || []).join('\n'); }
  if (!fails.length) { btn.textContent = '✔ Tout est prêt hors-ligne'; msg.textContent = 'C’est fait ! Python, SQL, Lua, C et C++ marchent maintenant sans connexion, même si tu fermes l’appli.'; msg.className = 'ok'; }
  else { btn.disabled = false; btn.textContent = '⬇ Réessayer'; msg.textContent = 'Impossible de télécharger : ' + fails.join(', ') + '. Vérifie ta connexion internet et réessaie.'; msg.className = 'bad'; if (window.__offWhy) { const pre = document.createElement('pre'); pre.style.cssText = 'white-space:pre-wrap;font:11px/1.4 monospace;margin-top:8px;opacity:.8'; pre.textContent = 'Détail technique (à me montrer) :\n' + window.__offWhy; msg.appendChild(pre); } }
}

/* ═════════════════════════ Exercice en cours ═════════════════════════ */
let EXS = null;           // { id, trk, ed }
let exKeep = false;       // vrai pendant qu'on ouvre un exercice (pour ne pas le quitter)
const exCodeKey = (id, trk) => 'xb.exc.' + id + ':' + trk;
const saveEx = () => { try { if (EXS) localStorage.setItem('xb.exs', JSON.stringify(EXS)); else localStorage.removeItem('xb.exs'); } catch (e) {} };

function startExercise(id, trk) {
  const ex = exOf(id, trk), T = TRK[trk], ed = T.ed;
  S[cur] = ta.value;
  // on met de côté le code libre de l'élève, pour le lui rendre en quittant l'exercice
  if (!EXS || EXS.ed !== ed) { try { if (S[ed] && S[ed] !== LANG[ed].tpl) localStorage.setItem('xb.free.' + ed, S[ed]); else localStorage.removeItem('xb.free.' + ed); } catch (e) {} }
  let code = ex.start == null ? null : ex.start; try { code = localStorage.getItem(exCodeKey(id, trk)) || code; } catch (e) {}
  exKeep = true; EXS = { id, trk, ed, picks: [] }; openLang(ed, code); exKeep = false;
  saveEx(); renderExbar();
  setStatus('', ''); $('#outt').innerHTML = ex.kind === 'qcm' ? '<div class="hint">Choisis ta réponse dans le cadre orange en haut. L’éditeur reste libre pour essayer des choses.</div>' : '<div class="hint">Écris ton programme, puis appuie sur « ✔ Vérifier ». Tu peux aussi le lancer avec ▶ pour voir ce qu’il affiche.</div>';
  if (ex.kind === 'dom') { try { runCode(); } catch (e) {} }
}

function exQuit() {
  if (!EXS) return;
  const { ed } = EXS; EXS = null; saveEx();
  let free = ''; try { free = localStorage.getItem('xb.free.' + ed) || ''; localStorage.removeItem('xb.free.' + ed); } catch (e) {}
  S[ed] = free || LANG[ed].tpl;
  if (cur === ed) { ta.value = S[ed]; render(); hcommit(); }
  renderExbar();
}

function renderExbar() {
  const el = $('#exbar'), on = !!EXS && cur === EXS.ed && !isWeb(cur);
  document.body.classList.toggle('exo', on);
  if (!on) { el.innerHTML = ''; return; }
  const ex = exOf(EXS.id, EXS.trk), done = isPassed(getProg(), EXS.id, EXS.trk);
  let h = '<div class="ex-h"><b>' + (ex.kind === 'qcm' ? '❓ Question ' : '🎯 Exercice ') + ex.num + ' · ' + esc(ex.n) + (done ? ' <span class="okk">✓ réussi</span>' : '') + '</b><button id="exX" title="Quitter l’exercice">✕</button></div>' +
    '<div class="ex-q">' + mx(ex.q) + '</div>';
  if (ex.kind === 'qcm') {
    const multi = [].concat(ex.ans).length > 1, picks = EXS.picks || [], res = EXS.res;
    h += (multi ? '<div class="ex-q"><i>Plusieurs réponses sont justes.</i></div>' : '') + ex.choices.map((c, i) => '<button class="ex-ch' + (picks.includes(i) ? ' sel' : '') + (res ? ([].concat(ex.ans).includes(i) ? ' good' : picks.includes(i) ? ' bad' : '') : '') + '" data-ch="' + i + '">' + mx(c) + '</button>').join('') +
      '<div class="ex-a">' + (multi ? '<button class="pri" id="exVal">✔ Valider</button>' : '') + '<button id="exHint">💡 Indice</button></div><div id="exMsg"></div>';
  } else h += '<div class="ex-a"><button class="pri" id="exCheck">✔ Vérifier</button><button id="exHint">💡 Indice</button><button id="exSol">👁 Solution</button></div><div id="exMsg"></div>';
  el.innerHTML = h;
}

function qcmDone(ok) {
  const { id, trk } = EXS, ex = exOf(id, trk); EXS.res = true;
  let first = false; if (ok) first = markPassed(id, trk);
  renderExbar();
  const nx = nextExercise(id, trk);
  $('#exMsg').innerHTML = '<div class="ex-note ' + (ok ? 'okn' : 'badn') + '">' + (ok ? '🎉 <b>Bravo !</b>' + (first ? ' <em>+10 points</em>' : '') : '✖ <b>Pas tout à fait.</b> La bonne réponse est en vert.') + '<br>' + mx(ex.why || '') + '</div>' +
    (ok ? '<div class="ex-next">' + (nx ? '<button class="pri" id="exNext">Suite → ' + nx.num + '</button>' : '<b>🏁 Parcours terminé !</b>') + '<button id="exDone">Retour au parcours</button></div>' : '<div class="ex-next"><button class="pri" id="exAgain">↻ Réessayer</button></div>');
  setStatus(ok ? 'ok' : 'bad', ok ? '✔ Réussi' : '✖ Raté');
}

$('#exbar').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t || !EXS) return;
  const ex = exOf(EXS.id, EXS.trk);
  if (t.id === 'exX') { exQuit(); clearOut(); }
  else if (t.id === 'exCheck') exCheck();
  else if (t.dataset.ch !== undefined) {
    if (EXS.res) return; const i = +t.dataset.ch, multi = [].concat(ex.ans).length > 1;
    if (multi) { EXS.picks = EXS.picks.includes(i) ? EXS.picks.filter(x => x !== i) : EXS.picks.concat(i); renderExbar(); }
    else { EXS.picks = [i]; qcmDone(gradeQcm(ex, [i])); }
  }
  else if (t.id === 'exVal') { if (!EXS.picks.length) return; qcmDone(gradeQcm(ex, EXS.picks)); }
  else if (t.id === 'exAgain') { EXS.picks = []; EXS.res = false; renderExbar(); }
  else if (t.id === 'exHint') { $('#exMsg').innerHTML = '<div class="ex-note">💡 ' + mx(ex.hint || 'Relis la leçon, la réponse y est.') + '</div>'; }
  else if (t.id === 'exSol') {
    $('#exMsg').innerHTML = '<div class="ex-note">👁 Une solution possible (essaie d’abord de trouver seul !) :<pre>' + esc(ex.sol) + '</pre></div>';
  } else if (t.id === 'exNext') {
    const nx = nextExercise(EXS.id, EXS.trk); if (nx) startExercise(nx.id, EXS.trk);
  } else if (t.id === 'exDone') { exQuit(); openLib('path'); }
});
ta.addEventListener('input', () => { if (EXS && cur === EXS.ed) { try { localStorage.setItem(exCodeKey(EXS.id, EXS.trk), ta.value); } catch (e) {} } });

function runnerFor(lang) {
  if (lang === 'algo') return (c, i) => { const r = Algo.run(c, { stdin: i, maxMs: 2500 }); return { out: r.out.join('\n'), err: r.error ? 'Ligne ' + r.error.line + ' : ' + r.error.msg : '' }; };
  if (lang === 'py') return (c, i) => PyRun.run(c, i, { maxMs: 10000 });
  if (lang === 'jsc') return (c, i) => JsRun.run(c, i, { maxMs: 4000 });
  // autres langages : moteur du navigateur si possible, sinon serveur d'exécution
  return async (c, i) => {
    const L = LANG[lang];
    if (Eng.has(lang)) { const r = await Eng.run(L, c, i, { maxMs: 15000 }); if (!r.unavailable) return r; }
    if (navigator.onLine === false) return { out: '', err: 'Pas de connexion : ce langage a besoin d’internet (ou de son moteur préparé hors-ligne).' };
    return J0.run(L, c, i, {});
  };
}

async function exCheck() {
  if (!EXS || uiRunning) return;
  const { id, trk, ed } = EXS, ex = exOf(id, trk), out = $('#outt');
  S[ed] = ta.value; save(); try { localStorage.setItem(exCodeKey(id, trk), ta.value); } catch (e) {}
  uiRunning = true; $('#bRun').disabled = true; $('#exCheck').disabled = true;
  const nT = (ex.tests || ex.checks).length;
  if (ex.kind === 'dom') { await examDom(ex, id, trk); return; }
  out.innerHTML = '<div class="hint">⏳ Vérification de ton programme sur ' + nT + ' test' + (nT > 1 ? 's' : '') + '…</div>'; setStatus('run', '⏳ Vérification…');
  await new Promise(r => setTimeout(r, 30));
  let g; try { g = await gradeExercise(ex, ta.value, runnerFor(ed), ed); } catch (er) { g = { ok: false, passed: 0, total: ex.tests.length, fail: { input: '', want: '', got: '', err: String(er && er.message || er) } }; }
  uiRunning = false; $('#bRun').disabled = false;
  if (!EXS || EXS.id !== id) return;
  const b = $('#exCheck'); if (b) b.disabled = false;
  if (g.ok) {
    const first = markPassed(id, trk), nx = nextExercise(id, trk);
    out.innerHTML = '<div class="ex-ok"><b>🎉 Bravo !</b><span>Ton programme réussit les ' + g.total + ' tests.' + (first ? ' <em>+10 points</em>' : '') + '</span></div>';
    setStatus('ok', '✔ Réussi');
    renderExbar();
    $('#exMsg').innerHTML = '<div class="ex-next">' + (nx ? '<button class="pri" id="exNext">Exercice suivant → ' + nx.num + '</button>' : '<b>🏁 Tu as terminé tout le parcours ' + TRK[trk].n + ' !</b>') + '<button id="exDone">Retour au parcours</button></div>';
    if (navigator.vibrate) try { navigator.vibrate(40); } catch (e) {}
  } else {
    const f = g.fail, show = s => (s === '' ? '<i>(rien)</i>' : esc(s)).replace(/\n/g, '<br>');
    out.innerHTML = '<div class="err"><b>✖ Pas encore ! ' + g.passed + ' test' + (g.passed > 1 ? 's' : '') + ' réussi' + (g.passed > 1 ? 's' : '') + ' sur ' + g.total + '</b>' +
      (f.input !== '' ? 'Avec l’entrée :<code>' + show(f.input) + '</code>' : 'Sans entrée.') +
      'Ton programme devait afficher :<code>' + show(f.want) + '</code>' +
      (f.err ? 'Mais il a rencontré une erreur :<code>' + esc(f.err) + '</code>' : 'Mais il a affiché :<code>' + show(f.got) + '</code>') + '</div>';
    setStatus('bad', '✖ ' + g.passed + ' / ' + g.total);
  }
}

/* Exercice « page web » : on affiche la page, puis on vérifie ce qu'elle contient */
async function examDom(ex, id, trk) {
  const out = $('#outt'); uiRunning = true; $('#bRun').disabled = true;
  out.innerHTML = '<iframe class="dompv" sandbox="allow-scripts allow-same-origin" title="Aperçu"></iframe>';
  const fr = out.firstChild;
  const loaded = new Promise(r => { fr.onload = () => setTimeout(r, 350); });
  fr.srcdoc = ta.value; await loaded;
  let g; try { g = gradeDom(ex, fr.contentDocument, fr.contentWindow); } catch (er) { g = { ok: false, total: ex.checks.length, passed: 0, fails: ['La page n’a pas pu être vérifiée : ' + er.message] }; }
  uiRunning = false; $('#bRun').disabled = false;
  if (!EXS || EXS.id !== id) return;
  const b = $('#exCheck'); if (b) b.disabled = false;
  const msg = document.createElement('div');
  if (g.ok) {
    const first = markPassed(id, trk), nx = nextExercise(id, trk);
    msg.className = 'ex-ok'; msg.innerHTML = '<b>🎉 Bravo !</b><span>Ta page contient tout ce qu’il faut.' + (first ? ' <em>+10 points</em>' : '') + '</span>';
    setStatus('ok', '✔ Réussi'); renderExbar();
    $('#exMsg').innerHTML = '<div class="ex-next">' + (nx ? '<button class="pri" id="exNext">Exercice suivant → ' + nx.num + '</button>' : '<b>🏁 Parcours terminé !</b>') + '<button id="exDone">Retour au parcours</button></div>';
  } else {
    msg.className = 'err'; msg.innerHTML = '<b>✖ Pas encore ! ' + g.passed + ' contrôle' + (g.passed > 1 ? 's' : '') + ' réussi' + (g.passed > 1 ? 's' : '') + ' sur ' + g.total + '</b>Il manque :<code>' + g.fails.map(esc).join('<br>') + '</code>';
    setStatus('bad', '✖ ' + g.passed + ' / ' + g.total);
  }
  out.appendChild(msg);
}

/* Restauration au démarrage */
(function () {
  try {
    const raw = localStorage.getItem('xb.exs'); if (!raw) return;
    const s = JSON.parse(raw);
    if (s && TRK[s.trk] && exOf(s.id, s.trk) && TRK[s.trk].ed === s.ed && cur === s.ed) { s.picks = []; EXS = s; renderExbar(); }
    else localStorage.removeItem('xb.exs');
  } catch (e) {}
})();
