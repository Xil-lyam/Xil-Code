/* Parcours de langages (C, C++, Java) — générateur partagé : langTrack(spec)
   Les histoires illustrées viennent de LESSON_STORY (ids print, var, cond, for) ; chaque langage donne le texte + le code. */
function langTrack(S) {
  const ind = (s, n) => s.split('\n').map(l => l ? ' '.repeat(n) + l : l).join('\n');
  const w = b => S.w(ind(b, S.ind === undefined ? 2 : S.ind));
  const ex = (id, n, q, hint, body, startBody, tests, qcm) => qcm ? Object.assign({ id, n, kind: 'qcm' }, qcm) : { id, n, q, hint, start: w(startBody), sol: w(body), tests };
  const rd = S.rd, pr = S.pr, cm = S.cm;
  const T3 = (f, ins) => ins.map(i => ({ i: String(i[0]), o: String(i[1]) }));
  const L = [
    { id: 'print', n: 'Afficher un message', ic: '💬', intro: 'Afficher du texte à l’écran.', txt: S.t.print, demo: w(pr('"Bonjour !"') + '\n' + pr('"Je débute en ' + S.n + '"')),
      ex: [
        ex(S.id + '_p_q', 'Le bon outil', null, null, null, null, null, { q: S.t.q1, choices: S.t.c1, ans: S.t.a1, hint: S.t.h1, why: S.t.w1 }),
        ex(S.id + '_p_bonjour', 'Bonjour', 'Affiche exactement : Bonjour', 'Utilise l’instruction d’affichage avec un texte entre guillemets.', pr('"Bonjour"'), cm + ' écris ton affichage ici', [{ i: '', o: 'Bonjour' }, { i: 'x', o: 'Bonjour' }]),
        ex(S.id + '_p_deux', 'Deux lignes', 'Affiche `Salut` puis, sur la ligne suivante, `Xil`.', 'Deux affichages l’un après l’autre.', pr('"Salut"') + '\n' + pr('"Xil"'), cm + ' deux affichages', [{ i: '', o: 'Salut\nXil' }, { i: '1', o: 'Salut\nXil' }])] },
    { id: 'var', n: 'Variables et calculs', ic: '📦', intro: 'Ranger des valeurs et calculer.', txt: S.t.var, demo: w(S.decl('a', 3) + '\n' + S.decl('b', 4) + '\n' + pr('a + b')),
      ex: [
        ex(S.id + '_v_q', 'Type', null, null, null, null, null, { q: S.t.q2, choices: S.t.c2, ans: S.t.a2, hint: S.t.h2, why: S.t.w2 }),
        ex(S.id + '_v_double', 'Le double', 'Lis un entier `n` et affiche son double.', 'Multiplie par 2.', rd('n') + '\n' + pr('n * 2'), rd('n') + '\n' + cm + ' affiche le double', T3(0, [[4, 8], [0, 0], [-3, -6]])),
        ex(S.id + '_v_somme', 'Somme', 'Lis deux entiers `a` puis `b` (un par ligne) et affiche `a + b`.', 'Deux lectures puis un affichage.', rd('a') + '\n' + rd('b') + '\n' + pr('a + b'), rd('a') + '\n' + rd('b') + '\n' + cm + ' affiche la somme', T3(0, [['2\n3', 5], ['10\n-4', 6], ['0\n0', 0]]))] },
    { id: 'cond', n: 'Conditions', ic: '🔀', intro: 'Choisir selon une condition.', txt: S.t.cond, demo: w(S.decl('age', 15) + '\n' + S.ife('age >= 18', pr('"Majeur"'), pr('"Mineur"'))),
      ex: [
        ex(S.id + '_c_q', 'Comparer', null, null, null, null, null, { q: S.t.q3, choices: S.t.c3, ans: S.t.a3, hint: S.t.h3, why: S.t.w3 }),
        ex(S.id + '_c_pair', 'Pair ou impair', 'Lis un entier `n`. Affiche `pair` s’il est pair, sinon `impair`.', 'Le reste de la division par 2 : n % 2.', rd('n') + '\n' + S.ife('n % 2 == 0', pr('"pair"'), pr('"impair"')), rd('n') + '\n' + cm + ' pair ou impair ?', T3(0, [[4, 'pair'], [7, 'impair'], [0, 'pair']])),
        ex(S.id + '_c_max', 'Le plus grand', 'Lis deux entiers `a` puis `b` (un par ligne). Affiche le plus grand (ou la valeur commune).', 'if a > b …', rd('a') + '\n' + rd('b') + '\n' + S.ife('a > b', pr('a'), pr('b')), rd('a') + '\n' + rd('b') + '\n' + cm + ' affiche le plus grand', T3(0, [['3\n9', 9], ['9\n3', 9], ['5\n5', 5]]))] },
    { id: 'for', n: 'La boucle Pour', ic: '🔁', intro: 'Répéter un nombre de fois.', txt: S.t.loop, demo: w(S.forprint('1', '3')),
      ex: [
        ex(S.id + '_f_q', 'Compter', null, null, null, null, null, { q: S.t.q4, choices: S.t.c4, ans: S.t.a4, hint: S.t.h4, why: S.t.w4 }),
        ex(S.id + '_f_liste', 'De 1 à n', 'Lis `n`. Affiche les nombres de 1 à n, un par ligne.', 'Une boucle de 1 à n.', rd('n') + '\n' + S.forprint('1', 'n'), rd('n') + '\n' + cm + ' une boucle ici', T3(0, [[3, '1\n2\n3'], [1, '1'], [5, '1\n2\n3\n4\n5']])),
        ex(S.id + '_f_total', 'Total de 1 à n', 'Lis `n`. Affiche 1 + 2 + … + n.', 'Une variable total, qu’on augmente dans la boucle.', rd('n') + '\n' + S.sum('n'), rd('n') + '\n' + cm + ' calcule le total', T3(0, [[4, 10], [1, 1], [100, 5050]]))] }
  ];
  const X = (typeof LANG_X !== 'undefined') && LANG_X[S.id];
  if (X) {
    const last = X.zero ? 'à partir de 0' : 'à partir de 1', lastI = X.zero ? '4' : '5';
    const mk = (id, n, q, hint, funcs, body, startBody, tests) => ({ id, n, q, hint, start: X.wf(funcs, startBody), sol: X.wf(funcs, body), tests });
    const mkA = (id, n, q, hint, body, tests) => ({ id, n, q, hint, start: w(X.rdA + '\n' + cm + ' à toi de jouer'), sol: w(X.rdA + '\n' + body), tests });
    L.push({ id: 'arr', n: 'Les tableaux', ic: '🧺', intro: 'Ranger plusieurs valeurs sous un seul nom.', txt: X.t.arr, demo: w(X.demoA),
      ex: [
        { id: S.id + '_a_q', n: 'Les cases', kind: 'qcm', q: 'Un tableau a 5 cases, numérotées ' + last + '. Quel est le numéro de la DERNIÈRE case ?', choices: ['4', '5', '6'], ans: X.zero ? 0 : 1, hint: 'Compte bien depuis le début.', why: 'Numérotées ' + last + ', la dernière porte le numéro ' + lastI + '.' },
        mkA(S.id + '_a_max', 'Le plus grand', 'Lis `n`, puis `n` entiers (un par ligne). Affiche le plus grand.', 'Garde le meilleur trouvé dans une variable.', X.maxA, [{ i: '3\n4\n9\n2', o: '9' }, { i: '1\n7', o: '7' }, { i: '4\n-5\n-2\n-9\n-3', o: '-2' }]),
        mkA(S.id + '_a_rev', 'À l’envers', 'Lis `n`, puis `n` entiers (un par ligne). Affiche-les dans l’ordre inverse, un par ligne.', 'Une boucle qui part de la fin.', X.revA, [{ i: '3\n1\n2\n3', o: '3\n2\n1' }, { i: '1\n5', o: '5' }, { i: '2\n8\n9', o: '9\n8' }])] });
    L.push({ id: 'fn', n: 'Les fonctions', ic: '🧩', intro: 'Une fonction est une recette réutilisable.', txt: X.t.fn, demo: X.wf(X.fCarre, X.mCarre.split('\n').pop().replace(/\(carre n\)/, '(carre 5)').replace(/carre\(\$?n\)/, 'carre(5)')),
      ex: [
        { id: S.id + '_fn_q', n: 'À quoi sert return ?', kind: 'qcm', q: 'Dans une fonction, à quoi sert `return` (ou le résultat renvoyé) ?', choices: ['À renvoyer le résultat à celui qui appelle', 'À répéter la fonction', 'À effacer la fonction'], ans: 0, hint: 'La machine à jus rend du jus.', why: 'return renvoie le résultat à l’endroit où la fonction est appelée.' },
        mk(S.id + '_fn_carre', 'La fonction carre', 'Écris une fonction `carre` qui renvoie le carré de son paramètre. Lis `n` et affiche `carre(n)`.', 'carre(x) = x * x', X.fCarre, X.mCarre, cm + ' écris carre puis affiche carre(n)', [{ i: '5', o: '25' }, { i: '0', o: '0' }, { i: '-3', o: '9' }]),
        mk(S.id + '_fn_plus', 'Le plus grand de deux', 'Écris une fonction `plusgrand(a, b)`. Lis `a` puis `b` (un par ligne) et affiche `plusgrand(a, b)`.', 'if a > b renvoie a, sinon b.', X.fPlus, X.mPlus, cm + ' écris plusgrand puis affiche le résultat', [{ i: '3\n9', o: '9' }, { i: '9\n3', o: '9' }, { i: '4\n4', o: '4' }])] });
  }
  return registerTrack({ id: S.id, ed: S.ed, grp: 'lang', n: S.n, ic: S.ic, col: S.col, off: S.off, d: S.d, lessons: L });
}

/* ---------- C ---------- */
langTrack({ id: 'c', ed: 'c', n: 'C', ic: '⚙️', col: '#5c6bc0', off: 'eng', d: 'Le langage proche de la machine : afficher, calculer, décider, répéter.', cm: '//', ind: 4,
  w: b => '#include <stdio.h>\n\nint main(void) {\n' + b + '\n    return 0;\n}\n',
  rd: v => 'int ' + v + ';\nscanf("%d", &' + v + ');',
  pr: e => /^"/.test(e) ? 'printf("%s\\n", ' + e + ');' : 'printf("%d\\n", ' + e + ');',
  decl: (v, x) => 'int ' + v + ' = ' + x + ';',
  ife: (c, a, b) => 'if (' + c + ') {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for (int i = ' + a + '; i <= ' + z + '; i++) {\n    printf("%d\\n", i);\n}',
  sum: n => 'int total = 0;\nfor (int i = 1; i <= ' + n + '; i++) {\n    total += i;\n}\nprintf("%d\\n", total);',
  t: {
    print: 'En C, `printf("...\\n");` affiche du texte. `\\n` fait un retour à la ligne. Tout se met dans `main`, et chaque instruction finit par `;`.',
    var: 'En C, il faut dire le type : `int` pour un entier. `scanf("%d", &n);` lit un entier. Pour l’afficher, `printf("%d\\n", n);` (%d = « un entier ici »).',
    cond: 'En C : `if (condition) { … } else { … }`. La condition est entre parenthèses. On compare avec `==`, `!=`, `<`, `>`, `<=`, `>=`.',
    loop: 'En C : `for (int i = 1; i <= 3; i++) { … }` : départ ; tant que ; pas. `i++` veut dire « ajoute 1 à i ».',
    q1: 'Quelle fonction C affiche du texte ?', c1: ['print()', 'printf()', 'echo()'], a1: 1, h1: 'Elle finit par f comme « formaté ».', w1: 'printf affiche du texte formaté.',
    q2: 'Quel type C pour un nombre entier ?', c2: ['int', 'text', 'number'], a2: 0, h2: 'Abréviation d’« integer ».', w2: '`int` stocke un entier.',
    q3: 'Comment teste-t-on « a égal b » en C ?', c3: ['a = b', 'a == b', 'a := b'], a3: 1, h3: 'Deux signes.', w3: '`==` compare ; `=` range une valeur.',
    q4: 'Dans `for (int i = 0; i < 3; i++)`, combien de tours ?', c4: ['2', '3', '4'], a4: 1, h4: 'i vaut 0, 1, puis 2.', w4: 'i prend les valeurs 0, 1, 2 : 3 tours.'
  } });

/* ---------- C++ ---------- */
langTrack({ id: 'cpp', ed: 'cpp', n: 'C++', ic: '🧱', col: '#00599c', off: 'eng', d: 'C avec des super-pouvoirs : flux, objets, bibliothèque standard.', cm: '//', ind: 4,
  w: b => '#include <iostream>\nusing namespace std;\n\nint main() {\n' + b + '\n    return 0;\n}\n',
  rd: v => 'int ' + v + ';\ncin >> ' + v + ';',
  pr: e => 'cout << ' + e + ' << endl;',
  decl: (v, x) => 'int ' + v + ' = ' + x + ';',
  ife: (c, a, b) => 'if (' + c + ') {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for (int i = ' + a + '; i <= ' + z + '; i++) {\n    cout << i << endl;\n}',
  sum: n => 'int total = 0;\nfor (int i = 1; i <= ' + n + '; i++) {\n    total += i;\n}\ncout << total << endl;',
  t: {
    print: 'En C++, `cout << "texte" << endl;` affiche du texte. `<<` « envoie » vers l’écran, `endl` passe à la ligne. Tout est dans `main`.',
    var: 'En C++, on donne le type : `int n;`. `cin >> n;` lit une valeur, `cout << n;` l’affiche. Les flèches `>>` et `<<` montrent le sens des données.',
    cond: 'En C++ : `if (condition) { … } else { … }`. On compare avec `==`, `!=`, `<`, `>`, `<=`, `>=`.',
    loop: 'En C++ : `for (int i = 1; i <= 3; i++) { … }` : départ ; tant que ; pas.',
    q1: 'Que veut dire `endl` ?', c1: ['Fin du programme', 'Retour à la ligne', 'Effacer l’écran'], a1: 1, h1: 'end line.', w1: 'endl termine la ligne.',
    q2: 'Pour LIRE une valeur au clavier, on utilise :', c2: ['cout', 'cin', 'cread'], a2: 1, h2: 'Le c vient de « console », i de « input ».', w2: 'cin lit au clavier ; cout écrit à l’écran.',
    q3: 'Que vaut `7 % 2` ?', c3: ['3', '1', '0'], a3: 1, h3: 'Le reste de la division.', w3: '7 = 3×2 + 1 : le reste vaut 1.',
    q4: 'Que fait `i++` ?', c4: ['Ajoute 1 à i', 'Multiplie i par 2', 'Met i à zéro'], a4: 0, h4: 'Le pas de la boucle.', w4: 'i++ augmente i de 1.'
  } });

/* ---------- Java ---------- */
langTrack({ id: 'java', ed: 'java', n: 'Java', ic: '☕', col: '#e76f00', off: 'srv', d: 'Un langage très utilisé : classes, types, programmes solides.', cm: '//', ind: 8,
  w: b => 'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n' + b + '\n    }\n}\n',
  rd: v => 'int ' + v + ' = sc.nextInt();',
  pr: e => 'System.out.println(' + e + ');',
  decl: (v, x) => 'int ' + v + ' = ' + x + ';',
  ife: (c, a, b) => 'if (' + c + ') {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for (int i = ' + a + '; i <= ' + z + '; i++) {\n    System.out.println(i);\n}',
  sum: n => 'int total = 0;\nfor (int i = 1; i <= ' + n + '; i++) {\n    total += i;\n}\nSystem.out.println(total);',
  t: {
    print: 'En Java, tout est dans une classe `Main` et dans la méthode `main`. `System.out.println("texte");` affiche et passe à la ligne.',
    var: 'En Java, on donne le type : `int n = 5;`. Pour lire au clavier, on crée un `Scanner` puis `sc.nextInt()` lit un entier.',
    cond: 'En Java : `if (condition) { … } else { … }`. On compare avec `==`, `!=`, `<`, `>`, `<=`, `>=`.',
    loop: 'En Java : `for (int i = 1; i <= 3; i++) { … }` : départ ; tant que ; pas.',
    q1: 'Quelle instruction affiche et passe à la ligne ?', c1: ['System.out.println', 'print.line', 'echo'], a1: 0, h1: 'Elle commence par System.', w1: 'System.out.println affiche puis saute une ligne.',
    q2: 'Quel mot déclare un nombre entier ?', c2: ['int', 'integer', 'num'], a2: 0, h2: 'Court !', w2: '`int` est le type entier de Java.',
    q3: 'Que vaut `10 % 3` ?', c3: ['3', '1', '0'], a3: 1, h3: 'Reste de 10 ÷ 3.', w3: '10 = 3×3 + 1 : le reste est 1.',
    q4: 'Combien de fois : `for (int i = 1; i <= 4; i++)` ?', c4: ['3', '4', '5'], a4: 1, h4: 'i vaut 1, 2, 3, 4.', w4: 'i va de 1 à 4 inclus : 4 tours.'
  } });
