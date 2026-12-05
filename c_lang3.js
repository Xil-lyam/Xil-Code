/* Parcours PHP, Go, Rust, Perl (générateur langTrack défini dans c_lang1.js) */
const _D = s => /^"/.test(s) ? s : s.replace(/\b(age|n|a|b|i|total)\b/g, '$$$1');   // variables à $ (PHP, Perl)

/* ---------- PHP ---------- */
langTrack({ id: 'php', ed: 'php', n: 'PHP', ic: '🐘', col: '#777bb4', off: 'srv', d: 'Le langage de nombreux sites web : variables en $, echo, boucles.', cm: '//', ind: 0,
  w: b => '<?php\n' + b + '\n',
  rd: v => '$' + v + ' = intval(trim(fgets(STDIN)));',
  pr: e => 'echo ' + _D(e) + ' . "\\n";',
  decl: (v, x) => '$' + v + ' = ' + x + ';',
  ife: (c, a, b) => 'if (' + _D(c) + ') {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for ($i = ' + a + '; $i <= ' + _D(z) + '; $i++) {\n    echo $i . "\\n";\n}',
  sum: n => '$total = 0;\nfor ($i = 1; $i <= ' + _D(n) + '; $i++) {\n    $total += $i;\n}\necho $total . "\\n";',
  t: {
    print: 'En PHP, le code est entre `<?php` et la fin du fichier. `echo "texte";` affiche du texte. `"\\n"` passe à la ligne.',
    var: 'En PHP, une variable commence toujours par `$` : `$age = 12;`. Pas de type à écrire. Le point `.` colle deux textes ensemble.',
    cond: 'En PHP : `if (condition) { … } else { … }`. On compare avec `==`, `!=`, `<`, `>`, `<=`, `>=`.',
    loop: 'En PHP : `for ($i = 1; $i <= 3; $i++) { … }` : départ ; tant que ; pas.',
    q1: 'Par quel signe commence une variable PHP ?', c1: ['@', '$', '#'], a1: 1, h1: 'Un signe de monnaie.', w1: 'Toutes les variables PHP commencent par $.',
    q2: 'Quel opérateur colle deux textes en PHP ?', c2: ['+', '.', '&'], a2: 1, h2: 'Un tout petit signe.', w2: 'Le point `.` concatène.',
    q3: 'Que vaut `10 % 4` ?', c3: ['2', '4', '0'], a3: 0, h3: 'Reste de 10 ÷ 4.', w3: '10 = 2×4 + 2 : le reste est 2.',
    q4: 'Combien de tours : `for ($i = 1; $i <= 5; $i++)` ?', c4: ['4', '5', '6'], a4: 1, h4: '$i vaut 1, 2, 3, 4, 5.', w4: '5 tours.'
  } });

/* ---------- Go ---------- */
langTrack({ id: 'go', ed: 'go', n: 'Go', ic: '🐹', col: '#00add8', off: 'srv', d: 'Le langage simple et rapide de Google.', cm: '//', ind: 4,
  w: b => 'package main\n\nimport "fmt"\n\nfunc main() {\n' + b + '\n}\n',
  rd: v => 'var ' + v + ' int\nfmt.Scan(&' + v + ')',
  pr: e => 'fmt.Println(' + e + ')',
  decl: (v, x) => v + ' := ' + x,
  ife: (c, a, b) => 'if ' + c + ' {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for i := ' + a + '; i <= ' + z + '; i++ {\n    fmt.Println(i)\n}',
  sum: n => 'total := 0\nfor i := 1; i <= ' + n + '; i++ {\n    total += i\n}\nfmt.Println(total)',
  t: {
    print: 'En Go, tout est dans `func main()`. On importe `fmt`, puis `fmt.Println("texte")` affiche et passe à la ligne.',
    var: 'En Go, `age := 12` crée une variable (le type est deviné). `var n int` la déclare avec un type. `fmt.Scan(&n)` lit un entier.',
    cond: 'En Go : `if condition { … } else { … }`. Pas de parenthèses autour de la condition. On compare avec `==`, `!=`, `<`, `>`.',
    loop: 'En Go, il n’y a qu’un mot pour les boucles : `for i := 1; i <= 3; i++ { … }`.',
    q1: 'Quel paquet faut-il importer pour afficher en Go ?', c1: ['io', 'fmt', 'print'], a1: 1, h1: 'format.', w1: 'Le paquet fmt contient Println.',
    q2: 'Que fait `age := 12` ?', c2: ['Crée la variable age', 'Compare age à 12', 'Efface age'], a2: 0, h2: 'Le signe := a un rôle particulier.', w2: ':= crée une variable et lui donne une valeur.',
    q3: 'Faut-il des parenthèses autour de la condition d’un `if` en Go ?', c3: ['Oui, toujours', 'Non', 'Seulement pour else'], a3: 1, h3: 'Go aime la simplicité.', w3: 'En Go, on écrit `if x > 3 {`, sans parenthèses.',
    q4: 'Quel mot sert aux boucles en Go ?', c4: ['for', 'while', 'loop'], a4: 0, h4: 'Un seul mot pour tout.', w4: 'Go n’a que `for` pour toutes les boucles.'
  } });

/* ---------- Rust ---------- */
langTrack({ id: 'rs', ed: 'rs', n: 'Rust', ic: '🦀', col: '#b7410e', off: 'srv', d: 'Un langage rapide et très sûr, aimé des passionnés.', cm: '//', ind: 4,
  w: b => 'use std::io::{self, Read};\n\nfn main() {\n    let mut s = String::new();\n    io::stdin().read_to_string(&mut s).unwrap();\n    let mut it = s.split_whitespace();\n' + b + '\n}\n',
  rd: v => 'let ' + v + ': i64 = it.next().unwrap().parse().unwrap();',
  pr: e => 'println!("{}", ' + e + ');',
  decl: (v, x) => 'let ' + v + ': i64 = ' + x + ';',
  ife: (c, a, b) => 'if ' + c + ' {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for i in ' + a + '..=' + z + ' {\n    println!("{}", i);\n}',
  sum: n => 'let mut total: i64 = 0;\nfor i in 1..=' + n + ' {\n    total += i;\n}\nprintln!("{}", total);',
  t: {
    print: 'En Rust, tout est dans `fn main()`. `println!("texte");` affiche et passe à la ligne. Le `!` montre que c’est une « macro ».',
    var: 'En Rust, `let age: i64 = 12;` crée une variable. `i64` est un grand entier. Par défaut, une variable ne change pas : il faut `let mut` pour pouvoir la modifier.',
    cond: 'En Rust : `if condition { … } else { … }`. Pas de parenthèses nécessaires. On compare avec `==`, `!=`, `<`, `>`.',
    loop: 'En Rust : `for i in 1..=3 { … }`. `1..=3` veut dire « de 1 à 3 inclus ».',
    q1: 'Que veut dire le `!` dans `println!` ?', c1: ['C’est une macro', 'C’est une erreur', 'C’est « pas égal »'], a1: 0, h1: 'Un petit détail propre à Rust.', w1: 'Le ! signale une macro, pas une fonction normale.',
    q2: 'Comment rendre une variable modifiable ?', c2: ['let mut', 'let var', 'let change'], a2: 0, h2: 'mutable.', w2: '`mut` autorise à modifier la variable.',
    q3: 'Que vaut `9 % 4` ?', c3: ['1', '2', '0'], a3: 0, h3: 'Reste de 9 ÷ 4.', w3: '9 = 2×4 + 1 : le reste vaut 1.',
    q4: 'Combien de valeurs dans `1..=4` ?', c4: ['3', '4', '5'], a4: 1, h4: 'Le `=` inclut la fin.', w4: '1, 2, 3, 4 : 4 valeurs.'
  } });

/* ---------- Perl ---------- */
langTrack({ id: 'perl', ed: 'perl', n: 'Perl', ic: '🐪', col: '#39457e', off: 'srv', d: 'Le couteau suisse des textes : variables en $, boucles courtes.', cm: '#', ind: 0,
  w: b => 'use strict;\nuse warnings;\n\n' + b + '\n',
  rd: v => 'my $' + v + ' = <STDIN>;\nchomp($' + v + ');',
  pr: e => 'print((' + _D(e) + ') . "\\n");',
  decl: (v, x) => 'my $' + v + ' = ' + x + ';',
  ife: (c, a, b) => 'if (' + _D(c) + ') {\n    ' + a + '\n} else {\n    ' + b + '\n}',
  forprint: (a, z) => 'for my $i (' + a + '..' + _D(z) + ') {\n    print "$i\\n";\n}',
  sum: n => 'my $total = 0;\nfor my $i (1..' + _D(n) + ') {\n    $total += $i;\n}\nprint "$total\\n";',
  t: {
    print: 'En Perl, `print "texte\\n";` affiche du texte. `\\n` passe à la ligne. Chaque instruction finit par `;`.',
    var: 'En Perl, une variable simple commence par `$` et se crée avec `my` : `my $age = 12;`. `<STDIN>` lit une ligne, `chomp` enlève le retour à la ligne.',
    cond: 'En Perl : `if (condition) { … } else { … }`. On compare des nombres avec `==`, `!=`, `<`, `>`, `<=`, `>=`.',
    loop: 'En Perl : `for my $i (1..3) { … }`. `1..3` veut dire « de 1 à 3 inclus ».',
    q1: 'Comment crée-t-on une variable en Perl ?', c1: ['my $x = 1;', 'var x = 1;', 'x := 1'], a1: 0, h1: 'Un mot qui veut dire « mon », et un $.', w1: '`my` crée la variable, `$` la marque comme simple valeur.',
    q2: 'À quoi sert `chomp` ?', c2: ['Enlève le retour à la ligne', 'Met en majuscules', 'Compte les lettres'], a2: 0, h2: 'Après avoir lu une ligne.', w2: 'chomp supprime le « \\n » à la fin de la ligne lue.',
    q3: 'Que vaut `11 % 3` ?', c3: ['3', '2', '0'], a3: 1, h3: 'Reste de 11 ÷ 3.', w3: '11 = 3×3 + 2 : le reste vaut 2.',
    q4: 'Combien de valeurs dans `1..5` ?', c4: ['4', '5', '6'], a4: 1, h4: 'Les deux bornes comptent.', w4: '1, 2, 3, 4, 5 : 5 valeurs.'
  } });
