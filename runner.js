/* ==========================================================================
   Xil'code — Moteurs d'exécution
   1) Algo   : interpréteur de pseudo-code français (hors-ligne, instantané)
   2) PyRun  : Python dans le navigateur (Pyodide, dans un Worker qu'on peut stopper)
   3) J0Run  : les autres langages, via un serveur d'exécution Judge0
   ========================================================================== */

/* ═════════════════════════ 1) PSEUDO-CODE ═════════════════════════ */
const Algo = (() => {
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  class AlgoError extends Error { constructor(line, msg) { super(msg); this.line = line; } }
  class Ret { constructor(v) { this.v = v; } }
  const E = (line, msg) => new AlgoError(line, msg);

  const RESERVED = new Set(('algorithme programme constantes constante variables variable debut fin si alors sinon sinonsi finsi selon cas finselon pour de pas faire finpour tantque fintantque repeter jusqua fonction finfonction procedure finprocedure retourner ecrire afficher lire et ou non div mod vrai faux appeler').split(' '));
  const SECTION = new Set(['variables', 'variable', 'constantes', 'constante', 'debut', 'fonction', 'procedure', 'algorithme', 'programme']);
  const TYPES = { entier: 'int', reel: 'real', nombre: 'real', chaine: 'str', texte: 'str', caractere: 'str', booleen: 'bool', logique: 'bool' };
  const MERGE_FIN = ['si', 'pour', 'tantque', 'selon', 'fonction', 'procedure'];
  const ALIAS = { fsi: 'finsi', fpour: 'finpour', ftq: 'fintantque', suivant: 'finpour', renvoyer: 'retourner', retourne: 'retourner', saisir: 'lire', ecrireln: 'ecrire', jusquea: 'jusqua' };

  /* ---------- Analyse lexicale ---------- */
  function lex(src) {
    const T = []; let i = 0, line = 1; const n = src.length;
    const numRe = /\d+(?:\.\d+)?/y, wordRe = /[\p{L}_][\p{L}\d_]*/uy;
    const push = (t, v) => T.push({ t, v, line, k: t === 'id' ? norm(v) : undefined });
    const OPS2 = ['<-', '<=', '>=', '<>', ':=', '..'];
    const CLOSE = { '"': '"', "'": "'", '“': '”', '«': '»' };
    while (i < n) {
      const ch = src[i];
      if (ch === '\n') { push('nl'); line++; i++; continue; }
      if (ch === ' ' || ch === '\t' || ch === '\r' || ch === ' ') { i++; continue; }
      if (ch === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
      if (ch === '{') {
        const l0 = line; let d = 1; i++;
        while (i < n && d > 0) { if (src[i] === '\n') line++; if (src[i] === '{') d++; else if (src[i] === '}') d--; i++; }
        if (d > 0) throw E(l0, 'Ce commentaire { … } n’est jamais fermé : il manque une accolade }');
        continue;
      }
      if (CLOSE[ch]) {
        const q = CLOSE[ch]; let j = i + 1, s = '';
        while (j < n && src[j] !== q && src[j] !== '\n') {
          if (src[j] === '\\' && j + 1 < n) { const e = src[j + 1]; s += e === 'n' ? '\n' : e === 't' ? '\t' : e; j += 2; } else s += src[j++];
        }
        if (src[j] !== q) throw E(line, 'Le texte n’est pas fermé : il manque ' + q + ' à la fin');
        push('str', s); i = j + 1; continue;
      }
      numRe.lastIndex = i; let m = numRe.exec(src);
      if (m) { T.push({ t: 'num', v: parseFloat(m[0]), line }); i += m[0].length; continue; }
      wordRe.lastIndex = i; m = wordRe.exec(src);
      if (m) {
        let w = m[0]; i += w.length;
        if (norm(w) === 'jusqu' && (src[i] === "'" || src[i] === '’')) { i++; wordRe.lastIndex = i; const m2 = wordRe.exec(src); if (m2) { w = 'jusqua'; i += m2[0].length; } }
        push('id', w); continue;
      }
      const two = src.substr(i, 2);
      if (OPS2.includes(two)) { push('op', two === '<-' || two === ':=' ? '←' : two); i += 2; continue; }
      if ('←≤≥≠'.includes(ch)) { push('op', ch); i++; continue; }
      if ('+-*/^%&()[],:=<>;'.includes(ch)) { push('op', ch); i++; continue; }
      throw E(line, 'Je ne connais pas le caractère « ' + ch + ' »');
    }
    // fusions : "Tant Que", "Fin Si", "Sinon Si", alias...
    const R = [];
    for (let k = 0; k < T.length; k++) {
      const t = T[k], nx = T[k + 1];
      if (t.t === 'id') {
        if (t.k === 'tant' && nx && nx.t === 'id' && nx.k === 'que' && nx.line === t.line) { R.push({ ...t, v: 'TantQue', k: 'tantque' }); k++; continue; }
        if (t.k === 'fin' && nx && nx.t === 'id' && nx.line === t.line && MERGE_FIN.includes(nx.k)) { R.push({ ...t, v: 'Fin' + nx.v, k: 'fin' + nx.k }); k++; continue; }
        if (t.k === 'fin' && nx && nx.t === 'id' && nx.line === t.line && nx.k === 'tant') { const n2 = T[k + 2]; if (n2 && n2.k === 'que') { R.push({ ...t, v: 'FinTantQue', k: 'fintantque' }); k += 2; continue; } }
        if (t.k === 'sinon' && nx && nx.t === 'id' && nx.k === 'si' && nx.line === t.line) { R.push({ ...t, v: 'SinonSi', k: 'sinonsi' }); k++; continue; }
        if (ALIAS[t.k]) { R.push({ ...t, k: ALIAS[t.k] }); continue; }
      }
      R.push(t);
    }
    return R;
  }

  /* ---------- Analyse syntaxique ---------- */
  function parse(src) {
    const T = lex(src); let p = 0;
    const last = T.length ? T[T.length - 1].line : 1;
    const peek = () => T[p] || { t: 'eof', line: last };
    const nxt = () => { const t = peek(); if (p < T.length) p++; return t; };
    const isId = (...ks) => { const t = peek(); return t.t === 'id' && ks.includes(t.k); };
    const isOp = (...os) => { const t = peek(); return t.t === 'op' && os.includes(t.v); };
    const skipNl = () => { while (peek().t === 'nl') p++; };
    const show = t => t.t === 'eof' ? 'la fin du programme' : t.t === 'nl' ? 'la fin de la ligne' : '« ' + (t.t === 'str' ? '"' + t.v + '"' : t.v) + ' »';
    const expectOp = (o, why) => { if (!isOp(o)) throw E(peek().line, '« ' + o + ' » attendu' + (why ? ' ' + why : '') + ' — j’ai trouvé ' + show(peek())); return nxt(); };
    const expectKw = (k, label) => { if (!isId(k)) throw E(peek().line, '« ' + label + ' » attendu ici — j’ai trouvé ' + show(peek())); return nxt(); };
    const expectName = what => { const t = nxt(); if (t.t !== 'id') throw E(t.line, 'Un nom est attendu ' + (what || '') + ' — j’ai trouvé ' + show(t)); if (RESERVED.has(t.k)) throw E(t.line, '« ' + t.v + ' » est un mot réservé du langage : choisis un autre nom'); return t; };
    const eol = () => { const t = peek(); if (t.t === 'nl') { p++; return; } if (t.t === 'eof') return; if (t.t === 'op' && t.v === ';') { p++; return; } throw E(t.line, 'Je ne comprends pas ' + show(t) + ' ici : une instruction se termine à la fin de la ligne'); };
    const atEol = () => { const t = peek(); return t.t === 'nl' || t.t === 'eof' || (t.t === 'op' && t.v === ';'); };

    /* expressions */
    const expr = () => orE();
    function orE() { let a = andE(); while (isId('ou')) { const l = nxt().line; a = { n: 'or', a, b: andE(), line: l }; } return a; }
    function andE() { let a = notE(); while (isId('et')) { const l = nxt().line; a = { n: 'and', a, b: notE(), line: l }; } return a; }
    function notE() { if (isId('non')) { const l = nxt().line; return { n: 'not', a: notE(), line: l }; } return cmpE(); }
    function cmpE() {
      const a = addE(), t = peek();
      if (t.t === 'op' && ['=', '<>', '≠', '<', '>', '<=', '>=', '≤', '≥'].includes(t.v)) { nxt(); return { n: 'cmp', op: t.v, a, b: addE(), line: t.line }; }
      return a;
    }
    function addE() { let a = mulE(); while (isOp('+', '-', '&')) { const o = nxt(); a = { n: 'bin', op: o.v, a, b: mulE(), line: o.line }; } return a; }
    function mulE() {
      let a = unE();
      while (isOp('*', '/', '%') || isId('div', 'mod')) { const o = nxt(); a = { n: 'bin', op: o.t === 'op' ? (o.v === '%' ? 'mod' : o.v) : o.k, a, b: unE(), line: o.line }; }
      return a;
    }
    function unE() { if (isOp('-')) { const l = nxt().line; return { n: 'neg', a: unE(), line: l }; } if (isOp('+')) { nxt(); return unE(); } return powE(); }
    function powE() { const a = postE(); if (isOp('^')) { const l = nxt().line; return { n: 'bin', op: '^', a, b: unE(), line: l }; } return a; }
    function postE() {
      let a = primary();
      while (isOp('[')) {
        const l = nxt().line, idx = [expr()];
        while (isOp(',')) { nxt(); idx.push(expr()); }
        expectOp(']', 'pour fermer la case du tableau');
        a = { n: 'idx', a, idx, line: l };
      }
      return a;
    }
    function args() {
      const a = [];
      if (!isOp(')')) { a.push(expr()); while (isOp(',')) { nxt(); a.push(expr()); } }
      expectOp(')', 'pour fermer la parenthèse');
      return a;
    }
    function primary() {
      const t = peek();
      if (t.t === 'num' || t.t === 'str') { nxt(); return { n: 'lit', v: t.v, line: t.line }; }
      if (t.t === 'op' && t.v === '(') { nxt(); const e = expr(); expectOp(')', 'pour fermer la parenthèse'); return e; }
      if (t.t === 'op' && t.v === '[') {
        nxt(); const items = [];
        if (!isOp(']')) { items.push(expr()); while (isOp(',')) { nxt(); items.push(expr()); } }
        expectOp(']'); return { n: 'arr', items, line: t.line };
      }
      if (t.t === 'id') {
        nxt();
        if (t.k === 'vrai') return { n: 'lit', v: true, line: t.line };
        if (t.k === 'faux') return { n: 'lit', v: false, line: t.line };
        if (RESERVED.has(t.k) && !isOp('(')) throw E(t.line, 'Je n’attendais pas « ' + t.v + ' » ici (mot réservé)');
        if (isOp('(')) { nxt(); return { n: 'call', name: t.k, raw: t.v, args: args(), line: t.line }; }
        return { n: 'var', name: t.k, raw: t.v, line: t.line };
      }
      if (t.t === 'nl' || t.t === 'eof') throw E(t.line, 'Il manque une valeur à la fin de cette ligne');
      throw E(t.line, 'Je ne comprends pas ' + show(t) + ' ici');
    }

    /* types et déclarations */
    function typeSpec() {
      const t = nxt();
      if (t.t !== 'id') throw E(t.line, 'Un type est attendu (Entier, Réel, Chaîne, Booléen ou Tableau) — j’ai trouvé ' + show(t));
      if (t.k === 'tableau') {
        let dims = null;
        if (isOp('[')) {
          dims = [];
          while (isOp('[')) {
            nxt();
            for (;;) {
              const a = expr(); let lo = null, hi = a;
              if (isOp('..')) { nxt(); lo = a; hi = expr(); }
              dims.push([lo, hi]);
              if (isOp(',')) { nxt(); continue; }
              break;
            }
            expectOp(']', 'après les dimensions du tableau');
          }
        }
        if (isId('de', 'd')) nxt();
        const el = typeSpec();
        return { base: el.base, dims, arr: true };
      }
      if (!TYPES[t.k]) throw E(t.line, 'Je ne connais pas le type « ' + t.v + ' » (essaie Entier, Réel, Chaîne, Booléen ou Tableau)');
      return { base: TYPES[t.k], dims: null, arr: false };
    }
    function declLines() {
      const out = [];
      for (;;) {
        skipNl(); const t = peek();
        if (t.t !== 'id' || SECTION.has(t.k)) break;
        const names = [expectName('pour la variable')];
        while (isOp(',')) { nxt(); names.push(expectName('après la virgule')); }
        if (!isOp(':')) throw E(peek().line, 'Il manque « : » et le type après ' + names.map(x => x.v).join(', ') + ' (exemple : ' + names[0].v + ' : Entier)');
        nxt(); const spec = typeSpec(); eol();
        out.push({ names: names.map(x => x.k), spec, line: t.line });
      }
      return out;
    }
    function constLines() {
      const out = [];
      for (;;) {
        skipNl(); const t = peek();
        if (t.t !== 'id' || SECTION.has(t.k)) break;
        const name = expectName('pour la constante');
        if (isOp(':')) { nxt(); typeSpec(); }
        if (!isOp('=', '←')) throw E(peek().line, 'Il manque « = » et la valeur de la constante ' + name.v);
        nxt(); const e = expr(); eol();
        out.push({ name: name.k, e, line: t.line });
      }
      return out;
    }
    function params() {
      const ps = [];
      if (!isOp('(')) return ps;
      nxt();
      if (isOp(')')) { nxt(); return ps; }
      for (;;) {
        let ref = false;
        if (isId('var', 'sortie', 'es')) { nxt(); ref = true; }
        const names = [expectName('pour le paramètre')];
        while (isOp(',')) { nxt(); names.push(expectName('après la virgule')); }
        expectOp(':', 'après le nom du paramètre');
        const spec = typeSpec();
        names.forEach(x => ps.push({ name: x.k, spec, ref }));
        if (isOp(',')) { nxt(); continue; }
        break;
      }
      expectOp(')', 'pour fermer la liste des paramètres');
      return ps;
    }
    function funcDef() {
      const kw = nxt(), isFn = kw.k === 'fonction', nameTok = expectName('pour la ' + (isFn ? 'fonction' : 'procédure'));
      const ps = params(); let ret = null;
      if (isFn) { expectOp(':', 'puis le type renvoyé (exemple : Fonction f(x : Entier) : Entier)'); ret = typeSpec(); }
      eol(); skipNl();
      let decls = [], consts = [];
      for (;;) {
        skipNl();
        if (isId('variables', 'variable')) { nxt(); eol(); decls = decls.concat(declLines()); }
        else if (isId('constantes', 'constante')) { nxt(); eol(); consts = consts.concat(constLines()); }
        else break;
      }
      if (!isId('debut')) throw E(peek().line, 'Il manque « Début » pour commencer le corps de ' + nameTok.v);
      nxt(); eol();
      const endK = isFn ? 'finfonction' : 'finprocedure';
      const body = block([endK, 'fin'], kw.line, kw.v + ' ' + nameTok.v, isFn ? 'FinFonction' : 'FinProcédure');
      nxt(); if (!atEol()) throw E(peek().line, 'Je ne comprends pas ' + show(peek())); eol();
      return { name: nameTok.k, raw: nameTok.v, isFn, params: ps, ret, decls, consts, body, line: kw.line };
    }

    /* instructions */
    function block(stops, openLine, what, needs) {
      const out = [];
      for (;;) {
        skipNl(); const t = peek();
        if (t.t === 'eof') {
          if (stops.length) throw E(openLine || t.line, 'Il manque « ' + (needs || stops[0]) + ' » : ' + (what || 'ce bloc') + ' (ligne ' + (openLine || '?') + ') n’est jamais fermé');
          return out;
        }
        if (t.t === 'id' && stops.includes(t.k)) return out;
        out.push(stmt());
      }
    }
    function stmt() {
      const t = peek();
      if (t.t === 'id') {
        switch (t.k) {
          case 'si': return ifStmt();
          case 'selon': return selStmt();
          case 'pour': return forStmt();
          case 'tantque': {
            nxt(); const cond = expr(); if (isId('faire')) nxt(); eol();
            const body = block(['fintantque'], t.line, 'Le « TantQue »', 'FinTantQue'); nxt(); eol();
            return { n: 'while', cond, body, line: t.line };
          }
          case 'repeter': {
            nxt(); eol(); const body = block(['jusqua'], t.line, 'Le « Répéter »', 'Jusqu’à'); nxt();
            const cond = expr(); eol(); return { n: 'repeat', cond, body, line: t.line };
          }
          case 'retourner': { nxt(); let e = null; if (!atEol()) e = expr(); eol(); return { n: 'ret', e, line: t.line }; }
          case 'ecrire': case 'afficher': {
            nxt(); const list = parenList(() => expr());
            return { n: 'write', args: list, line: t.line };
          }
          case 'lire': {
            nxt(); const list = parenList(() => postE());
            list.forEach(x => { if (x.n !== 'var' && x.n !== 'idx') throw E(t.line, 'On ne peut lire que dans une variable ou une case de tableau'); });
            return { n: 'read', targets: list, line: t.line };
          }
          case 'appeler': { nxt(); const c = postE(); if (c.n !== 'call') throw E(t.line, 'Après « Appeler », mets le nom de la procédure avec ses parenthèses'); eol(); return { n: 'callst', e: c, line: t.line }; }
          case 'fin': case 'finsi': case 'finpour': case 'fintantque': case 'finselon': case 'finfonction': case 'finprocedure': case 'sinon': case 'sinonsi': case 'jusqua': case 'cas': case 'alors': case 'faire':
            throw E(t.line, '« ' + t.v + ' » ne correspond à aucun bloc ouvert (as-tu un « ' + ({ finsi: 'Si', finpour: 'Pour', fintantque: 'TantQue', finselon: 'Selon', sinon: 'Si', sinonsi: 'Si', jusqua: 'Répéter' }[t.k] || 'Début') + ' » en trop ou en moins ?)');
          case 'debut': throw E(t.line, 'Un seul « Début » est autorisé par bloc');
        }
        const target = postE();
        if (isOp('←', '=')) {
          if (target.n !== 'var' && target.n !== 'idx') throw E(t.line, 'On ne peut pas ranger une valeur ici : à gauche de ← il faut une variable');
          nxt(); const e = expr(); eol();
          return { n: 'assign', target, e, line: t.line };
        }
        if (target.n === 'call') { eol(); return { n: 'callst', e: target, line: t.line }; }
        if (isOp(':')) throw E(t.line, 'Une déclaration (« ' + t.v + ' : type ») doit être dans la section « Variables », avant « Début »');
        throw E(t.line, 'Que faire de « ' + t.v + ' » ? Pour lui donner une valeur, écris : ' + t.v + ' ← valeur');
      }
      throw E(t.line, 'Je ne comprends pas ' + show(t) + ' au début d’une instruction');
    }
    function parenList(item) {
      const list = [];
      if (isOp('(')) {
        const save = p; nxt();
        try {
          if (!isOp(')')) { list.push(item()); while (isOp(',')) { nxt(); list.push(item()); } }
          expectOp(')'); if (!atEol()) throw 0;
          eol(); return list;
        } catch (e) { p = save; list.length = 0; }
      }
      if (!atEol()) { list.push(item()); while (isOp(',')) { nxt(); list.push(item()); } }
      eol(); return list;
    }
    function ifStmt() {
      const t = nxt(), cond = expr();
      if (!isId('alors')) throw E(peek().line, 'Il manque « Alors » à la fin de la condition (ligne ' + t.line + ')');
      nxt(); eol();
      const node = { n: 'if', cond, then: block(['sinonsi', 'sinon', 'finsi'], t.line, 'Le « Si »', 'FinSi'), else: null, line: t.line };
      let cur = node;
      for (;;) {
        const k = peek();
        if (k.k === 'sinonsi') {
          nxt(); const c2 = expr(); if (!isId('alors')) throw E(peek().line, 'Il manque « Alors » après « SinonSi »'); nxt(); eol();
          const n2 = { n: 'if', cond: c2, then: block(['sinonsi', 'sinon', 'finsi'], k.line, 'Le « SinonSi »', 'FinSi'), else: null, line: k.line };
          cur.else = [n2]; cur = n2;
        } else if (k.k === 'sinon') {
          nxt(); eol(); cur.else = block(['finsi'], t.line, 'Le « Si »', 'FinSi');
        } else { nxt(); eol(); return node; }
      }
    }
    function selStmt() {
      const t = nxt(), sel = expr(); if (isId('faire')) nxt(); eol();
      const cases = []; let def = null;
      for (;;) {
        skipNl(); const k = peek();
        if (k.k === 'cas') {
          nxt(); const vals = [];
          for (;;) {
            const a = expr();
            if (isOp('..')) { nxt(); vals.push({ lo: a, hi: expr() }); } else vals.push({ v: a });
            if (isOp(',')) { nxt(); continue; } break;
          }
          expectOp(':', 'après la valeur du « Cas »');
          cases.push({ vals, body: block(['cas', 'sinon', 'finselon'], k.line, 'Le « Cas »', 'FinSelon') });
        } else if (k.k === 'sinon') {
          nxt(); if (isOp(':')) nxt(); def = block(['finselon'], t.line, 'Le « Selon »', 'FinSelon');
        } else if (k.k === 'finselon') { nxt(); eol(); break; }
        else throw E(k.line, 'Dans un « Selon », j’attendais « Cas », « Sinon » ou « FinSelon » — j’ai trouvé ' + show(k));
      }
      return { n: 'select', sel, cases, def, line: t.line };
    }
    function forStmt() {
      const t = nxt(), v = expectName('pour le compteur de la boucle');
      if (isId('de')) nxt(); else if (isOp('←', '=')) nxt(); else throw E(peek().line, 'Après « Pour ' + v.v + ' » il faut « De » (exemple : Pour ' + v.v + ' De 1 À 10 Faire)');
      const from = expr();
      if (!isId('a', 'jusqua')) throw E(peek().line, 'Il manque « À » pour donner la fin de la boucle (exemple : Pour ' + v.v + ' De 1 À 10 Faire)');
      nxt(); const to = expr(); let step = null;
      if (isId('pas')) { nxt(); step = expr(); }
      if (isId('faire')) nxt(); eol();
      const body = block(['finpour'], t.line, 'Le « Pour »', 'FinPour'); nxt(); eol();
      return { n: 'for', v: v.k, from, to, step, body, line: t.line };
    }

    /* programme */
    const prog = { consts: [], decls: [], funcs: [], main: null };
    skipNl();
    if (isId('algorithme', 'programme')) { nxt(); while (!atEol()) nxt(); eol(); }
    for (;;) {
      skipNl(); const t = peek();
      if (t.t === 'eof') break;
      if (t.t === 'id' && (t.k === 'constantes' || t.k === 'constante')) { nxt(); eol(); prog.consts = prog.consts.concat(constLines()); }
      else if (t.t === 'id' && (t.k === 'variables' || t.k === 'variable')) { nxt(); eol(); prog.decls = prog.decls.concat(declLines()); }
      else if (t.t === 'id' && (t.k === 'fonction' || t.k === 'procedure')) prog.funcs.push(funcDef());
      else if (t.t === 'id' && t.k === 'debut') {
        if (prog.main) throw E(t.line, 'Il y a déjà un « Début » principal');
        nxt(); eol(); prog.main = block(['fin'], t.line, 'Le « Début »', 'Fin'); nxt(); if (!atEol()) throw E(peek().line, 'Je ne comprends pas ' + show(peek()) + ' après « Fin »'); eol();
      } else if (!prog.main && !prog.funcs.length && !prog.decls.length) { prog.main = block([], 0); break; }
      else throw E(t.line, 'Je ne comprends pas ' + show(t) + ' ici : il manque peut-être « Début »');
    }
    if (!prog.main) throw E(last, 'Il manque le bloc principal : « Début … Fin »');
    return prog;
  }

  /* ---------- Exécution ---------- */
  class Arr { constructor(lo, d) { this.lo = lo; this.d = d; } get hi() { return this.lo + this.d.length - 1; } }
  const DEF = { int: 0, real: 0, str: '', bool: false };
  const isNum = v => typeof v === 'number';
  const fmt = v => {
    if (typeof v === 'number') { if (!isFinite(v)) return v > 0 ? 'infini' : v < 0 ? '-infini' : 'indéfini'; return String(+v.toPrecision(12)); }
    if (typeof v === 'boolean') return v ? 'Vrai' : 'Faux';
    if (v instanceof Arr) return '[' + v.d.map(fmt).join(', ') + ']';
    return String(v);
  };
  const copyV = v => v instanceof Arr ? new Arr(v.lo, v.d.map(copyV)) : v;
  const tname = v => typeof v === 'number' ? 'un nombre' : typeof v === 'string' ? 'un texte' : typeof v === 'boolean' ? 'un booléen' : 'un tableau';

  function run(src, opt = {}) {
    const out = [], onOut = opt.onOut || (() => {});
    let prog;
    try { prog = parse(src); } catch (e) { if (e instanceof AlgoError) return { out, error: { line: e.line, msg: e.message }, phase: 'syntax' }; throw e; }

    const funcs = new Map(); prog.funcs.forEach(f => { if (funcs.has(f.name)) throw E(f.line, 'La fonction « ' + f.raw + ' » est définie deux fois'); funcs.set(f.name, f); });
    const G = new Map(), GT = new Map();
    const strict = prog.decls.length > 0;
    const lines = (opt.stdin || '').split('\n').map(x => x.replace(/\r$/, '')); if (lines.length && lines[lines.length - 1] === '') lines.pop();
    let li = 0, steps = 0, depth = 0; const t0 = Date.now(), LIMIT = 6e6, MAXMS = opt.maxMs || 12000;
    const tick = line => { if (++steps > LIMIT || ((steps & 0x3fff) === 0 && Date.now() - t0 > MAXMS)) throw E(line, 'Le programme tourne depuis trop longtemps : il y a sûrement une boucle infinie (la condition ne devient jamais fausse)'); };

    const mk = (dims, el, env, line) => {
      const rec = i => {
        const [lo, hi] = dims[i], l = lo ? num(ev(lo, env), line, 'borne du tableau') : 1, h = num(ev(hi, env), line, 'borne du tableau');
        if (h < l - 1 || h - l > 1e6) throw E(line, 'Dimensions de tableau invalides (' + l + '..' + h + ')');
        const d = []; for (let k = l; k <= h; k++) d.push(i + 1 < dims.length ? rec(i + 1) : DEF[el]);
        return new Arr(l, d);
      };
      return rec(0);
    };
    const num = (v, line, what) => { if (!isNum(v)) throw E(line, 'J’attendais un nombre (' + what + ') mais j’ai ' + tname(v)); return v; };
    const declare = (decls, sc) => decls.forEach(d => d.names.forEach(n => {
      sc.vars.set(n, d.spec.arr && d.spec.dims ? mk(d.spec.dims, d.spec.base, sc, d.line) : d.spec.arr ? new Arr(1, []) : DEF[d.spec.base]);
      sc.T.set(n, d.spec);
    }));
    const root = { vars: G, T: GT, parent: null };
    const find = (env, name) => env.vars.has(name) ? env : (env.parent && env.parent.vars.has(name) ? env.parent : null);

    function index(a, i, e) {
      if (typeof a === 'string') { num(i, e.line, 'position dans le texte'); if (i < 1 || i > a.length) throw E(e.line, 'Position ' + i + ' impossible : le texte « ' + a + ' » a ' + a.length + ' caractère(s)'); return a[i - 1]; }
      if (!(a instanceof Arr)) throw E(e.line, 'On ne peut pas utiliser [ ] sur ' + tname(a));
      num(i, e.line, 'numéro de case');
      if (!Number.isInteger(i) || i < a.lo || i > a.hi) throw E(e.line, 'La case ' + i + ' n’existe pas : ce tableau va de ' + a.lo + ' à ' + a.hi);
      return a.d[i - a.lo];
    }
    function ev(e, env) {
      switch (e.n) {
        case 'lit': return e.v;
        case 'var': { const s = find(env, e.name); if (!s) { const cst = Math.PI; if (e.name === 'pi') return cst; throw E(e.line, 'La variable « ' + e.raw + ' » n’existe pas (as-tu oublié de la déclarer dans « Variables » ?)'); } return s.vars.get(e.name); }
        case 'idx': { let a = ev(e.a, env); for (const ix of e.idx) a = index(a, ev(ix, env), e); return a; }
        case 'arr': return new Arr(1, e.items.map(x => copyV(ev(x, env))));
        case 'neg': return -num(ev(e.a, env), e.line, 'après le signe -');
        case 'not': return !bool(ev(e.a, env), e.line);
        case 'and': return bool(ev(e.a, env), e.line) && bool(ev(e.b, env), e.line);
        case 'or': return bool(ev(e.a, env), e.line) || bool(ev(e.b, env), e.line);
        case 'cmp': {
          const a = ev(e.a, env), b = ev(e.b, env);
          if (typeof a !== typeof b && !(a instanceof Arr) ) throw E(e.line, 'Je ne peux pas comparer ' + tname(a) + ' avec ' + tname(b));
          switch (e.op) { case '=': return a === b; case '<>': case '≠': return a !== b; case '<': return a < b; case '>': return a > b; case '<=': case '≤': return a <= b; default: return a >= b; }
        }
        case 'bin': {
          const a = ev(e.a, env), b = ev(e.b, env);
          if (e.op === '&') return fmt(a) + fmt(b);
          if (e.op === '+' && (typeof a === 'string' || typeof b === 'string')) return fmt(a) + fmt(b);
          if (!isNum(a) || !isNum(b)) throw E(e.line, 'Je ne peux pas calculer avec ' + tname(isNum(a) ? b : a) + ' (opération « ' + e.op + ' »). Pour coller des textes, utilise &');
          switch (e.op) {
            case '+': return a + b; case '-': return a - b; case '*': return a * b;
            case '/': if (b === 0) throw E(e.line, 'Division par zéro !'); return a / b;
            case 'div': if (b === 0) throw E(e.line, 'Division par zéro !'); return Math.trunc(a / b);
            case 'mod': if (b === 0) throw E(e.line, 'Division par zéro (MOD 0) !'); return a % b;
            case '^': return Math.pow(a, b);
          }
        }
        case 'call': return call(e, env);
      }
      throw E(e.line || 0, 'Expression inconnue');
    }
    const bool = (v, line) => { if (typeof v !== 'boolean') throw E(line, 'Une condition doit être Vrai ou Faux (j’ai trouvé ' + tname(v) + ')'); return v; };

    const B = {
      longueur: a => (typeof a === 'string' ? a.length : a instanceof Arr ? a.d.length : null), taille: a => B.longueur(a),
      abs: Math.abs, racine: x => { if (x < 0) throw new Error('Racine d’un nombre négatif impossible'); return Math.sqrt(x); },
      ent: Math.floor, plancher: Math.floor, plafond: Math.ceil, tronque: Math.trunc,
      arrondi: x => Math.sign(x) * Math.round(Math.abs(x)), puissance: Math.pow,
      min: (...a) => Math.min(...a), max: (...a) => Math.max(...a),
      alea: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), hasard: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
      majuscule: s => String(s).toUpperCase(), minuscule: s => String(s).toLowerCase(),
      souschaine: (s, d, n) => String(s).substr(d - 1, n), position: (s, sub) => String(s).indexOf(sub) + 1,
      car: n => String.fromCharCode(n), code: c => String(c).charCodeAt(0),
      versentier: s => { const v = parseInt(s, 10); if (isNaN(v)) throw new Error('« ' + s + ' » n’est pas un nombre entier'); return v; },
      versreel: s => { const v = parseFloat(s); if (isNaN(v)) throw new Error('« ' + s + ' » n’est pas un nombre'); return v; },
      verschaine: x => fmt(x), sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, exp: Math.exp
    };
    function call(e, env) {
      const f = funcs.get(e.name);
      if (f) return callUser(f, e, env);
      const b = B[e.name];
      if (!b) throw E(e.line, 'Je ne connais pas la fonction « ' + e.raw + ' » (elle n’est ni définie dans ton algorithme, ni dans mes fonctions de base)');
      const a = e.args.map(x => ev(x, env));
      try { const r = b(...a); if (r === null) throw new Error('Longueur() attend un texte ou un tableau'); if (typeof r === 'number' && isNaN(r)) throw new Error('Le calcul n’a pas de sens avec ces valeurs'); return r; }
      catch (er) { if (er instanceof AlgoError) throw er; throw E(e.line, er.message); }
    }
    function callUser(f, e, env) {
      if (e.args.length !== f.params.length) throw E(e.line, '« ' + f.raw + ' » attend ' + f.params.length + ' valeur(s) mais tu en as donné ' + e.args.length);
      if (++depth > 3000) throw E(e.line, 'Trop d’appels imbriqués : ta fonction « ' + f.raw + ' » s’appelle sans jamais s’arrêter ? (cas de base manquant)');
      tick(e.line);
      const L = { vars: new Map(), T: new Map(), parent: root };
      f.params.forEach((p, i) => { L.vars.set(p.name, ev(e.args[i], env)); L.T.set(p.name, p.spec); });
      declare(f.decls, L);
      f.consts.forEach(c => L.vars.set(c.name, ev(c.e, L)));
      let rv;
      try { execBlock(f.body, L); }
      catch (r) { if (r instanceof Ret) rv = r.v; else throw r; }
      finally { depth--; }
      f.params.forEach((p, i) => { if (p.ref) assign(e.args[i], L.vars.get(p.name), env, e.line); });
      if (f.isFn && rv === undefined) throw E(e.line, 'La fonction « ' + f.raw + ' » n’a pas renvoyé de valeur (il manque un « Retourner »)');
      return f.isFn ? rv : undefined;
    }
    function assign(t, val, env, line) {
      if (t.n === 'var') {
        let s = find(env, t.name);
        if (!s) { if (strict) throw E(line, 'La variable « ' + t.raw + ' » n’est pas déclarée : ajoute-la dans « Variables »'); s = env; }
        const cur = s.vars.get(t.name);
        if (val instanceof Arr) val = copyV(val);
        if (cur instanceof Arr && val instanceof Arr && cur.d.length && cur.lo !== 1 && val.lo === 1) val = new Arr(cur.lo, val.d);
        s.vars.set(t.name, val); return;
      }
      let a = ev(t.a, env);
      for (let k = 0; k < t.idx.length - 1; k++) a = index(a, ev(t.idx[k], env), t);
      const i = ev(t.idx[t.idx.length - 1], env);
      if (typeof a === 'string') throw E(line, 'On ne peut pas modifier une lettre d’un texte directement');
      index(a, i, t);
      a.d[i - a.lo] = val instanceof Arr ? copyV(val) : val;
    }
    function readTok(spec, name, line) {
      const type = spec ? spec.base : 'real';
      const need = () => { if (li >= lines.length) { const r = opt.prompt ? opt.prompt('Valeur de « ' + name + ' » ?') : null; if (r === null || r === undefined) throw E(line, 'Saisie annulée : le programme attend une valeur pour « ' + name + ' »'); lines.push(...String(r).split('\n')); } };
      if (type === 'str') { need(); return lines[li++]; }
      for (;;) {
        need();
        const m = /^\s*(\S+)\s*(.*)$/.exec(lines[li]);
        if (!m) { li++; continue; }
        lines[li] = m[2]; if (!m[2]) li++;
        const tok = m[1];
        if (type === 'bool') { const k = norm(tok); if (['vrai', 'true', '1'].includes(k)) return true; if (['faux', 'false', '0'].includes(k)) return false; throw E(line, '« ' + tok + ' » n’est pas un booléen (écris Vrai ou Faux)'); }
        const v = Number(tok.replace(',', '.'));
        if (!isFinite(v)) throw E(line, '« ' + tok + ' » n’est pas un nombre');
        if (type === 'int' && !Number.isInteger(v)) throw E(line, '« ' + tok + ' » n’est pas un nombre entier');
        return v;
      }
    }
    function execBlock(list, env) { for (const s of list) exec(s, env); }
    function exec(s, env) {
      tick(s.line);
      switch (s.n) {
        case 'assign': assign(s.target, ev(s.e, env), env, s.line); return;
        case 'write': { const t = s.args.map(x => fmt(ev(x, env))).join(''); out.push(t); onOut(t); return; }
        case 'read': for (const t of s.targets) {
          const base = t.n === 'var' ? t : t.a; const sc = find(env, base.name); const spec = sc ? sc.T.get(base.name) : null;
          assign(t, readTok(spec && spec.arr ? { base: spec.base } : spec, base.raw, s.line), env, s.line);
        } return;
        case 'if': if (bool(ev(s.cond, env), s.line)) execBlock(s.then, env); else if (s.else) execBlock(s.else, env); return;
        case 'while': while (bool(ev(s.cond, env), s.line)) { execBlock(s.body, env); tick(s.line); } return;
        case 'repeat': do { execBlock(s.body, env); tick(s.line); } while (!bool(ev(s.cond, env), s.line)); return;
        case 'for': {
          const a = num(ev(s.from, env), s.line, 'début de la boucle'), b = num(ev(s.to, env), s.line, 'fin de la boucle'), st = s.step ? num(ev(s.step, env), s.line, 'pas de la boucle') : 1;
          if (st === 0) throw E(s.line, 'Le pas de la boucle ne peut pas être 0 (elle ne finirait jamais)');
          const target = { n: 'var', name: s.v, raw: s.v, line: s.line };
          for (let i = a; st > 0 ? i <= b : i >= b; i += st) { assign(target, i, env, s.line); execBlock(s.body, env); tick(s.line); }
          return;
        }
        case 'select': {
          const v = ev(s.sel, env);
          for (const c of s.cases) for (const x of c.vals) {
            const hit = x.v ? ev(x.v, env) === v : (v >= ev(x.lo, env) && v <= ev(x.hi, env));
            if (hit) { execBlock(c.body, env); return; }
          }
          if (s.def) execBlock(s.def, env); return;
        }
        case 'callst': call(s.e, env); return;
        case 'ret': throw new Ret(s.e ? ev(s.e, env) : undefined);
      }
    }

    try {
      prog.consts.forEach(c => G.set(c.name, ev(c.e, root)));
      declare(prog.decls, root);
      execBlock(prog.main, root);
    } catch (e) {
      if (e instanceof AlgoError) return { out, error: { line: e.line, msg: e.message }, steps };
      if (e instanceof Ret) return { out, error: null, steps };
      if (e instanceof RangeError) return { out, error: { line: 0, msg: 'Trop d’appels imbriqués (récursion sans fin ?)' }, steps };
      throw e;
    }
    return { out, error: null, steps };
  }
  return { run, parse, fmt };
})();

/* ═════════════════════════ 2) PYTHON (Pyodide) ═════════════════════════ */
const PY_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const PY_FILES = ['pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'];
let pyBaseP = null;
/* Si un dossier ./pyodide/ est publié avec le site, on l'utilise (100 % hors-ligne). Sinon : le CDN, mis en cache par le service worker. */
function pyBase() {
  if (!pyBaseP) pyBaseP = fetch('./pyodide/pyodide.js', { method: 'HEAD' }).then(r => (r.ok ? new URL('./pyodide/', location.href).href : PY_CDN)).catch(() => PY_CDN);
  return pyBaseP;
}
const PYERR = {
  SyntaxError: 'Erreur de syntaxe : le code est mal écrit (parenthèse, deux-points ou guillemet oublié ?)',
  IndentationError: 'Erreur d’indentation : les lignes d’un même bloc doivent commencer au même niveau',
  NameError: 'Nom inconnu : cette variable ou fonction n’existe pas (faute de frappe ? pas encore créée ?)',
  TypeError: 'Erreur de type : tu mélanges des types incompatibles (nombre + texte, par exemple)',
  ValueError: 'Valeur incorrecte pour cette opération',
  ZeroDivisionError: 'Division par zéro !',
  IndexError: 'Case inexistante : l’indice dépasse la taille de la liste',
  KeyError: 'Clé introuvable dans le dictionnaire',
  AttributeError: 'Cet objet n’a pas cet attribut ou cette méthode',
  RecursionError: 'Trop d’appels récursifs : il manque sûrement un cas de base',
  EOFError: 'input() attend une valeur : remplis le champ « Entrée » avant d’exécuter',
  ModuleNotFoundError: 'Ce module n’est pas disponible dans le navigateur'
};
function pyWorkerMain() {
  let py = null, lines = [], li = 0;
  self.onmessage = async e => {
    const m = e.data;
    try {
      if (m.t === 'init') {
        importScripts(m.base + 'pyodide.js');
        py = await loadPyodide({ indexURL: m.base });
        py.setStdout({ batched: s => self.postMessage({ t: 'out', s }) });
        py.setStderr({ batched: s => self.postMessage({ t: 'err', s }) });
        py.setStdin({ stdin: () => (li < lines.length ? lines[li++] : undefined) });
        self.postMessage({ t: 'ready' });
      } else if (m.t === 'run') {
        lines = (m.stdin || '').split('\n'); if (lines.length && lines[lines.length - 1] === '') lines.pop(); li = 0;
        try { const g = py.globals.get('dict')(); g.set('__name__', '__main__'); try { await py.runPythonAsync(m.code, { globals: g }); } finally { g.destroy(); } self.postMessage({ t: 'done' }); }
        catch (er) { self.postMessage({ t: 'exc', m: String(er && er.message || er) }); }
      }
    } catch (er) { self.postMessage({ t: 'fatal', m: String(er && er.message || er) }); }
  };
}
const PyRun = {
  w: null, ready: null, job: null,
  start(onStatus) {
    if (this.ready) return this.ready;
    this.ready = new Promise((ok, ko) => {
      const w = this.w = new Worker(URL.createObjectURL(new Blob(['(' + pyWorkerMain + ')()'], { type: 'text/javascript' })));
      onStatus && onStatus('Chargement de Python (environ 10 Mo, une seule fois)…');
      w.onmessage = e => {
        const m = e.data;
        if (m.t === 'ready') ok();
        else if (m.t === 'fatal' && !this.job) { this.reset(); ko(new Error(m.m)); }
        else if (this.job) this.job(m);
      };
      w.onerror = e => { this.reset(); ko(new Error(e.message || 'Impossible de démarrer Python')); };
      pyBase().then(base => w.postMessage({ t: 'init', base }));
    });
    return this.ready;
  },
  /* Télécharge Python une fois pour toutes : ensuite il marche sans connexion */
  async prefetch(onProgress) {
    const base = await pyBase(); let n = 0;
    for (const f of PY_FILES) {
      onProgress && onProgress(n / (PY_FILES.length + 1), f);
      const r = await fetch(base + f); if (!r.ok) throw new Error(f + ' : ' + r.status);
      await r.arrayBuffer(); n++;
    }
    onProgress && onProgress(n / (PY_FILES.length + 1), 'démarrage');
    await this.start();
    try { localStorage.setItem('xb.pyready', '1'); } catch (e) {}
    onProgress && onProgress(1, '');
  },
  reset() { if (this.w) this.w.terminate(); this.w = null; this.ready = null; this.job = null; },
  stop() { const j = this.job; this.reset(); if (j) j({ t: 'stopped' }); },
  async run(code, stdin, hooks = {}) {
    try { await this.start(hooks.onStatus); }
    catch (e) { return { out: '', err: 'Python n’a pas pu se charger (' + e.message + '). Vérifie ta connexion internet : il se télécharge la première fois.', line: 0 }; }
    hooks.onStatus && hooks.onStatus('Exécution…');
    return new Promise(res => {
      let out = '', err = '', timer = setTimeout(() => this.stop(), hooks.maxMs || 15000), timedOut = true;
      this.job = m => {
        if (m.t === 'out') { out += m.s + '\n'; hooks.onOut && hooks.onOut(m.s); }
        else if (m.t === 'err') err += m.s + '\n';
        else if (m.t === 'done') { clearTimeout(timer); this.job = null; res({ out, err, line: 0 }); }
        else if (m.t === 'exc') {
          clearTimeout(timer); this.job = null;
          const L = m.m.split('\n').filter(x => x.trim()), lm = [...m.m.matchAll(/File "<exec>", line (\d+)/g)].pop();
          const lastL = L[L.length - 1] || m.m, type = (/^(\w+)(?:Error|Exception)?/.exec(lastL) || [])[1] || '';
          const key = Object.keys(PYERR).find(k => lastL.startsWith(k));
          res({ out, err: (key ? PYERR[key] + '\n→ ' : '') + lastL, line: lm ? +lm[1] : 0 });
        } else if (m.t === 'stopped') { clearTimeout(timer); res({ out, err: 'Exécution arrêtée (' + (hooks.userStop ? 'stop' : 'trop long : boucle infinie ?') + ').', line: 0 }); }
      };
      this.w.postMessage({ t: 'run', code, stdin });
    });
  }
};

/* ═════════════════════════ 3) SERVEUR (Judge0) ═════════════════════════ */
const J0 = {
  DEFAULT: 'https://ce.judge0.com',
  base() { return (localStorage.getItem('xb.j0') || this.DEFAULT).replace(/\/+$/, ''); },
  cache: {}, abort: null,
  b64: s => btoa(unescape(encodeURIComponent(s))),
  unb64: s => { if (!s) return ''; try { return new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))); } catch (e) { return atob(s); } },
  async langId(L) {
    const base = this.base(), [re, fb] = L.j0;
    try {
      if (!this.cache[base]) { const r = await fetch(base + '/languages'); this.cache[base] = await r.json(); }
      const rx = new RegExp(re), hit = this.cache[base].filter(x => rx.test(x.name)).sort((a, b) => b.id - a.id)[0];
      return hit ? hit.id : fb;
    } catch (e) { return fb; }
  },
  async run(L, code, stdin, hooks = {}) {
    const base = this.base(); hooks.onStatus && hooks.onStatus('Envoi au serveur…');
    const ctl = this.abort = new AbortController();
    try {
      const id = await this.langId(L);
      let r = await fetch(base + '/submissions?base64_encoded=true&wait=false', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language_id: id, source_code: this.b64(code), stdin: this.b64(stdin || '') }) });
      if (r.status === 429) return { out: '', err: 'Le serveur reçoit trop de demandes en ce moment. Attends quelques secondes et réessaie.', line: 0 };
      if (!r.ok) return { out: '', err: 'Le serveur d’exécution a refusé la demande (code ' + r.status + ').', line: 0 };
      const { token } = await r.json();
      hooks.onStatus && hooks.onStatus('Compilation et exécution…');
      for (let k = 0; k < 45; k++) {
        await new Promise(ok => setTimeout(ok, k < 3 ? 500 : 900));
        r = await fetch(base + '/submissions/' + token + '?base64_encoded=true&fields=stdout,stderr,compile_output,message,status,time', { signal: ctl.signal });
        if (!r.ok) continue;
        const d = await r.json();
        if (d.status && d.status.id > 2) return this.format(d);
      }
      return { out: '', err: 'Le serveur met trop de temps à répondre. Réessaie dans un instant.', line: 0 };
    } catch (e) {
      if (e.name === 'AbortError') return { out: '', err: 'Exécution arrêtée.', line: 0 };
      return { out: '', err: 'Impossible de joindre le serveur d’exécution. Vérifie ta connexion internet (ce langage a besoin d’un serveur pour s’exécuter).', line: 0 };
    } finally { this.abort = null; }
  },
  stop() { if (this.abort) this.abort.abort(); },
  format(d) {
    const out = this.unb64(d.stdout), so = this.unb64(d.stderr), co = this.unb64(d.compile_output), msg = this.unb64(d.message);
    const st = d.status || {}; let err = '';
    if (st.id === 6) err = 'Erreur de compilation :\n' + (co || msg);
    else if (st.id === 5) err = 'Temps dépassé : ton programme tourne trop longtemps (boucle infinie ?).';
    else if (st.id !== 3) err = (so || msg || co || st.description || 'Erreur') + (so && st.description ? '' : '');
    else err = so;
    const lm = /(?:main|Main|prog|script|source|Program)[\w.]*[:(](\d+)/.exec(err) || /line (\d+)/i.exec(err);
    return { out, err: err.trim(), line: lm ? +lm[1] : 0, ok: st.id === 3, time: d.time };
  }
};

/* ═════════════════════════ 4) JAVASCRIPT (console) ═════════════════════════ */
const JSERR = [
  [/^(\w+) is not defined/, m => 'Variable inconnue : « ' + m[1] + ' » n’existe pas (faute de frappe ? pas encore déclarée avec let/const ?)'],
  [/Cannot read propert(?:y|ies) of (undefined|null)/, () => 'Tu essaies de lire une propriété sur une valeur vide (undefined/null) : vérifie que la variable ou la case existe'],
  [/is not a function/, () => 'Ce que tu appelles n’est pas une fonction : vérifie le nom et les parenthèses'],
  [/Assignment to constant variable/, () => 'Une variable déclarée avec const ne peut pas changer : utilise let si elle doit être modifiée'],
  [/Maximum call stack/, () => 'Trop d’appels récursifs : il manque sûrement un cas de base qui arrête la fonction'],
  [/Unexpected token|Unexpected end|missing \)|Unexpected identifier|Invalid or unexpected/, () => 'Erreur de syntaxe : il manque ou il y a en trop une parenthèse, une accolade, une virgule ou un guillemet'],
  [/Invalid array length/, () => 'Taille de tableau impossible (nombre négatif ou trop grand)'],
  [/already been declared/, () => 'Ce nom est déjà utilisé : une variable ne se déclare (let/const) qu’une seule fois']
];
function jsWorkerMain() {
  const post = (t, s) => self.postMessage({ t, s });
  const fmt = a => a.map(x => { if (typeof x === 'string') return x; try { return typeof x === 'object' && x !== null ? JSON.stringify(x) : String(x); } catch (e) { return String(x); } }).join(' ');
  ['log', 'info', 'debug', 'warn', 'error'].forEach(k => console[k] = (...a) => post('out', fmt(a)));
  self.onmessage = async e => {
    const lines = (e.data.stdin || '').split('\n'); let li = 0;
    self.prompt = () => (li < lines.length ? lines[li++] : null); self.readline = self.prompt;
    try { const AF = Object.getPrototypeOf(async function () {}).constructor; await new AF(e.data.code)(); post('done'); }
    catch (er) {
      let ln = 0; const m = /<anonymous>:(\d+):\d+/.exec(String(er && er.stack));
      if (m) ln = Math.max(0, +m[1] - 2);
      post('exc', JSON.stringify({ n: (er && er.name) || 'Error', m: String((er && er.message) || er), l: ln }));
    }
  };
}
const JsRun = {
  w: null,
  stop() { if (this.w) { this.w.terminate(); this.w = null; } if (this.fin) this.fin({ out: this.buf || '', err: 'Exécution arrêtée.', line: 0 }); },
  run(code, stdin, hooks = {}) {
    return new Promise(res => {
      let out = '', done = false; this.buf = '';
      const w = this.w = new Worker(URL.createObjectURL(new Blob(['(' + jsWorkerMain + ')()'], { type: 'text/javascript' })));
      const fin = r => { if (done) return; done = true; clearTimeout(timer); w.terminate(); if (this.w === w) this.w = null; this.fin = null; res(r); };
      this.fin = fin;
      const timer = setTimeout(() => fin({ out, err: 'Le programme tourne depuis trop longtemps : il y a sûrement une boucle infinie (la condition ne devient jamais fausse).', line: 0 }), hooks.maxMs || 8000);
      w.onmessage = e => {
        const m = e.data;
        if (m.t === 'out') { out += m.s + '\n'; this.buf = out; hooks.onOut && hooks.onOut(m.s); if (out.length > 2e6) fin({ out: out.slice(0, 2e6), err: 'Trop de texte affiché : ton programme affiche sans s’arrêter ?', line: 0 }); }
        else if (m.t === 'done') fin({ out, err: '', line: 0 });
        else if (m.t === 'exc') {
          const d = JSON.parse(m.s), hit = JSERR.map(([re, f]) => { const x = re.exec(d.m); return x ? f(x) : null; }).find(Boolean);
          fin({ out, err: (hit ? hit + '\n→ ' : '') + d.n + ' : ' + d.m, line: d.l });
        }
      };
      w.onerror = e => fin({ out, err: 'Erreur : ' + (e.message || 'inconnue'), line: e.lineno ? Math.max(0, e.lineno - 2) : 0 });
      w.postMessage({ code, stdin });
    });
  }
};
