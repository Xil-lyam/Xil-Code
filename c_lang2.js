/* Parcours TypeScript, Lua, Lisp, Ruby (générateur langTrack défini dans c_lang1.js) */
const _ife = (open, mid, close) => (c, a, b) => open(c) + '\n    ' + a + '\n' + mid + '\n    ' + b + '\n' + close;

/* ---------- TypeScript ---------- */
langTrack({ id: 'ts', ed: 'ts', n: 'TypeScript', ic: '🔷', col: '#3178c6', off: 'eng', d: 'JavaScript avec des types : le code qui se vérifie tout seul.', cm: '//', ind: 0,
  w: b => b + '\n',
  rd: v => 'const ' + v + ': number = Number(prompt());',
  pr: e => 'console.log(' + e + ');',
  decl: (v, x) => 'let ' + v + ': number = ' + x + ';',
  ife: (c, a, b) => 'if (' + c + ') {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for (let i = ' + a + '; i <= ' + z + '; i++) {\n    console.log(i);\n}',
  sum: n => 'let total: number = 0;\nfor (let i = 1; i <= ' + n + '; i++) {\n    total += i;\n}\nconsole.log(total);',
  t: {
    print: 'En TypeScript, `console.log("texte");` affiche du texte dans la console. Chaque instruction finit par `;`.',
    var: 'En TypeScript, on écrit le type après le nom : `let age: number = 12;`. `prompt()` lit ce que tape l’utilisateur (comme du texte, d’où `Number(...)`).',
    cond: 'En TypeScript : `if (condition) { … } else { … }`. On compare avec `===` ou `==`, `!=`, `<`, `>`, `<=`, `>=`.',
    loop: 'En TypeScript : `for (let i = 1; i <= 3; i++) { … }` : départ ; tant que ; pas.',
    q1: 'Quelle instruction affiche du texte ?', c1: ['console.log()', 'print()', 'echo()'], a1: 0, h1: 'On écrit dans la « console ».', w1: 'console.log affiche dans la console.',
    q2: 'Qu’apporte TypeScript par rapport à JavaScript ?', c2: ['Des types', 'Plus de vitesse', 'Des images'], a2: 0, h2: 'Pense à `: number`.', w2: 'Les types détectent des erreurs avant même de lancer le code.',
    q3: 'Que vaut `7 % 2` ?', c3: ['3', '1', '0'], a3: 1, h3: 'Le reste de la division.', w3: '7 = 3×2 + 1 : le reste est 1.',
    q4: 'Combien de tours : `for (let i = 0; i < 3; i++)` ?', c4: ['2', '3', '4'], a4: 1, h4: 'i vaut 0, 1, 2.', w4: '3 valeurs de i : 3 tours.'
  } });

/* ---------- Lua ---------- */
langTrack({ id: 'lua', ed: 'lua', n: 'Lua', ic: '🌙', col: '#2c2d72', off: 'eng', d: 'Un petit langage très utilisé dans les jeux vidéo.', cm: '--', ind: 0,
  w: b => b + '\n',
  rd: v => 'local ' + v + ' = math.floor(io.read("n"))',
  pr: e => 'print(' + e + ')',
  decl: (v, x) => 'local ' + v + ' = ' + x,
  ife: (c, a, b) => 'if ' + c + ' then\n    ' + a + '\nelse\n    ' + b + '\nend',
  forprint: (a, z) => 'for i = ' + a + ', ' + z + ' do\n    print(i)\nend',
  sum: n => 'local total = 0\nfor i = 1, ' + n + ' do\n    total = total + i\nend\nprint(total)',
  t: {
    print: 'En Lua, `print("texte")` affiche du texte et passe à la ligne. Pas de `;` obligatoire.',
    var: 'En Lua, `local age = 12` crée une variable (pas besoin de type). `io.read("n")` lit un nombre ; `math.floor` en fait un entier.',
    cond: 'En Lua : `if condition then … else … end`. On compare avec `==`, `~=` (différent), `<`, `>`, `<=`, `>=`.',
    loop: 'En Lua : `for i = 1, 3 do … end`. La boucle va de 1 à 3 inclus.',
    q1: 'Quelle instruction Lua affiche du texte ?', c1: ['print()', 'echo()', 'console.log()'], a1: 0, h1: 'Très simple, comme en Python.', w1: 'print affiche du texte.',
    q2: 'Comment crée-t-on une variable locale ?', c2: ['var x = 1', 'local x = 1', 'int x = 1'], a2: 1, h2: 'Un mot qui veut dire « ici ».', w2: '`local` crée une variable locale.',
    q3: 'Comment écrit-on « différent de » en Lua ?', c3: ['!=', '~=', '<>'], a3: 1, h3: 'Un signe un peu spécial : le tilde.', w3: 'En Lua : `~=`.',
    q4: 'Que fait `for i = 1, 4 do` ?', c4: ['3 tours', '4 tours', '5 tours'], a4: 1, h4: 'La borne de fin est comprise.', w4: 'i vaut 1, 2, 3, 4 : 4 tours.'
  } });

/* ---------- Lisp ---------- */
(() => {
  const X = { 'age >= 18': '(>= age 18)', 'n % 2 == 0': '(= (mod n 2) 0)', 'a > b': '(> a b)', 'a + b': '(+ a b)', 'n * 2': '(* n 2)', a: 'a', b: 'b' };
  langTrack({ id: 'lisp', ed: 'lisp', n: 'Lisp', ic: '🧬', col: '#8c4fb3', off: 'eng', d: 'Un langage tout en parenthèses : une autre façon de penser.', cm: ';', ind: 0,
    w: b => b + '\n',
    rd: v => '(setq ' + v + ' (read))',
    pr: e => '(format t "~a~%" ' + (/^"/.test(e) ? e : X[e]) + ')',
    decl: (v, x) => '(setq ' + v + ' ' + x + ')',
    ife: (c, a, b) => '(if ' + X[c] + '\n    ' + a + '\n    ' + b + ')',
    forprint: (a, z) => '(loop for i from ' + a + ' to ' + z + ' do (format t "~a~%" i))',
    sum: n => '(let ((total 0))\n  (loop for i from 1 to ' + n + ' do (setq total (+ total i)))\n  (format t "~a~%" total))',
    t: {
      print: 'En Lisp, tout est une liste entre parenthèses : `(format t "texte~%")`. `~%` fait un retour à la ligne. Le premier mot de la parenthèse est l’action.',
      var: 'En Lisp, `(setq age 12)` range 12 dans `age`. Un calcul s’écrit avec l’opération en premier : `(+ 3 4)` donne 7. `(read)` lit un nombre.',
      cond: 'En Lisp : `(if condition alors sinon)`. Une comparaison s’écrit `(>= age 18)`, `(= a b)`, `(< a b)`. `(mod n 2)` donne le reste.',
      loop: 'En Lisp : `(loop for i from 1 to 3 do …)` répète pour i de 1 à 3 inclus.',
      q1: 'Où écrit-on le nom de l’opération en Lisp ?', c1: ['Au début de la parenthèse', 'À la fin', 'Entre les nombres'], a1: 0, h1: '(+ 3 4)', w1: 'En Lisp, on met l’opération en premier : (+ 3 4).',
      q2: 'Que vaut `(* 3 4)` ?', c2: ['7', '12', '34'], a2: 1, h2: 'Le signe * multiplie.', w2: '3 × 4 = 12.',
      q3: 'Que fait `(if (> 5 2) "oui" "non")` ?', c3: ['Renvoie "oui"', 'Renvoie "non"', 'Une erreur'], a3: 0, h3: '5 est plus grand que 2.', w3: 'La condition est vraie : on prend la première valeur.',
      q4: 'Que fait `(loop for i from 1 to 3 do …)` ?', c4: ['2 tours', '3 tours', '4 tours'], a4: 1, h4: 'i prend 1, 2, 3.', w4: 'i va de 1 à 3 inclus : 3 tours.'
    } });
})();

/* ---------- Ruby ---------- */
langTrack({ id: 'rb', ed: 'rb', n: 'Ruby', ic: '💎', col: '#cc342d', off: 'srv', d: 'Un langage agréable à lire, pensé pour le plaisir de coder.', cm: '#', ind: 0,
  w: b => b + '\n',
  rd: v => v + ' = gets.to_i',
  pr: e => 'puts ' + e,
  decl: (v, x) => v + ' = ' + x,
  ife: (c, a, b) => 'if ' + c + '\n    ' + a + '\nelse\n    ' + b + '\nend',
  forprint: (a, z) => '(' + a + '..' + z + ').each do |i|\n    puts i\nend',
  sum: n => 'total = 0\n(1..' + n + ').each do |i|\n    total += i\nend\nputs total',
  t: {
    print: 'En Ruby, `puts "texte"` affiche du texte et passe à la ligne. Pas de parenthèses ni de `;` obligatoires.',
    var: 'En Ruby, `age = 12` crée une variable (pas de type à écrire). `gets` lit une ligne ; `.to_i` la transforme en entier.',
    cond: 'En Ruby : `if condition … else … end`. On compare avec `==`, `!=`, `<`, `>`, `<=`, `>=`.',
    loop: 'En Ruby : `(1..3).each do |i| … end`. `1..3` veut dire « de 1 à 3 inclus ».',
    q1: 'Quelle instruction Ruby affiche et passe à la ligne ?', c1: ['puts', 'print_line', 'echo'], a1: 0, h1: 'Trois lettres, comme « put string ».', w1: '`puts` affiche et retourne à la ligne.',
    q2: 'Que fait `.to_i` ?', c2: ['Convertit en entier', 'Convertit en texte', 'Efface la valeur'], a2: 0, h2: 'i comme « integer ».', w2: 'to_i transforme un texte en nombre entier.',
    q3: 'Comment termine-t-on un `if` en Ruby ?', c3: ['}', 'end', 'fin'], a3: 1, h3: 'Un mot anglais.', w3: 'Le bloc se ferme avec `end`.',
    q4: 'Combien de valeurs dans `1..4` ?', c4: ['3', '4', '5'], a4: 1, h4: 'Les deux bornes sont incluses.', w4: '1, 2, 3, 4 : 4 valeurs.'
  } });
