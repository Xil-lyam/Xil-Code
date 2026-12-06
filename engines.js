/* ==========================================================================
   Xil'code — moteurs « sans serveur » : tout s'exécute dans le navigateur
   - TypeScript : on retire les types puis on lance comme du JavaScript (aucun téléchargement)
   - Lisp       : interpréteur Common Lisp (sous-ensemble pédagogique) écrit pour Xil'code
   - SQL        : SQLite (sql.js, WebAssembly)         ┐ téléchargés une fois,
   - Lua        : Lua 5.3 (fengari)                     ├ puis gardés en cache
   - C / C++    : JSCPP (interpréteur C++ en JavaScript)┘ → fonctionnent hors-ligne
   Chargé AVANT le script principal (comme runner.js).
   ========================================================================== */

/* ═════════════════════════ TypeScript → JavaScript (types effacés, lignes conservées) ═════════════════════════ */
function stripTS(src) {
  const n = src.length, out = src.split('');
  const blank = (a, b) => { for (let i = a; i < b && i < n; i++) if (out[i] !== '\n') out[i] = ' '; };
  // 1) masque : même longueur, mais chaînes et commentaires remplacés par des « _ » (on ne touche pas à leur contenu)
  const m = src.split(''); const tplStack = [];
  for (let i = 0; i < n; i++) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') m[i++] = ' '; i--; }
    else if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2), end = e < 0 ? n : e + 2; for (let k = i; k < end; k++) if (src[k] !== '\n') m[k] = ' '; i = end - 1; }
    else if (c === '"' || c === "'") { let k = i + 1; while (k < n && src[k] !== c && src[k] !== '\n') { if (src[k] === '\\') { m[k] = '_'; k++; } if (k < n) m[k] = '_'; k++; } i = k; }
    else if (c === '`') { let k = i + 1, d = 0; while (k < n && !(src[k] === '`' && d === 0)) { if (src[k] === '\\') { m[k] = '_'; k++; } else if (src[k] === '$' && src[k + 1] === '{') d++; else if (src[k] === '}' && d > 0) d--; if (k < n && src[k] !== '\n') m[k] = '_'; k++; } i = k; }
  }
  const t = m.join('');
  const isId = c => /[\w$]/.test(c || '');
  const skipWs = i => { while (i < n && /\s/.test(t[i])) i++; return i; };
  const prevNon = i => { i--; while (i >= 0 && /\s/.test(t[i])) i--; return i; };
  // saute un type à partir de i ; renvoie l'indice juste après
  function skipType(i, inParam) {
    const first = t[skipWs(i)], start = i; let d = 0, ang = 0, seenArrow = false;
    for (; i < n; i++) {
      const c = t[i];
      if (c === '{' && d === 0 && ang === 0) { const p = prevNon(i); if (p >= start && !'|&:<,(>'.includes(t[p]) && !(t[p] === '=' )) return i; d++; continue; }
      if (c === '(' || c === '[' || c === '{') d++;
      else if (c === ')' || c === ']' || c === '}') { if (d === 0) return i; d--; }
      else if (c === '<') ang++;
      else if (c === '>' && t[i - 1] !== '=') { if (ang > 0) ang--; }
      else if (d === 0 && ang === 0) {
        if (c === ',' || c === ';' ) return i;
        if (c === '=' ) { if (t[i + 1] === '>') { if (first === '(' && !seenArrow) { seenArrow = true; i++; continue; } return i; } return i; }
        if (c === '\n') { const p = prevNon(i), q = skipWs(i); if (!('|&'.includes(t[p]) || '|&'.includes(t[q]))) return i; }
        if (c === '{' ) return i;
      }
    }
    return n;
  }
  function matchClose(i) { // i sur « ( [ { » -> indice du fermant
    const o = t[i], cl = { '(': ')', '[': ']', '{': '}' }[o]; let d = 0;
    for (let k = i; k < n; k++) { if (t[k] === o) d++; else if (t[k] === cl) { d--; if (d === 0) return k; } }
    return n - 1;
  }
  let m1;
  // 2) interface X { … }  /  declare …
  const reI = /\b(?:export\s+)?(?:declare\s+)?interface\s+[\w$]+[^{;]*\{/g;
  while ((m1 = reI.exec(t))) { const e = matchClose(m1.index + m1[0].length - 1); blank(m1.index, e + 1); reI.lastIndex = e + 1; }
  // 3) type X<T> = … ;
  const reT = /\b(?:export\s+)?(?:declare\s+)?type\s+[\w$]+\s*(?:<[^=]*>)?\s*=/g;
  while ((m1 = reT.exec(t))) { let e = skipType(m1.index + m1[0].length); if (t[e] === ';') e++; blank(m1.index, e); reT.lastIndex = e; }
  // 4) enum simple -> objet
  const reE = /\b(?:export\s+)?(?:const\s+)?enum\s+([\w$]+)\s*\{/g;
  while ((m1 = reE.exec(t))) {
    const o = m1.index + m1[0].length - 1, e = matchClose(o), body = src.slice(o + 1, e);
    let next = 0, parts = [];
    body.split(',').forEach(p => { p = p.trim(); if (!p) return; const mm = /^([\w$]+)\s*(?:=\s*([\s\S]+))?$/.exec(p); if (!mm) return;
      let v; if (mm[2] !== undefined) { v = mm[2].trim(); if (/^-?\d+$/.test(v)) next = +v + 1; else next = NaN; } else v = String(next++);
      parts.push([mm[1], v]); });
    const code = 'var ' + m1[1] + ' = {' + parts.map(([k, v]) => '"' + k + '":' + v).join(',') + '}; ' + parts.map(([k, v]) => /^-?\d+$/.test(v) ? m1[1] + '[' + v + ']="' + k + '";' : '').join('');
    blank(m1.index, e + 1); out[m1.index] = code;
    reE.lastIndex = e + 1;
  }
  // 5) implements / abstract / modificateurs / export
  for (const re of [/\bimplements\s+[^{]+(?=\{)/g, /\babstract\s+(?=class)/g, /\bexport\s+default\s+(?=(?:class|function|async))/g, /\bexport\s+(?=(?:const|let|var|function|class|async))/g, /\bdeclare\s+(?:const|let|var|function)[^;\n]*;?/g])
    while ((m1 = re.exec(t))) blank(m1.index, m1.index + m1[0].length);
  // méthodes abstraites, « catch (e: any) », propriétés déclarées dans le constructeur
  const reAbs = /\babstract\s+[\w$]+\s*(?:<[^>]*>)?\s*\([^)]*\)\s*(?::[^;{]*)?;/g;
  while ((m1 = reAbs.exec(t))) blank(m1.index, m1.index + m1[0].length);
  const reCa = /\bcatch\s*\(\s*[\w$]+\s*(:[^)]*)\)/g;
  while ((m1 = reCa.exec(t))) { const a = m1.index + m1[0].indexOf(m1[1]); blank(a, a + m1[1].length); }
  const reCt = /\bconstructor\s*\(/g;
  while ((m1 = reCt.exec(t))) {
    const po = m1.index + m1[0].length - 1, pc = matchClose(po), ps = t.slice(po + 1, pc);
    const names = []; const rp = /(?:^|,)\s*(?:(?:public|private|protected|readonly)\s+)+([\w$]+)/g; let q; while ((q = rp.exec(ps))) names.push(q[1]);
    if (!names.length) continue;
    const bo = skipWs(pc + 1); if (t[bo] !== '{') continue;
    const be = matchClose(bo), body = t.slice(bo, be), sup = /\bsuper\s*\(/.exec(body);
    let at = bo + 1; const assign = names.map(x => 'this.' + x + '=' + x + ';').join('');
    if (sup) { const sc = matchClose(bo + sup.index + sup[0].length - 1); at = sc + 1; if (t[at] === ';') at++; }
    out[at] = (out[at] === '\n' ? '' : '') + assign + (out[at] === undefined ? '' : out[at]);
  }
  const reMod = /\b(?:public|private|protected|readonly|override)\s+(?=[\w$#\[])/g;
  while ((m1 = reMod.exec(t))) blank(m1.index, m1.index + m1[0].length);
  // 6) variables : let x: T = …
  const reV = /\b(?:let|const|var)\s+([\w$]+)\s*(!?)\s*:/g;
  while ((m1 = reV.exec(t))) { const c = m1.index + m1[0].length - 1; const e = skipType(c + 1); blank(c - m1[2].length, e); reV.lastIndex = e; }
  const reThis = /\(\s*(this\s*:[^,)]+,?)/g;
  while ((m1 = reThis.exec(t))) { const a = m1.index + m1[0].indexOf(m1[1]); blank(a, a + m1[1].length); }
  // 7) paramètres et types de retour : (a: T, b?: U = 1): R => / {
  for (let i = 0; i < n; i++) {
    if (t[i] !== '(') continue;
    const p = prevNon(i); let w = ''; { let k = p; while (k >= 0 && isId(t[k])) k--; w = t.slice(k + 1, p + 1); }
    if (['if', 'while', 'for', 'switch', 'catch', 'with', 'return', 'typeof', 'await'].includes(w)) continue;
    const close = matchClose(i), after = skipWs(close + 1);
    const looksFn = t[after] === '{' || (t[after] === '=' && t[after + 1] === '>') || (t[after] === ':' && w !== '' ? true : t[after] === ':');
    if (!looksFn) continue;
    if (t[after] === ':') { // type de retour
      const e = skipType(after + 1); let ee = e; if (t[ee] === '=' && t[ee + 1] === '>') { /* flèche : garde */ }
      // un « : » après « ) » dans un appel ternaire (a ? f(x) : y) n'est pas un type de retour : on vérifie la suite
      const nx = t[skipWs(e)] === '{' || (t[e] === '=' && t[e + 1] === '>') || t[skipWs(e)] === ';' && /\b(abstract)\b/.test(t.slice(Math.max(0, i - 40), i));
      if (!nx) continue;
      blank(after, e);
    }
    // paramètres
    let k = i + 1, depth = 0;
    while (k < close) {
      const c = t[k];
      if (c === '(' || c === '[' || c === '{') { const mc = matchClose(k); k = mc + 1; continue; }
      if (c === '<') { let d = 1, q = k + 1; while (q < close && d > 0) { if (t[q] === '<') d++; else if (t[q] === '>' && t[q - 1] !== '=') d--; q++; } k = q; continue; }
      if (c === '?' && /\s*:/.test(t.slice(k + 1, k + 4)) ) { const q = skipWs(k + 1); const e = skipType(q + 1); blank(k, e); k = e; continue; }
      if (c === ':') { const e = skipType(k + 1); blank(k, e); k = e; continue; }
      if (c === '=' ) { // valeur par défaut : on saute jusqu'à la virgule
        let q = k + 1, dd = 0; while (q < close) { const cc = t[q]; if ('([{'.includes(cc)) dd++; else if (')]}'.includes(cc)) dd--; else if (cc === ',' && dd === 0) break; q++; } k = q; continue; }
      k++;
    }
    // générique juste avant : function f<T>(
    if (t[p] === '>') { let d = 0, q = p; for (; q >= 0; q--) { if (t[q] === '>') d++; else if (t[q] === '<') { d--; if (d === 0) break; } } if (q > 0 && isId(t[q - 1])) blank(q, p + 1); }
  }
  // 8) « as T », « x! », <T> sur les appels, paramètre « this: T »
  const reAs = /\s+(?:as|satisfies)\s+(?:const\b|(?=[\w$({\[]))/g;
  while ((m1 = reAs.exec(t))) { const st = m1.index; let e; if (/as\s+const$/.test(m1[0])) e = st + m1[0].length; else e = skipType(st + m1[0].length); blank(st, e); reAs.lastIndex = e; }
  const reNN = /([\w$)\]])!(?=[.\[;,)\s])(?!=)/g;
  while ((m1 = reNN.exec(t))) { if (!/^\s*[=]/.test(t.slice(m1.index + 2, m1.index + 4)) || true) blank(m1.index + 1, m1.index + 2); }
  const reG = /([\w$])\s*<([\w$\s,.<>\[\]|&?]*)>(?=\s*\()/g;
  while ((m1 = reG.exec(t))) { if (/^(if|while|for|switch|return)$/.test(m1[1])) continue; const a = m1.index + m1[0].indexOf('<'); blank(a, a + m1[2].length + 2); }
  // 9) class A<T> extends B<T>
  const reC = /\bclass\s+[\w$]+\s*(<[^{]*?>)/g;
  while ((m1 = reC.exec(t))) { const a = m1.index + m1[0].indexOf(m1[1]); blank(a, a + m1[1].length); }
  // 10) propriétés de classe :  nom: Type;   nom?: Type = v;
  const reCl = /\bclass\b[^{]*\{/g;
  while ((m1 = reCl.exec(t))) {
    const o = m1.index + m1[0].length - 1, e = matchClose(o); let depth = 0;
    for (let k = o + 1; k < e; k++) {
      const c = t[k];
      if ('([{'.includes(c)) { k = matchClose(k); continue; }
      if (depth === 0 && /[\w$#]/.test(c) && (k === o + 1 || /[\s;}]/.test(t[k - 1]))) {
        const mm = /^(static\s+)?([\w$#]+)\s*([?!]?)\s*:/.exec(t.slice(k, k + 80));
        if (mm) { const colon = k + mm[0].length - 1, te = skipType(colon + 1); const hasInit = t[te] === '='; if (hasInit) blank(k + (mm[1] || '').length + mm[2].length, te); else { blank(k, te); if (t[te] === ';') blank(te, te + 1); } k = te; }
      }
    }
    reCl.lastIndex = o + 1;
  }
  return out.join('');
}

/* ═════════════════════════ Lisp (Common Lisp, sous-ensemble) ═════════════════════════ */
const Lisp = (() => {
  class Sym { constructor(n) { this.n = n; } toString() { return this.n; } }
  const symtab = new Map(), S = n => { n = n.toUpperCase(); let s = symtab.get(n); if (!s) symtab.set(n, s = new Sym(n)); return s; };
  const NIL = S('NIL'), T = S('T');
  class Cons { constructor(a, d) { this.a = a; this.d = d; } }
  class Fn { constructor(name, params, body, env) { Object.assign(this, { name, params, body, env }); } }
  class Err extends Error { constructor(m, line) { super(m); this.line = line || 0; } }
  const isList = x => x === NIL || x instanceof Cons;
  const arr = l => { const r = []; while (l instanceof Cons) { r.push(l.a); l = l.d; } return r; };
  const list = (...xs) => xs.reduceRight((d, a) => new Cons(a, d), NIL);
  const fromArr = (xs, tail = NIL) => xs.reduceRight((d, a) => new Cons(a, d), tail);
  const truthy = x => x !== NIL && x !== false && x !== undefined;
  const bool = b => b ? T : NIL;

  function read(src) {
    let i = 0, line = 1; const out = [];
    function skip() { for (;;) { const c = src[i]; if (c === '\n') { line++; i++; } else if (c === ' ' || c === '\t' || c === '\r') i++; else if (c === ';') { while (i < src.length && src[i] !== '\n') i++; } else if (c === '#' && src[i + 1] === '|') { const e = src.indexOf('|#', i); const seg = src.slice(i, e < 0 ? src.length : e + 2); line += (seg.match(/\n/g) || []).length; i = e < 0 ? src.length : e + 2; } else break; } }
    function form() {
      skip(); const c = src[i], ln = line;
      if (c === undefined) throw new Err('Il manque une parenthèse fermante « ) » : la fin du programme est arrivée trop tôt.', ln);
      if (c === '(') { i++; const items = []; for (;;) { skip(); if (src[i] === undefined) throw new Err('Une parenthèse ouvrante « ( » (ligne ' + ln + ') n’est jamais fermée.', ln); if (src[i] === ')') { i++; break; } if (src[i] === '.' && /\s/.test(src[i + 1] || ' ')) { i++; const tail = form(); const l = fromArr(items, tail); l.line = ln; return l; } items.push(form()); } const l = fromArr(items); if (l instanceof Cons) l.line = ln; return l; }
      if (c === ')') throw new Err('Il y a une parenthèse fermante « ) » en trop.', ln);
      if (c === "'") { i++; return list(S('quote'), form()); }
      if (c === '`') { i++; return list(S('quasiquote'), form()); }
      if (c === ',') { i++; if (src[i] === '@') { i++; return list(S('unquote-splicing'), form()); } return list(S('unquote'), form()); }
      if (c === '#' && src[i + 1] === "'") { i += 2; return list(S('function'), form()); }
      if (c === '"') { let s = ''; i++; while (i < src.length && src[i] !== '"') { if (src[i] === '\\') { i++; const e = src[i]; s += e === 'n' ? '\n' : e === 't' ? '\t' : e; } else { if (src[i] === '\n') line++; s += src[i]; } i++; } if (i >= src.length) throw new Err('Un texte entre guillemets n’est pas fermé (il manque « " »).', ln); i++; return { str: s }; }
      let a = i; while (i < src.length && !/[\s()'"`,;]/.test(src[i])) i++;
      const tok = src.slice(a, i);
      if (/^[+-]?\d+$/.test(tok)) return parseInt(tok, 10);
      if (/^[+-]?(\d+\.\d*|\.\d+)(e[+-]?\d+)?$/i.test(tok) || /^[+-]?\d+e[+-]?\d+$/i.test(tok)) return parseFloat(tok);
      if (/^[+-]?\d+\/\d+$/.test(tok)) { const [p, q] = tok.split('/'); return +p / +q; }
      if (tok.startsWith('#\\')) { const nm = tok.slice(2); return { chr: nm.length === 1 ? nm : ({ space: ' ', newline: '\n', tab: '\t' }[nm.toLowerCase()] || nm[0]) }; }
      if (tok.startsWith(':')) return S(tok);
      return S(tok);
    }
    for (;;) { skip(); if (i >= src.length) break; out.push(form()); }
    return out;
  }

  const isStr = x => x && typeof x === 'object' && 'str' in x;
  const isChr = x => x && typeof x === 'object' && 'chr' in x;
  function show(x, esc) {
    if (x === NIL) return 'NIL'; if (x === T) return 'T';
    if (typeof x === 'number') return Number.isInteger(x) ? String(x) : String(+x.toPrecision(8)).replace(/e\+?/, 'e') + (String(x).includes('.') || String(x).includes('e') ? '' : '');
    if (isStr(x)) return esc ? JSON.stringify(x.str) : x.str;
    if (isChr(x)) return esc ? '#\\' + x.chr : x.chr;
    if (x instanceof Sym) return x.n;
    if (x instanceof Cons) { const parts = []; let l = x; while (l instanceof Cons) { parts.push(show(l.a, esc)); l = l.d; } if (l !== NIL) parts.push('.', show(l, esc)); return '(' + parts.join(' ') + ')'; }
    if (x instanceof Fn) return '#<FUNCTION ' + (x.name || 'LAMBDA') + '>';
    if (typeof x === 'function') return '#<FUNCTION ' + (x.nm || '') + '>';
    if (Array.isArray(x)) return '#(' + x.map(y => show(y, esc)).join(' ') + ')';
    if (x instanceof Map) return '#<HASH-TABLE>';
    return String(x);
  }
  const eql = (a, b) => a === b || (isStr(a) && isStr(b) && false) || (isChr(a) && isChr(b) && a.chr === b.chr);
  const equal = (a, b) => { if (eql(a, b)) return true; if (isStr(a) && isStr(b)) return a.str === b.str; if (a instanceof Cons && b instanceof Cons) return equal(a.a, b.a) && equal(a.d, b.d); return false; };

  function Env(parent) { this.v = new Map(); this.p = parent; }
  Env.prototype.find = function (s) { for (let e = this; e; e = e.p) if (e.v.has(s)) return e; return null; };
  Env.prototype.get = function (s) { const e = this.find(s); if (!e) throw new Err('La variable « ' + s.n.toLowerCase() + ' » n’existe pas (faute de frappe ? pas encore définie avec let, defvar ou defparameter ?)'); return e.v.get(s); };
  Env.prototype.set = function (s, x) { const e = this.find(s); (e || this.root()).v.set(s, x); return x; };
  Env.prototype.root = function () { let e = this; while (e.p) e = e.p; return e; };
  const funs = new Map(); // espace des noms des fonctions (Lisp-2 simplifié : on cherche aussi dans les variables)

  function run(src, opt = {}) {
    const out = []; let outBuf = ''; const t0 = Date.now(), maxMs = opt.maxMs || 5000; let steps = 0;
    const stdin = (opt.stdin || '').split('\n'); let li = 0;
    const put = s => { outBuf += s; let k; while ((k = outBuf.indexOf('\n')) >= 0) { out.push(outBuf.slice(0, k)); outBuf = outBuf.slice(k + 1); } };
    const G = new Env(null), F = new Map(); let curLine = 0;
    const num = (x, who) => { if (typeof x !== 'number') throw new Err('« ' + who + ' » attend des nombres, mais a reçu ' + show(x, true) + '.', curLine); return x; };
    const def = (names, f) => names.split(' ').forEach(n => { const g = (...a) => f(...a); g.nm = n; F.set(S(n), g); });
    const fold = (f, init) => (...a) => a.length === 0 ? init : a.reduce((x, y) => f(x, y));
    def('+', (...a) => a.reduce((x, y) => x + num(y, '+'), 0)); def('*', (...a) => a.reduce((x, y) => x * num(y, '*'), 1));
    def('-', (...a) => a.length === 1 ? -num(a[0], '-') : a.reduce((x, y) => num(x, '-') - num(y, '-')));
    def('/', (...a) => { const f = (x, y) => { if (num(y, '/') === 0) throw new Err('Division par zéro.', curLine); return x / y; }; return a.length === 1 ? f(1, a[0]) : a.reduce(f); });
    const cmp = (name, f) => def(name, (...a) => { for (let i = 0; i + 1 < a.length; i++) if (!f(num(a[i], name), num(a[i + 1], name))) return NIL; return T; });
    cmp('=', (a, b) => a === b); cmp('<', (a, b) => a < b); cmp('>', (a, b) => a > b); cmp('<=', (a, b) => a <= b); cmp('>=', (a, b) => a >= b);
    def('/=', (a, b) => bool(a !== b));
    def('mod', (a, b) => { if (b === 0) throw new Err('Division par zéro.', curLine); return ((a % b) + b) % b; }); def('rem', (a, b) => a % b);
    def('floor', (a, b = 1) => Math.floor(a / b)); def('ceiling', (a, b = 1) => Math.ceil(a / b)); def('round', (a, b = 1) => { const x = a / b, r = Math.round(x); return Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r; }); def('truncate', (a, b = 1) => Math.trunc(a / b));
    def('abs', Math.abs); def('sqrt', Math.sqrt); def('expt', Math.pow); def('exp', Math.exp); def('log', (a, b) => b ? Math.log(a) / Math.log(b) : Math.log(a)); def('sin', Math.sin); def('cos', Math.cos); def('tan', Math.tan); def('atan', Math.atan);
    def('min', Math.min); def('max', Math.max); def('1+', a => a + 1); def('1-', a => a - 1); def('gcd', (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); }); def('lcm', (a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return Math.abs(a * b) / Math.abs(x); });
    def('random', n => Number.isInteger(n) ? Math.floor(Math.random() * n) : Math.random() * n); def('float', a => a); def('pi', () => Math.PI);
    def('zerop', a => bool(a === 0)); def('plusp', a => bool(a > 0)); def('minusp', a => bool(a < 0)); def('evenp', a => bool(a % 2 === 0)); def('oddp', a => bool(Math.abs(a % 2) === 1));
    def('numberp', a => bool(typeof a === 'number')); def('integerp', a => bool(Number.isInteger(a))); def('stringp', a => bool(isStr(a))); def('symbolp', a => bool(a instanceof Sym)); def('listp', a => bool(isList(a))); def('consp', a => bool(a instanceof Cons)); def('atom', a => bool(!(a instanceof Cons))); def('null', a => bool(a === NIL)); def('not', a => bool(!truthy(a))); def('functionp', a => bool(typeof a === 'function' || a instanceof Fn)); def('characterp', a => bool(isChr(a)));
    def('eq', (a, b) => bool(a === b)); def('eql', (a, b) => bool(eql(a, b))); def('equal', (a, b) => bool(equal(a, b)));
    def('cons', (a, b) => new Cons(a, b)); def('car first', a => a === NIL ? NIL : (a instanceof Cons ? a.a : (() => { throw new Err('car attend une liste, pas ' + show(a, true), curLine); })())); def('cdr rest', a => a === NIL ? NIL : (a instanceof Cons ? a.d : (() => { throw new Err('cdr attend une liste, pas ' + show(a, true), curLine); })()));
    def('cadr second', a => arr(a)[1] ?? NIL); def('caddr third', a => arr(a)[2] ?? NIL); def('fourth', a => arr(a)[3] ?? NIL); def('cddr', a => a.d.d); def('caar', a => a.a.a);
    def('list', (...a) => fromArr(a)); def('list*', (...a) => fromArr(a.slice(0, -1), a[a.length - 1])); def('length', a => isStr(a) ? a.str.length : Array.isArray(a) ? a.length : arr(a).length);
    def('append', (...ls) => ls.length ? fromArr(ls.slice(0, -1).flatMap(arr), ls[ls.length - 1]) : NIL); def('reverse', a => isStr(a) ? { str: [...a.str].reverse().join('') } : fromArr(arr(a).reverse()));
    def('nth', (i, l) => arr(l)[i] ?? NIL); def('nthcdr', (i, l) => { while (i-- > 0 && l instanceof Cons) l = l.d; return l; }); def('last', l => { while (l instanceof Cons && l.d instanceof Cons) l = l.d; return l; }); def('butlast', l => fromArr(arr(l).slice(0, -1)));
    def('member', (x, l) => { while (l instanceof Cons) { if (equal(l.a, x)) return l; l = l.d; } return NIL; }); def('assoc', (k, l) => { for (const p of arr(l)) if (p instanceof Cons && equal(p.a, k)) return p; return NIL; });
    def('remove', (x, l) => fromArr(arr(l).filter(y => !equal(x, y)))); def('remove-duplicates', l => { const r = []; arr(l).forEach(x => { if (!r.some(y => equal(x, y))) r.push(x); }); return fromArr(r); });
    def('copy-list copy-seq copy-tree', a => isStr(a) ? { str: a.str } : fromArr(arr(a))); def('nreverse', a => fromArr(arr(a).reverse())); def('list-length', a => arr(a).length); def('char=', (a, b) => bool(a.chr === b.chr)); def('string-capitalize', s => ({ str: s.str.toLowerCase().replace(/(^|\W)(\w)/g, (_, a, b) => a + b.toUpperCase()) })); def('signum', a => Math.sign(a)); def('isqrt', a => Math.floor(Math.sqrt(a))); def('subst', (n, o, l) => fromArr(arr(l).map(x => x === o ? n : x))); def('adjoin', (x, l) => arr(l).some(y => equal(x, y)) ? l : new Cons(x, l)); def('union', (a, b) => fromArr([...arr(a), ...arr(b).filter(y => !arr(a).some(x => equal(x, y)))])); def('intersection', (a, b) => fromArr(arr(a).filter(x => arr(b).some(y => equal(x, y))))); def('set-difference', (a, b) => fromArr(arr(a).filter(x => !arr(b).some(y => equal(x, y))))); def('maphash', (f, h) => { h.forEach((v, k) => callf(f, typeof k === 'string' && k.startsWith('s:') ? { str: k.slice(2) } : k, v)); return NIL; });
    def('iota', (n, s = 0) => fromArr(Array.from({ length: n }, (_, i) => s + i))); def('make-list', n => fromArr(Array(n).fill(NIL)));
    const callf = (f, ...a) => { const fn = fnOf(f); return typeof fn === 'function' ? fn(...a) : applyFn(fn, a); };
    def('funcall', (f, ...a) => callf(f, ...a)); def('apply', (f, ...a) => callf(f, ...a.slice(0, -1), ...arr(a[a.length - 1])));
    def('mapcar', (f, ...ls) => { const as = ls.map(arr), n = Math.min(...as.map(x => x.length)); return fromArr(Array.from({ length: n }, (_, i) => callf(f, ...as.map(x => x[i])))); });
    def('mapc', (f, l) => { arr(l).forEach(x => callf(f, x)); return l; }); def('mapcan', (f, l) => fromArr(arr(l).flatMap(x => arr(callf(f, x)))));
    def('reduce', (f, l, ...o) => { const a = arr(l); const iv = o.indexOf(S(':initial-value')); if (iv >= 0) return a.reduce((x, y) => callf(f, x, y), o[iv + 1]); if (!a.length) return callf(f); return a.reduce((x, y) => callf(f, x, y)); });
    def('remove-if', (f, l) => fromArr(arr(l).filter(x => !truthy(callf(f, x))))); def('remove-if-not', (f, l) => fromArr(arr(l).filter(x => truthy(callf(f, x))))); def('find-if', (f, l) => arr(l).find(x => truthy(callf(f, x))) ?? NIL); def('position', (x, l) => { const i = arr(l).findIndex(y => equal(x, y)); return i < 0 ? NIL : i; });
    def('count-if', (f, l) => arr(l).filter(x => truthy(callf(f, x))).length); def('every', (f, l) => bool(arr(l).every(x => truthy(callf(f, x))))); def('some', (f, l) => { for (const x of arr(l)) { const r = callf(f, x); if (truthy(r)) return r; } return NIL; });
    def('sort', (l, f) => fromArr(arr(l).slice().sort((a, b) => truthy(callf(f, a, b)) ? -1 : truthy(callf(f, b, a)) ? 1 : 0))); def('subseq', (s, a, b) => isStr(s) ? { str: s.str.slice(a, b) } : fromArr(arr(s).slice(a, b)));
    def('string-upcase', s => ({ str: s.str.toUpperCase() })); def('string-downcase', s => ({ str: s.str.toLowerCase() })); def('string=', (a, b) => bool(a.str === b.str)); def('string<', (a, b) => bool(a.str < b.str)); def('string>', (a, b) => bool(a.str > b.str));
    def('concatenate', (_t, ...s) => ({ str: s.map(x => isStr(x) ? x.str : arr(x).map(c => c.chr).join('')).join('') })); def('char', (s, i) => ({ chr: s.str[i] })); def('char-code', c => c.chr.charCodeAt(0)); def('code-char', n => ({ chr: String.fromCharCode(n) })); def('string', x => ({ str: x instanceof Sym ? x.n : isChr(x) ? x.chr : show(x) })); def('char-upcase', c => ({ chr: c.chr.toUpperCase() }));
    def('parse-integer', s => { const v = parseInt(s.str, 10); if (isNaN(v)) throw new Err('« ' + s.str + ' » n’est pas un nombre entier.', curLine); return v; }); def('write-to-string princ-to-string', x => ({ str: show(x) })); def('prin1-to-string', x => ({ str: show(x, true) }));
    def('search', (a, b) => { const i = b.str.indexOf(a.str); return i < 0 ? NIL : i; }); def('string-trim', (_b, s) => ({ str: s.str.trim() })); def('coerce', (x, ty) => ty.n === 'LIST' ? fromArr(isStr(x) ? [...x.str].map(c => ({ chr: c })) : Array.isArray(x) ? x : arr(x)) : x);
    def('print', x => { put('\n' + show(x, true) + ' '); return x; }); def('prin1', x => { put(show(x, true)); return x; }); def('princ', x => { put(show(x)); return x; }); def('terpri fresh-line', () => { put('\n'); return NIL; }); def('write', x => { put(show(x, true)); return x; }); def('write-line', s => { put(show(s) + '\n'); return s; }); def('write-string', s => { put(show(s)); return s; });
    def('read-line', () => li < stdin.length ? { str: stdin[li++] } : NIL); def('read', () => { const l = li < stdin.length ? stdin[li++] : ''; const f = read(l)[0]; return f === undefined ? NIL : f; });
    def('make-hash-table', () => new Map()); def('gethash', (k, h) => { const key = isStr(k) ? 's:' + k.str : k; return h.has(key) ? h.get(key) : NIL; }); def('hash-table-count', h => h.size);
    def('make-array', n => Array(Array.isArray(n) ? n[0] : n).fill(0)); def('aref', (a, i) => { if (i < 0 || i >= a.length) throw new Err('Case ' + i + ' hors du tableau (il a ' + a.length + ' cases).', curLine); return a[i]; }); def('vector', (...a) => a);
    def('error', (m, ...a) => { throw new Err(fmt(m, a), curLine); }); def('identity', x => x); def('values', (...a) => a[0] ?? NIL); def('sleep', () => NIL);

    function fmt(ctl, args) {
      const s = isStr(ctl) ? ctl.str : show(ctl); let r = '', ai = 0;
      for (let i = 0; i < s.length; i++) {
        if (s[i] !== '~') { r += s[i]; continue; }
        i++; let num = ''; while (/[\d,]/.test(s[i])) num += s[i++];
        const c = s[i].toLowerCase();
        if (c === 'a') { const v = show(args[ai++]); r += num ? v.padStart(+num) : v; }
        else if (c === 's') r += show(args[ai++], true);
        else if (c === 'd') { const v = String(args[ai++]); r += num ? v.padStart(parseInt(num)) : v; }
        else if (c === 'f') { const v = args[ai++]; r += num ? Number(v).toFixed(parseInt(num.split(',').pop())) : String(v); }
        else if (c === 'b') r += (args[ai++]).toString(2); else if (c === 'x') r += (args[ai++]).toString(16).toUpperCase(); else if (c === 'o') r += (args[ai++]).toString(8);
        else if (c === '%' || c === '&') r += '\n'; else if (c === '~') r += '~'; else if (c === 'c') r += args[ai++].chr;
        else throw new Err('Directive de format inconnue : ~' + s[i], curLine);
      }
      return r;
    }
    def('format', (dest, ctl, ...a) => { const s = fmt(ctl, a); if (dest === T) { put(s); return NIL; } if (dest === NIL) return { str: s }; put(s); return NIL; });

    function fnOf(f) { if (typeof f === 'function' || f instanceof Fn) return f; if (f instanceof Sym) { if (F.has(f)) return F.get(f); if (G.find(f)) return G.get(f); throw new Err('La fonction « ' + f.n.toLowerCase() + ' » n’existe pas (faute de frappe ? pas encore définie avec defun ?)', curLine); } throw new Err(show(f, true) + ' n’est pas une fonction.', curLine); }
    function bindParams(fn, args, env) {
      const e = new Env(env); let i = 0, mode = 'req';
      for (const p of arr(fn.params)) {
        if (p === S('&optional')) { mode = 'opt'; continue; } if (p === S('&rest') || p === S('&body')) { mode = 'rest'; continue; } if (p === S('&key')) { mode = 'key'; continue; }
        if (mode === 'req') { if (i >= args.length) throw new Err('La fonction « ' + (fn.name || 'lambda').toLowerCase() + ' » attend plus de valeurs (' + args.length + ' reçues).', curLine); e.v.set(p, args[i++]); }
        else if (mode === 'opt') { if (p instanceof Cons) e.v.set(p.a, i < args.length ? args[i++] : evalx(p.d.a, e)); else e.v.set(p, i < args.length ? args[i++] : NIL); }
        else if (mode === 'rest') { e.v.set(p, fromArr(args.slice(i))); i = args.length; }
        else if (mode === 'key') { const nm = S(':' + (p instanceof Cons ? p.a : p).n); const k = args.indexOf(nm, i); e.v.set(p instanceof Cons ? p.a : p, k >= 0 ? args[k + 1] : (p instanceof Cons ? evalx(p.d.a, e) : NIL)); }
      }
      if (mode === 'req' && i < args.length) throw new Err('La fonction « ' + (fn.name || 'lambda').toLowerCase() + ' » reçoit trop de valeurs (' + args.length + ' au lieu de ' + arr(fn.params).length + ').', curLine);
      return e;
    }
    class Ret { constructor(name, v) { this.name = name; this.v = v; } }
    function applyFn(fn, args) {
      if (typeof fn === 'function') return fn(...args);
      const e = bindParams(fn, args, fn.env); let r = NIL;
      try { for (const b of arr(fn.body)) r = evalx(b, e); } catch (x) { if (x instanceof Ret && x.name === NIL && fn.name) return x.v; if (x instanceof Ret && x.name === S('%fn:' + fn.name)) return x.v; throw x; }
      return r;
    }
    const specials = {
      quote: (f) => f.d.a, function: (f, e) => fnOf(f.d.a instanceof Cons ? evalx(f.d.a, e) : f.d.a),
      if: (f, e) => truthy(evalx(f.d.a, e)) ? evalx(f.d.d.a, e) : (f.d.d.d instanceof Cons ? evalx(f.d.d.d.a, e) : NIL),
      when: (f, e) => truthy(evalx(f.d.a, e)) ? prog(f.d.d, e) : NIL, unless: (f, e) => truthy(evalx(f.d.a, e)) ? NIL : prog(f.d.d, e),
      progn: (f, e) => prog(f.d, e), and: (f, e) => { let r = T; for (const x of arr(f.d)) { r = evalx(x, e); if (!truthy(r)) return NIL; } return r; }, or: (f, e) => { for (const x of arr(f.d)) { const r = evalx(x, e); if (truthy(r)) return r; } return NIL; },
      cond: (f, e) => { for (const cl of arr(f.d)) { const t = evalx(cl.a, e); if (truthy(t)) return cl.d === NIL ? t : prog(cl.d, e); } return NIL; },
      case: (f, e) => { const k = evalx(f.d.a, e); for (const cl of arr(f.d.d)) { const ks = cl.a; if (ks === T || S('otherwise') === ks || (ks instanceof Cons ? arr(ks).some(x => eql(x, k) || equal(x, k)) : eql(ks, k))) return prog(cl.d, e); } return NIL; },
      let: (f, e) => { const n = new Env(e); for (const b of arr(f.d.a)) { if (b instanceof Cons) n.v.set(b.a, b.d === NIL ? NIL : evalx(b.d.a, e)); else n.v.set(b, NIL); } return prog(f.d.d, n); },
      'let*': (f, e) => { let n = e; for (const b of arr(f.d.a)) { const m = new Env(n); if (b instanceof Cons) m.v.set(b.a, b.d === NIL ? NIL : evalx(b.d.a, n)); else m.v.set(b, NIL); n = m; } return prog(f.d.d, new Env(n)); },
      setq: (f, e) => { let r = NIL; const a = arr(f.d); for (let i = 0; i < a.length; i += 2) r = e.set(a[i], evalx(a[i + 1], e)); return r; },
      setf: (f, e) => { let r = NIL; const a = arr(f.d); for (let i = 0; i < a.length; i += 2) { const p = a[i]; if (p instanceof Sym) r = e.set(p, evalx(a[i + 1], e)); else if (p instanceof Cons) { const h = p.a.n, v = evalx(a[i + 1], e); if (h === 'AREF') { const ar = evalx(p.d.a, e), ix = evalx(p.d.d.a, e); ar[ix] = v; r = v; } else if (h === 'GETHASH') { const k = evalx(p.d.a, e), hh = evalx(p.d.d.a, e); hh.set(isStr(k) ? 's:' + k.str : k, v); r = v; } else if (h === 'CAR' || h === 'FIRST') { evalx(p.d.a, e).a = v; r = v; } else if (h === 'CDR') { evalx(p.d.a, e).d = v; r = v; } else if (h === 'NTH') { let l = evalx(p.d.d.a, e), k = evalx(p.d.a, e); while (k-- > 0) l = l.d; l.a = v; r = v; } else throw new Err('setf ne sait pas modifier « ' + h.toLowerCase() + ' ».', curLine); } } return r; },
      incf: (f, e) => { const d = f.d.d === NIL ? 1 : evalx(f.d.d.a, e); return specials.setf(list(S('setf'), f.d.a, list(S('+'), f.d.a, d)), e); }, decf: (f, e) => { const d = f.d.d === NIL ? 1 : evalx(f.d.d.a, e); return specials.setf(list(S('setf'), f.d.a, list(S('-'), f.d.a, d)), e); },
      pop: (f, e) => { const l = evalx(f.d.a, e); const v = l instanceof Cons ? l.a : NIL; specials.setf(list(S('setf'), f.d.a, list(S('quote'), l instanceof Cons ? l.d : NIL)), e); return v; },
      push: (f, e) => specials.setf(list(S('setf'), f.d.d.a, list(S('cons'), f.d.a, f.d.d.a)), e),
      defvar: (f, e) => { const r = e.root(); if (!r.v.has(f.d.a)) r.v.set(f.d.a, f.d.d === NIL ? NIL : evalx(f.d.d.a, e)); return f.d.a; }, defparameter: (f, e) => { e.root().v.set(f.d.a, evalx(f.d.d.a, e)); return f.d.a; }, defconstant: (f, e) => { e.root().v.set(f.d.a, evalx(f.d.d.a, e)); return f.d.a; },
      defun: (f, e) => { const fn = new Fn(f.d.a.n.toLowerCase(), f.d.d.a, f.d.d.d, e.root()); F.set(f.d.a, fn); return f.d.a; },
      defmacro: (f, e) => { const fn = new Fn(f.d.a.n.toLowerCase(), f.d.d.a, f.d.d.d, e.root()); fn.macro = true; F.set(f.d.a, fn); return f.d.a; },
      lambda: (f, e) => new Fn(null, f.d.a, f.d.d, e),
      'return-from': (f, e) => { throw new Ret(S('%fn:' + f.d.a.n.toLowerCase()), f.d.d === NIL ? NIL : evalx(f.d.d.a, e)); }, return: (f, e) => { throw new Ret(S('%nil'), f.d === NIL ? NIL : evalx(f.d.a, e)); },
      dolist: (f, e) => { const [v, l, res] = arr(f.d.a); const n = new Env(e); try { for (const x of arr(evalx(l, e))) { n.v.set(v, x); prog(f.d.d, n); tick(); } } catch (x) { if (x instanceof Ret && x.name === S('%nil')) return x.v; throw x; } return res ? evalx(res, n) : NIL; },
      dotimes: (f, e) => { const [v, c, res] = arr(f.d.a); const n = new Env(e), cnt = evalx(c, e); try { for (let i = 0; i < cnt; i++) { n.v.set(v, i); prog(f.d.d, n); tick(); } } catch (x) { if (x instanceof Ret && x.name === S('%nil')) return x.v; throw x; } return res ? evalx(res, n) : NIL; },
      do: (f, e) => { const n = new Env(e); const specs = arr(f.d.a); specs.forEach(s => n.v.set(s.a, evalx(s.d.a, e))); const [test, ...res] = arr(f.d.d.a); try { while (!truthy(evalx(test, n))) { prog(f.d.d.d, n); const nv = specs.map(s => s.d.d !== NIL ? evalx(s.d.d.a, n) : n.v.get(s.a)); specs.forEach((s, i) => n.v.set(s.a, nv[i])); tick(); } } catch (x) { if (x instanceof Ret && x.name === S('%nil')) return x.v; throw x; } return res.length ? prog(fromArr(res), n) : NIL; },
      while: (f, e) => { try { while (truthy(evalx(f.d.a, e))) { prog(f.d.d, e); tick(); } } catch (x) { if (x instanceof Ret && x.name === S('%nil')) return x.v; throw x; } return NIL; },
      loop: (f, e) => loopMacro(f, e),
      'multiple-value-bind': (f, e) => { const vals = evalx(f.d.d.a, e); const n = new Env(e); arr(f.d.a).forEach((v, i) => n.v.set(v, i === 0 ? vals : NIL)); return prog(f.d.d.d, n); },
      quasiquote: (f, e) => qq(f.d.a, e, 1), 'declare': () => NIL, 'in-package': () => NIL, eval: (f, e) => evalx(evalx(f.d.a, e), e),
      time: (f, e) => evalx(f.d.a, e), assert: () => NIL, 'handler-case': (f, e) => { try { return evalx(f.d.a, e); } catch (x) { if (x instanceof Err) { const cl = arr(f.d.d)[0]; if (!cl) return NIL; const n = new Env(e); const v = arr(cl.d.a)[0]; if (v) n.v.set(v, { str: x.message }); return prog(cl.d.d, n); } throw x; } }
    };
    function loopMacro(f, e) {
      const a = arr(f.d); const n = new Env(e); let i = 0; const collect = []; let doing = false;
      if (!a.some(x => x instanceof Sym && /^(FOR|AS|REPEAT|WHILE|UNTIL|COLLECT|SUM|DO|DOING|WITH)$/.test(x.n)) ) { try { for (;;) { prog(f.d, e); tick(); } } catch (x) { if (x instanceof Ret && x.name === S('%nil')) return x.v; throw x; } }
      const iters = [], body = []; let result = null;
      const kw = x => x instanceof Sym ? x.n : '';
      while (i < a.length) {
        const k = kw(a[i]);
        if (k === 'FOR' || k === 'AS') {
          const v = a[i + 1]; const w = kw(a[i + 2]);
          if (w === 'FROM' || w === 'UPFROM' || w === 'DOWNFROM') { const it = { v, from: a[i + 3], step: 1, dir: w === 'DOWNFROM' ? -1 : 1 }; i += 4; for (;;) { const q = kw(a[i]); if (q === 'TO' || q === 'UPTO' || q === 'BELOW' || q === 'DOWNTO' || q === 'ABOVE') { it.to = a[i + 1]; it.kind = q; if (q === 'DOWNTO' || q === 'ABOVE') it.dir = -1; i += 2; } else if (q === 'BY') { it.step = a[i + 1]; i += 2; } else break; } iters.push(it); }
          else if (w === 'IN') { iters.push({ v, inl: a[i + 3] }); i += 4; } else if (w === 'ON') { iters.push({ v, onl: a[i + 3] }); i += 4; }
          else if (w === 'ACROSS') { iters.push({ v, across: a[i + 3] }); i += 4; }
          else if (w === '=') { iters.push({ v, init: a[i + 3], then: kw(a[i + 4]) === 'THEN' ? a[i + 5] : null }); i += kw(a[i + 4]) === 'THEN' ? 6 : 4; }
          else throw new Err('« loop for » : forme non gérée par Xil’code (essaie « for i from 1 to 10 » ou « for x in liste »).', curLine);
        } else if (k === 'REPEAT') { iters.push({ v: S('%rep'), from: 0, to: a[i + 1], kind: 'BELOW', dir: 1, step: 1 }); i += 2; }
        else if (k === 'WITH') { body.push(['with', a[i + 1], a[i + 3]]); i += 4; }
        else if (k === 'WHILE') { body.push(['while', a[i + 1]]); i += 2; } else if (k === 'UNTIL') { body.push(['until', a[i + 1]]); i += 2; }
        else if (k === 'DO' || k === 'DOING') { i++; const forms = []; while (i < a.length && a[i] instanceof Cons) forms.push(a[i++]); body.push(['do', forms]); }
        else if (k === 'COLLECT' || k === 'COLLECTING') { body.push(['collect', a[i + 1]]); i += 2; } else if (k === 'SUM' || k === 'SUMMING') { body.push(['sum', a[i + 1]]); i += 2; }
        else if (k === 'IF' || k === 'WHEN') { const c = a[i + 1]; const kk = kw(a[i + 2]); if (kk === 'DO') { const forms = []; i += 3; while (i < a.length && a[i] instanceof Cons) forms.push(a[i++]); body.push(['ifdo', c, forms]); } else { body.push(['ifcollect', c, a[i + 3]]); i += 4; } }
        else if (k === 'FINALLY') { i++; if (kw(a[i]) === 'RETURN') { result = a[i + 1]; i += 2; } }
        else if (k === 'RETURN') { body.push(['return', a[i + 1]]); i += 2; } else throw new Err('« loop » : mot « ' + (kw(a[i]) || show(a[i])).toLowerCase() + ' » non géré par Xil’code.', curLine);
      }
      let sum = 0, hasSum = false; const col = []; let hasCol = false;
      iters.forEach(it => { if (it.from !== undefined) { it.cur = evalx(it.from, e); it.lim = it.to !== undefined ? evalx(it.to, e) : Infinity; it.st = typeof it.step === 'number' ? it.step : evalx(it.step, e); } else if (it.inl) it.list = arr(evalx(it.inl, e)); else if (it.onl) it.lst = evalx(it.onl, e); else if (it.across) it.arr = evalx(it.across, e); });
      body.filter(b => b[0] === 'with').forEach(b => n.v.set(b[1], evalx(b[2], e)));
      let idx = 0; const first = { v: true };
      try {
        for (;;) {
          tick();
          for (const it of iters) {
            if (it.from !== undefined) { const x = it.cur; const c = it.dir > 0 ? (it.kind === 'BELOW' ? x < it.lim : x <= it.lim) : (it.kind === 'ABOVE' ? x > it.lim : x >= it.lim); if (!c) return fin(); n.v.set(it.v, x); it.cur = x + it.dir * it.st; }
            else if (it.list) { if (idx >= it.list.length) return fin(); n.v.set(it.v, it.list[idx]); } else if (it.lst !== undefined) { if (!(it.lst instanceof Cons)) return fin(); n.v.set(it.v, it.lst); it.lst = it.lst.d; }
            else if (it.arr) { if (idx >= it.arr.length) return fin(); n.v.set(it.v, it.arr[idx]); }
            else if (it.init !== undefined) { n.v.set(it.v, first.v || !it.then ? evalx(it.init, n) : evalx(it.then, n)); }
          }
          first.v = false;
          for (const b of body) {
            if (b[0] === 'while') { if (!truthy(evalx(b[1], n))) return fin(); } else if (b[0] === 'until') { if (truthy(evalx(b[1], n))) return fin(); }
            else if (b[0] === 'do') b[1].forEach(x => evalx(x, n)); else if (b[0] === 'collect') { hasCol = true; col.push(evalx(b[1], n)); } else if (b[0] === 'sum') { hasSum = true; sum += evalx(b[1], n); }
            else if (b[0] === 'ifdo') { if (truthy(evalx(b[1], n))) b[2].forEach(x => evalx(x, n)); } else if (b[0] === 'ifcollect') { if (truthy(evalx(b[1], n))) { hasCol = true; col.push(evalx(b[2], n)); } }
            else if (b[0] === 'return') return evalx(b[1], n);
          }
          idx++;
          if (!iters.length && !body.some(b => ['while', 'until', 'return'].includes(b[0]))) return fin();
        }
      } catch (x) { if (x instanceof Ret && x.name === S('%nil')) return x.v; throw x; }
      function fin() { if (result) return evalx(result, n); return hasCol ? fromArr(col) : hasSum ? sum : NIL; }
    }
    function qq(x, e, d) { if (!(x instanceof Cons)) return x; if (x.a === S('unquote')) return evalx(x.d.a, e); const r = []; let l = x; while (l instanceof Cons) { const it = l.a; if (it instanceof Cons && it.a === S('unquote-splicing')) r.push(...arr(evalx(it.d.a, e))); else r.push(qq(it, e, d)); l = l.d; } return fromArr(r, l === NIL ? NIL : l); }
    function prog(body, e) { let r = NIL; for (const x of arr(body)) r = evalx(x, e); return r; }
    function tick() { if ((++steps & 1023) === 0 && Date.now() - t0 > maxMs) throw new Err('Le programme tourne depuis trop longtemps : il y a sûrement une boucle infinie.', curLine); }
    let depth = 0;
    function evalx(x, e) {
      tick();
      if (x instanceof Sym) { if (x === NIL || x === T || x.n[0] === ':') return x; return e.get(x); }
      if (!(x instanceof Cons)) return isStr(x) || typeof x === 'number' || isChr(x) ? x : x;
      if (x.line) curLine = x.line;
      const h = x.a;
      if (h instanceof Sym) {
        const sp = specials[h.n.toLowerCase()]; if (sp && !F.has(h)) return sp(x, e);
        if (F.has(h)) { const fn = F.get(h);
          if (fn instanceof Fn && fn.macro) { const exp = applyFn(Object.assign(Object.create(Fn.prototype), fn, { macro: false }), arr(x.d)); return evalx(exp, e); }
          const args = arr(x.d).map(a => evalx(a, e)); if (++depth > 2500) { depth = 0; throw new Err('Trop d’appels de fonctions imbriqués : il manque sûrement un cas d’arrêt dans ta récursion.', curLine); }
          try { return applyFn(fn, args); } finally { depth--; }
        }
        const v = e.find(h); if (v) { const f = v.v.get(h); if (typeof f === 'function' || f instanceof Fn) return applyFn(f, arr(x.d).map(a => evalx(a, e))); }
        throw new Err('La fonction « ' + h.n.toLowerCase() + ' » n’existe pas (faute de frappe ? pas encore définie avec defun ?)', curLine);
      }
      if (h instanceof Cons && h.a === S('lambda')) return applyFn(evalx(h, e), arr(x.d).map(a => evalx(a, e)));
      throw new Err(show(h, true) + ' ne peut pas être utilisé comme une fonction.', curLine);
    }
    let error = null;
    try { for (const f of read(src)) evalx(f, G); }
    catch (x) { if (x instanceof Err) error = { line: x.line, msg: x.message }; else if (x instanceof Ret) error = { line: curLine, msg: 'return utilisé hors d’une boucle ou d’une fonction.' }; else if (x instanceof RangeError) error = { line: curLine, msg: 'Trop d’appels de fonctions imbriqués : il manque sûrement un cas d’arrêt dans ta récursion.' }; else error = { line: curLine, msg: 'Erreur : ' + (x && x.message || x) }; }
    if (outBuf) out.push(outBuf);
    return { out, error };
  }
  return { run, read };
})();

/* ═════════════════════════ Moteurs téléchargeables (WebAssembly / JS) : SQL, Lua, C, C++ ═════════════════════════ */
const LIBS = {
  sql: { n: 'SQL (SQLite)', files: [['sql-wasm.js', ['https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.js', 'https://unpkg.com/sql.js@1.10.3/dist/sql-wasm.js'], 'text'], ['sql-wasm.wasm', ['https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.wasm', 'https://unpkg.com/sql.js@1.10.3/dist/sql-wasm.wasm'], 'bin']] },
  lua: { n: 'Lua', files: [['fengari.js', ['https://cdn.jsdelivr.net/npm/fengari@0.1.4/dist/fengari.min.js', 'https://unpkg.com/fengari@0.1.4/dist/fengari.min.js', 'https://cdn.jsdelivr.net/npm/fengari-web@0.1.4/dist/fengari-web.js', 'https://unpkg.com/fengari-web@0.1.4/dist/fengari-web.js'], 'text']] },
  cpp: { n: 'C et C++', files: [['JSCPP.js', ['https://cdn.jsdelivr.net/gh/felixhao28/JSCPP@gh-pages/dist/JSCPP.es5.min.js', 'https://raw.githubusercontent.com/felixhao28/JSCPP/gh-pages/dist/JSCPP.es5.min.js', 'https://cdn.jsdelivr.net/npm/JSCPP@2.0.9/dist/JSCPP.es5.min.js', 'https://unpkg.com/JSCPP@2.0.9/dist/JSCPP.es5.min.js'], 'text']] }
};
const LIB_OF = { sql: 'sql', lua: 'lua', c: 'cpp', cpp: 'cpp' };
const libCache = {};
const libMark = k => { try { localStorage.setItem('xb.eng.' + k, '1'); } catch (e) {} };
async function libFetch(f, base) {
  // 1) dossier local ./libs/ (si l'élève y a mis les fichiers), 2) internet (puis mis en cache par le service worker)
  const [name, url, kind] = f; const tryUrl = async u => { const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); return kind === 'bin' ? r.arrayBuffer() : r.text(); };
  const urls = [].concat(url); const errs = [];
  for (const u of ['./libs/' + name].concat(urls)) { try { return await tryUrl(u); } catch (e) { errs.push(u.replace(/^https?:\/\//, '').split('/').slice(0, 3).join('/') + ' → ' + (e && e.message || e)); } }
  const er = new Error(errs.join(' | ')); er.detail = errs.slice(1).join('\n'); throw er;
}
function libLoad(key) {
  if (!libCache[key]) libCache[key] = Promise.all(LIBS[key].files.map(f => libFetch(f))).then(r => { libMark(key); return r; }).catch(e => { delete libCache[key]; throw e; });
  return libCache[key];
}
function engWorkerMain() {
  const post = (t, s) => self.postMessage({ t, s });
  self.onmessage = async e => {
    const { eng, code, stdin, libs } = e.data;
    try {
      if (eng === 'sql') {
        importScripts(URL.createObjectURL(new Blob([libs[0]], { type: 'text/javascript' })));
        const SQL = await initSqlJs({ wasmBinary: libs[1] }); const db = new SQL.Database();
        let res; try { res = db.exec(code); } catch (er) { return post('exc', JSON.stringify({ m: String(er.message || er), l: 0 })); }
        const cell = v => v === null ? 'NULL' : String(v);
        res.forEach(r => {
          const rows = [r.columns, ...r.values.map(row => row.map(cell))]; const w = r.columns.map((_, i) => Math.max(...rows.map(x => x[i].length)));
          const line = x => x.map((c, i) => c.padEnd(w[i])).join(' | ').trimEnd();
          post('w', line(rows[0]) + '\n' + w.map(k => '-'.repeat(k)).join('-+-') + '\n' + rows.slice(1).map(line).join('\n') + '\n\n');
        });
        post('done');
      } else if (eng === 'lua') {
        importScripts(URL.createObjectURL(new Blob([libs[0]], { type: 'text/javascript' })));
        const { lua, lauxlib, lualib, to_luastring, to_jsstring } = fengari; const L = lauxlib.luaL_newstate(); lualib.luaL_openlibs(L);
        const lines = (stdin || '').split('\n'); let li = 0;
        const str = (L2, i) => to_jsstring(lauxlib.luaL_tolstring(L2, i));
        lua.lua_pushjsfunction(L, L2 => { const n = lua.lua_gettop(L2), p = []; for (let i = 1; i <= n; i++) { p.push(str(L2, i)); lua.lua_pop(L2, 1); } post('w', p.join('\t') + '\n'); return 0; }); lua.lua_setglobal(L, to_luastring('print'));
        lua.lua_getglobal(L, to_luastring('io'));
        lua.lua_pushjsfunction(L, L2 => { const n = lua.lua_gettop(L2); for (let i = 1; i <= n; i++) { post('w', str(L2, i)); lua.lua_pop(L2, 1); } return 0; }); lua.lua_setfield(L, -2, to_luastring('write'));
        lua.lua_pushjsfunction(L, L2 => { const f = lua.lua_gettop(L2) ? String(to_jsstring(lua.lua_tostring(L2, 1))) : 'l'; if (li >= lines.length || (li === lines.length - 1 && lines[li] === '' && f !== 'a')) { lua.lua_pushnil(L2); return 1; }
          if (/n/.test(f)) { const v = parseFloat(lines[li++]); if (isNaN(v)) lua.lua_pushnil(L2); else lua.lua_pushnumber(L2, v); } else if (/a/.test(f)) { lua.lua_pushstring(L2, to_luastring(lines.slice(li).join('\n'))); li = lines.length; } else lua.lua_pushstring(L2, to_luastring(lines[li++])); return 1; });
        lua.lua_setfield(L, -2, to_luastring('read')); lua.lua_pop(L, 1);
        let st = lauxlib.luaL_loadstring(L, to_luastring(code));
        if (st === 0) st = lua.lua_pcall(L, 0, 0, 0);
        if (st !== 0) { const msg = to_jsstring(lua.lua_tostring(L, -1)); const m = /:(\d+):\s*([\s\S]*)$/.exec(msg); return post('exc', JSON.stringify({ m: m ? m[2] : msg, l: m ? +m[1] : 0 })); }
        post('done');
      } else if (eng === 'cpp') {
        self.window = self; self.document = self.document || {};   // JSCPP ne s'expose que s'il croit être dans une page
        importScripts(URL.createObjectURL(new Blob([libs[0]], { type: 'text/javascript' })));
        try { JSCPP.run(String(code).replace(/\(\s*void\s*\)/g, '()'), stdin || '', { stdio: { write: s => post('w', s) }, maxTimeout: 15000, unsigned_overflow: 'warn' }); post('done'); }
        catch (er) { const msg = String(er && er.message || er); const m = /line[: ]+(\d+)/i.exec(msg); post('exc', JSON.stringify({ m: msg, l: m ? +m[1] : 0 })); }
      }
    } catch (er) { post('exc', JSON.stringify({ m: String(er && er.message || er), l: 0 })); }
  };
}

const Eng = {
  w: null, fin: null,
  /** Ce langage a-t-il un moteur dans le navigateur ? */
  has(id) { return id === 'ts' || id === 'lisp' || id in LIB_OF; },
  /** Ce moteur marche-t-il déjà sans internet ? (sans téléchargement, ou déjà en cache) */
  offlineNow(id) { if (id === 'ts' || id === 'lisp') return true; const k = LIB_OF[id]; if (libCache[k]) return true; try { return !!localStorage.getItem('xb.eng.' + k); } catch (e) { return false; } },
  stop() { if (this.w) { this.w.terminate(); this.w = null; } if (this.fin) this.fin({ out: this.buf || '', err: 'Exécution arrêtée.', line: 0 }); },
  async run(L, code, stdin, hooks = {}) {
    const id = L.id;
    if (id === 'ts') {
      let js; try { js = stripTS(code); } catch (e) { return { out: '', err: 'Impossible de lire ce code TypeScript : ' + e.message, line: 0 }; }
      const r = await JsRun.run(js, stdin, hooks);
      if (r.err && /Unexpected token|Unexpected identifier|Unexpected end/.test(r.err)) r.err += '\nAstuce : Xil’code comprend les types de base (string, number, boolean, tableaux, interface, type, enum, classes). Un type très avancé peut ne pas passer.';
      return r;
    }
    if (id === 'lisp') {
      await new Promise(r => setTimeout(r, 0));
      const r = Lisp.run(code, { stdin, maxMs: hooks.maxMs || 8000 });
      return { out: r.out.join('\n') + (r.out.length ? '\n' : ''), err: r.error ? r.error.msg : '', line: r.error ? r.error.line : 0 };
    }
    const key = LIB_OF[id], eng = key === 'cpp' ? 'cpp' : key;
    hooks.onStatus && hooks.onStatus(libCache[key] ? 'Exécution…' : 'Préparation du moteur ' + LIBS[key].n + ' (une seule fois)…');
    let libs; try { libs = await libLoad(key); } catch (e) { return { unavailable: true, out: '', err: 'Le moteur ' + LIBS[key].n + ' n’a pas pu être chargé (pas de connexion ?).', line: 0 }; }
    hooks.onStatus && hooks.onStatus('⏳ Exécution…');
    return new Promise(res => {
      let out = '', done = false; this.buf = '';
      const w = this.w = new Worker(URL.createObjectURL(new Blob(['(' + engWorkerMain + ')()'], { type: 'text/javascript' })));
      const fin = r => { if (done) return; done = true; clearTimeout(timer); w.terminate(); if (this.w === w) this.w = null; this.fin = null; res(r); };
      this.fin = fin;
      const timer = setTimeout(() => fin({ out, err: 'Le programme tourne depuis trop longtemps : il y a sûrement une boucle infinie.', line: 0 }), hooks.maxMs || 20000);
      w.onmessage = e => {
        const m = e.data;
        if (m.t === 'w') { out += m.s; this.buf = out; if (out.length > 2e6) fin({ out: out.slice(0, 2e6), err: 'Trop de texte affiché : ton programme affiche sans s’arrêter ?', line: 0 }); }
        else if (m.t === 'done') fin({ out, err: '', line: 0 });
        else if (m.t === 'exc') { const d = JSON.parse(m.s); fin({ out, err: (id === 'sql' ? 'Erreur SQL : ' : '') + d.m, line: d.l || 0 }); }
      };
      w.onerror = e => fin({ out, err: 'Erreur du moteur : ' + (e.message || 'inconnue'), line: 0 });
      w.postMessage({ eng, code, stdin, libs });
    });
  },
  /** Télécharge tous les moteurs pour les garder hors-ligne. */
  async prefetch(onProgress) {
    const keys = Object.keys(LIBS); let done = 0; const bad = [];
    for (const k of keys) { try { await libLoad(k); } catch (e) { bad.push(LIBS[k].n); (this.why = this.why || []).push(e.detail || String(e && e.message)); } done++; onProgress && onProgress(done / keys.length, LIBS[k].n); }
    if (bad.length) { const e = new Error('lib'); e.bad = bad; e.why = this.why; this.why = null; throw e; }
  }

};
