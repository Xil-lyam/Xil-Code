/* ==========================================================================
   Xil'code — Parcours d'apprentissage
   3 parcours (pseudo-code, Python, JavaScript) qui suivent les mêmes 10 leçons.
   Chaque leçon : explication + exemple dans le langage du parcours + exercices.
   Chaque exercice a des TESTS : le programme de l'élève est exécuté avec une entrée
   et sa sortie est comparée à la sortie attendue (correction automatique).
   ========================================================================== */

const TRACKS = [
  { id: 'algo', ed: 'algo', n: 'Algorithmique', ic: '🧠', col: '#a9c98f', off: 'ok',
    d: 'Apprends à raisonner en français, sans te soucier de la syntaxe. La base de tout le reste.' },
  { id: 'py', ed: 'py', n: 'Python', ic: '🐍', col: '#3776ab', off: 'py',
    d: 'Le langage le plus simple pour débuter : intelligence artificielle, sciences, sites web.' },
  { id: 'js', ed: 'jsc', n: 'JavaScript', ic: '⚡', col: '#e6c27a', off: 'ok',
    d: 'Le langage du web : après ce parcours, tu comprendras le code de n’importe quel site.' }
];
const TRK = {}; TRACKS.forEach(t => TRK[t.id] = t);

const LESSONS = [

/* ───────────── 1 ───────────── */
{ id: 'print', n: 'Afficher un message', ic: '💬',
  intro: 'Un programme est une suite d’instructions que l’ordinateur exécute dans l’ordre, de haut en bas. La plus simple de toutes : afficher du texte à l’écran.',
  t: {
    algo: { txt: 'En pseudo-code, Écrire("...") affiche du texte. Le texte est entre guillemets. Un programme s’écrit entre Début et Fin, une instruction par ligne.',
      demo: String.raw`Algorithme Salut
Début
  Écrire("Bonjour !")
  Écrire("Je débute en algorithmique")
Fin
` },
    py: { txt: 'En Python, print("...") affiche du texte. Le texte est entre guillemets. Les lignes s’exécutent de haut en bas.',
      demo: String.raw`print("Bonjour !")
print("Je débute en Python")
` },
    js: { txt: 'En JavaScript, console.log("...") affiche du texte dans le résultat. Le texte est entre guillemets, et chaque instruction se termine par un point-virgule.',
      demo: String.raw`console.log("Bonjour !");
console.log("Je débute en JavaScript");
` } },
  ex: [
    { id: 'print1', n: 'Dire bonjour', q: 'Écris un programme qui affiche exactement : Bonjour le monde',
      hint: 'Mets le texte entre guillemets. Attention aux majuscules et à l’orthographe : la correction compare lettre par lettre.',
      tests: [{ i: '', o: 'Bonjour le monde' }],
      s: {
        algo: [String.raw`Algorithme Bonjour
Début
  // À toi : affiche Bonjour le monde
Fin
`, String.raw`Algorithme Bonjour
Début
  Écrire("Bonjour le monde")
Fin
`],
        py: [String.raw`# À toi : affiche Bonjour le monde
`, String.raw`print("Bonjour le monde")
`],
        js: [String.raw`// À toi : affiche Bonjour le monde
`, String.raw`console.log("Bonjour le monde");
`] } },
    { id: 'print2', n: 'Trois lignes', q: 'Affiche trois lignes : A, puis B, puis C (chacune sur sa propre ligne).',
      hint: 'Une instruction d’affichage = une ligne. Il t’en faut trois.',
      tests: [{ i: '', o: 'A\nB\nC' }],
      s: {
        algo: [String.raw`Algorithme TroisLignes
Début
  // À toi : affiche A, B puis C
Fin
`, String.raw`Algorithme TroisLignes
Début
  Écrire("A")
  Écrire("B")
  Écrire("C")
Fin
`],
        py: [String.raw`# À toi : affiche A, B puis C
`, String.raw`print("A")
print("B")
print("C")
`],
        js: [String.raw`// À toi : affiche A, B puis C
`, String.raw`console.log("A");
console.log("B");
console.log("C");
`] } }
  ] },

/* ───────────── 2 ───────────── */
{ id: 'var', n: 'Variables et calculs', ic: '📦',
  intro: 'Une variable est une boîte portant un nom, dans laquelle on range une valeur. On peut ensuite la lire, l’utiliser dans des calculs et la modifier.',
  t: {
    algo: { txt: 'On déclare les variables dans la section Variables, avec leur type (Entier, Réel, Chaîne, Booléen). Le signe ← range une valeur dans une variable. Opérateurs : + - * /, DIV (division entière) et MOD (reste de la division).',
      demo: String.raw`Algorithme Calculs
Variables
  a, b, s : Entier
Début
  a ← 12
  b ← 5
  s ← a + b
  Écrire("Somme : ", s)
  Écrire("Reste de 12 divisé par 5 : ", a MOD b)
Fin
` },
    py: { txt: 'En Python, pas besoin de déclarer : a = 12 crée la variable. Opérateurs : + - * / ; // (division entière) ; % (reste) ; ** (puissance). On peut mettre plusieurs valeurs dans print, séparées par des virgules.',
      demo: String.raw`a = 12
b = 5
s = a + b
print("Somme :", s)
print("Reste de 12 divisé par 5 :", a % b)
` },
    js: { txt: 'let a = 12; crée une variable modifiable (const pour une valeur qui ne change pas). Opérateurs : + - * / ; % (reste) ; ** (puissance). Pour une division entière : Math.floor(a / b).',
      demo: String.raw`let a = 12;
let b = 5;
let s = a + b;
console.log("Somme :", s);
console.log("Reste de 12 divisé par 5 :", a % b);
` } },
  ex: [
    { id: 'var1', n: 'Un calcul', q: 'Calcule (12 + 8) × 3 et affiche le résultat.',
      hint: 'N’oublie pas les parenthèses : sans elles, la multiplication passe avant l’addition.',
      tests: [{ i: '', o: '60' }],
      s: {
        algo: [String.raw`Algorithme Calcul
Variables
  r : Entier
Début
  // À toi : calcule (12 + 8) * 3 dans r, puis affiche r
Fin
`, String.raw`Algorithme Calcul
Variables
  r : Entier
Début
  r ← (12 + 8) * 3
  Écrire(r)
Fin
`],
        py: [String.raw`# À toi : calcule (12 + 8) * 3 et affiche le résultat
`, String.raw`r = (12 + 8) * 3
print(r)
`],
        js: [String.raw`// À toi : calcule (12 + 8) * 3 et affiche le résultat
`, String.raw`const r = (12 + 8) * 3;
console.log(r);
`] } },
    { id: 'var2', n: 'Échanger deux valeurs', q: 'Les variables a et b contiennent 3 et 8. Échange leurs valeurs (il te faut une variable temporaire), puis affiche a, un espace, b. Résultat attendu : 8 3',
      hint: 'Si tu écris a = b tout de suite, l’ancienne valeur de a est perdue. Garde-la d’abord dans une variable temporaire.',
      tests: [{ i: '', o: '8 3' }],
      s: {
        algo: [String.raw`Algorithme Echange
Variables
  a, b, tmp : Entier
Début
  a ← 3
  b ← 8
  // À toi : échange a et b, puis affiche a, un espace, b
Fin
`, String.raw`Algorithme Echange
Variables
  a, b, tmp : Entier
Début
  a ← 3
  b ← 8
  tmp ← a
  a ← b
  b ← tmp
  Écrire(a, " ", b)
Fin
`],
        py: [String.raw`a = 3
b = 8
# À toi : échange a et b, puis affiche a, un espace, b
`, String.raw`a = 3
b = 8
tmp = a
a = b
b = tmp
print(a, b)
`],
        js: [String.raw`let a = 3;
let b = 8;
// À toi : échange a et b, puis affiche a, un espace, b
`, String.raw`let a = 3;
let b = 8;
const tmp = a;
a = b;
b = tmp;
console.log(a, b);
`] } }
  ] },

/* ───────────── 3 ───────────── */
{ id: 'input', n: 'Lire une valeur', ic: '⌨️',
  intro: 'Pour qu’un programme réagisse à ce que tape l’utilisateur, il doit lire une valeur. Ici, tout ce que tu écris dans « Entrée du programme » (une valeur par ligne) est lu par ton programme. Pour les exercices, la correction remplit cette zone toute seule.',
  t: {
    algo: { txt: 'Lire(n) attend une valeur et la range dans la variable n. Le type de n (Entier, Réel, Chaîne) décide de ce qui est accepté. Astuce : si la zone d’entrée est vide, l’appli te pose la question dans une fenêtre.',
      demo: String.raw`Algorithme Presentation
Variables
  prenom : Chaîne
  age : Entier
Début
  Lire(prenom)
  Lire(age)
  Écrire("Salut ", prenom, ", tu auras ", age + 1, " ans l'an prochain")
Fin
` },
    py: { txt: 'input() lit une ligne : c’est toujours du texte. Pour un nombre, on le convertit : int(input()) pour un entier. N’écris pas de message dans input() pour les exercices : la correction attend seulement le résultat.',
      demo: String.raw`prenom = input()
age = int(input())
print("Salut", prenom + ", tu auras", age + 1, "ans l'an prochain")
` },
    js: { txt: 'prompt() lit une ligne : c’est toujours du texte. Pour un nombre, on le convertit : Number(prompt()). N’écris pas de message dans prompt() pour les exercices.',
      demo: String.raw`const prenom = prompt();
const age = Number(prompt());
console.log("Salut " + prenom + ", tu auras " + (age + 1) + " ans l'an prochain");
` } },
  ex: [
    { id: 'in1', n: 'Le double', q: 'Lis un nombre entier n et affiche son double.',
      hint: 'Lis n, puis affiche n * 2. Avec Python et JavaScript, pense à convertir le texte lu en nombre.',
      tests: [{ i: '4', o: '8' }, { i: '0', o: '0' }, { i: '-5', o: '-10' }, { i: '21', o: '42' }],
      s: {
        algo: [String.raw`Algorithme Double
Variables
  n : Entier
Début
  Lire(n)
  // À toi : affiche le double de n
Fin
`, String.raw`Algorithme Double
Variables
  n : Entier
Début
  Lire(n)
  Écrire(n * 2)
Fin
`],
        py: [String.raw`n = int(input())
# À toi : affiche le double de n
`, String.raw`n = int(input())
print(n * 2)
`],
        js: [String.raw`const n = Number(prompt());
// À toi : affiche le double de n
`, String.raw`const n = Number(prompt());
console.log(n * 2);
`] } },
    { id: 'in2', n: 'Additionner deux nombres', q: 'Lis deux nombres entiers a puis b (un par ligne) et affiche leur somme.',
      hint: 'Il faut deux lectures, une pour chaque nombre, dans l’ordre.',
      tests: [{ i: '3\n4', o: '7' }, { i: '10\n-2', o: '8' }, { i: '0\n0', o: '0' }, { i: '100\n250', o: '350' }],
      s: {
        algo: [String.raw`Algorithme Somme
Variables
  a, b : Entier
Début
  Lire(a)
  Lire(b)
  // À toi : affiche a + b
Fin
`, String.raw`Algorithme Somme
Variables
  a, b : Entier
Début
  Lire(a)
  Lire(b)
  Écrire(a + b)
Fin
`],
        py: [String.raw`a = int(input())
b = int(input())
# À toi : affiche a + b
`, String.raw`a = int(input())
b = int(input())
print(a + b)
`],
        js: [String.raw`const a = Number(prompt());
const b = Number(prompt());
// À toi : affiche a + b
`, String.raw`const a = Number(prompt());
const b = Number(prompt());
console.log(a + b);
`] } }
  ] },

/* ───────────── 4 ───────────── */
{ id: 'cond', n: 'Conditions', ic: '🔀',
  intro: 'Une condition permet au programme de choisir : « si c’est vrai, fais ceci ; sinon, fais cela ». C’est ce qui rend un programme intelligent.',
  t: {
    algo: { txt: 'Si condition Alors ... Sinon ... FinSi. Comparaisons : = (égal), <> (différent), <, >, <=, >=. On combine avec ET, OU, NON. Rappel : n MOD 2 donne le reste de la division par 2.',
      demo: String.raw`Algorithme Majorite
Variables
  age : Entier
Début
  Lire(age)
  Si age >= 18 Alors
    Écrire("Majeur")
  Sinon
    Écrire("Mineur")
  FinSi
Fin
` },
    py: { txt: 'if condition: ... else: ... Attention : l’indentation (4 espaces) indique ce qui est dans le bloc, et les deux-points sont obligatoires. Comparaisons : == (égal), !=, <, >, <=, >= ; on combine avec and, or, not.',
      demo: String.raw`age = int(input())
if age >= 18:
    print("Majeur")
else:
    print("Mineur")
` },
    js: { txt: 'if (condition) { ... } else { ... }. Comparaisons : === (égal), !==, <, >, <=, >= ; on combine avec && (et), || (ou), ! (non).',
      demo: String.raw`const age = Number(prompt());
if (age >= 18) {
  console.log("Majeur");
} else {
  console.log("Mineur");
}
` } },
  ex: [
    { id: 'cond1', n: 'Pair ou impair', q: 'Lis un entier n. Affiche pair si n est pair, sinon impair (en minuscules).',
      hint: 'Un nombre est pair quand le reste de sa division par 2 vaut 0.',
      tests: [{ i: '4', o: 'pair' }, { i: '7', o: 'impair' }, { i: '0', o: 'pair' }, { i: '-3', o: 'impair' }],
      s: {
        algo: [String.raw`Algorithme PairImpair
Variables
  n : Entier
Début
  Lire(n)
  // À toi : affiche pair ou impair
Fin
`, String.raw`Algorithme PairImpair
Variables
  n : Entier
Début
  Lire(n)
  Si n MOD 2 = 0 Alors
    Écrire("pair")
  Sinon
    Écrire("impair")
  FinSi
Fin
`],
        py: [String.raw`n = int(input())
# À toi : affiche pair ou impair
`, String.raw`n = int(input())
if n % 2 == 0:
    print("pair")
else:
    print("impair")
`],
        js: [String.raw`const n = Number(prompt());
// À toi : affiche pair ou impair
`, String.raw`const n = Number(prompt());
if (n % 2 === 0) {
  console.log("pair");
} else {
  console.log("impair");
}
`] } },
    { id: 'cond2', n: 'Le plus grand de deux', q: 'Lis deux entiers a puis b et affiche le plus grand des deux (si égaux, affiche cette valeur).',
      hint: 'Compare a et b avec > : si a est plus grand affiche a, sinon affiche b.',
      tests: [{ i: '3\n9', o: '9' }, { i: '9\n3', o: '9' }, { i: '5\n5', o: '5' }, { i: '-1\n-7', o: '-1' }],
      s: {
        algo: [String.raw`Algorithme Maximum
Variables
  a, b : Entier
Début
  Lire(a)
  Lire(b)
  // À toi : affiche le plus grand
Fin
`, String.raw`Algorithme Maximum
Variables
  a, b : Entier
Début
  Lire(a)
  Lire(b)
  Si a > b Alors
    Écrire(a)
  Sinon
    Écrire(b)
  FinSi
Fin
`],
        py: [String.raw`a = int(input())
b = int(input())
# À toi : affiche le plus grand
`, String.raw`a = int(input())
b = int(input())
if a > b:
    print(a)
else:
    print(b)
`],
        js: [String.raw`const a = Number(prompt());
const b = Number(prompt());
// À toi : affiche le plus grand
`, String.raw`const a = Number(prompt());
const b = Number(prompt());
if (a > b) {
  console.log(a);
} else {
  console.log(b);
}
`] } }
  ] },

/* ───────────── 5 ───────────── */
{ id: 'for', n: 'La boucle Pour', ic: '🔁',
  intro: 'Une boucle répète des instructions. La boucle Pour s’utilise quand on sait combien de fois répéter : 10 fois, n fois…',
  t: {
    algo: { txt: 'Pour i De 1 À 5 Faire ... FinPour : i prend successivement les valeurs 1, 2, 3, 4, 5. On peut ajouter Pas 2 pour avancer de 2 en 2 (ou Pas -1 pour compter à l’envers).',
      demo: String.raw`Algorithme Boucle
Variables
  i : Entier
Début
  Pour i De 1 À 5 Faire
    Écrire("Tour numéro ", i)
  FinPour
Fin
` },
    py: { txt: 'for i in range(1, 6): → i vaut 1, 2, 3, 4, 5. Attention : la fin de range est exclue ! range(5) donne 0, 1, 2, 3, 4.',
      demo: String.raw`for i in range(1, 6):
    print("Tour numéro", i)
` },
    js: { txt: 'for (let i = 1; i <= 5; i++) { ... } : on donne le départ, la condition pour continuer, et le pas (i++ veut dire « ajoute 1 »).',
      demo: String.raw`for (let i = 1; i <= 5; i++) {
  console.log("Tour numéro", i);
}
` } },
  ex: [
    { id: 'for1', n: 'Compter jusqu’à n', q: 'Lis un entier n ≥ 1 et affiche les nombres de 1 à n, un par ligne.',
      hint: 'Boucle de 1 à n, et dans la boucle affiche le compteur.',
      tests: [{ i: '3', o: '1\n2\n3' }, { i: '1', o: '1' }, { i: '5', o: '1\n2\n3\n4\n5' }],
      s: {
        algo: [String.raw`Algorithme Compter
Variables
  n, i : Entier
Début
  Lire(n)
  // À toi : affiche les nombres de 1 à n
Fin
`, String.raw`Algorithme Compter
Variables
  n, i : Entier
Début
  Lire(n)
  Pour i De 1 À n Faire
    Écrire(i)
  FinPour
Fin
`],
        py: [String.raw`n = int(input())
# À toi : affiche les nombres de 1 à n
`, String.raw`n = int(input())
for i in range(1, n + 1):
    print(i)
`],
        js: [String.raw`const n = Number(prompt());
// À toi : affiche les nombres de 1 à n
`, String.raw`const n = Number(prompt());
for (let i = 1; i <= n; i++) {
  console.log(i);
}
`] } },
    { id: 'for2', n: 'Somme de 1 à n', q: 'Lis un entier n ≥ 1 et affiche la somme 1 + 2 + 3 + … + n.',
      hint: 'Crée une variable somme qui vaut 0 au départ, puis ajoute chaque nombre dans la boucle (c’est un « accumulateur »).',
      tests: [{ i: '4', o: '10' }, { i: '1', o: '1' }, { i: '100', o: '5050' }, { i: '10', o: '55' }],
      s: {
        algo: [String.raw`Algorithme SommeN
Variables
  n, i, somme : Entier
Début
  Lire(n)
  somme ← 0
  // À toi : ajoute chaque nombre de 1 à n à somme, puis affiche somme
Fin
`, String.raw`Algorithme SommeN
Variables
  n, i, somme : Entier
Début
  Lire(n)
  somme ← 0
  Pour i De 1 À n Faire
    somme ← somme + i
  FinPour
  Écrire(somme)
Fin
`],
        py: [String.raw`n = int(input())
somme = 0
# À toi : ajoute chaque nombre de 1 à n à somme, puis affiche somme
`, String.raw`n = int(input())
somme = 0
for i in range(1, n + 1):
    somme = somme + i
print(somme)
`],
        js: [String.raw`const n = Number(prompt());
let somme = 0;
// À toi : ajoute chaque nombre de 1 à n à somme, puis affiche somme
`, String.raw`const n = Number(prompt());
let somme = 0;
for (let i = 1; i <= n; i++) {
  somme = somme + i;
}
console.log(somme);
`] } }
  ] },

/* ───────────── 6 ───────────── */
{ id: 'while', n: 'La boucle TantQue', ic: '⏳',
  intro: 'TantQue répète des instructions aussi longtemps qu’une condition reste vraie. On l’utilise quand on ne sait pas à l’avance combien de tours il faudra.',
  t: {
    algo: { txt: 'TantQue condition Faire ... FinTantQue. Attention : il faut qu’une variable change dans la boucle, sinon la condition reste toujours vraie et le programme ne s’arrête jamais (l’appli finira par l’arrêter pour toi).',
      demo: String.raw`Algorithme Divisions
Variables
  n : Entier
Début
  n ← 100
  TantQue n > 0 Faire
    Écrire(n)
    n ← n DIV 2
  FinTantQue
Fin
` },
    py: { txt: 'while condition: ... Comme pour if, l’indentation montre ce qui est répété. Pense à changer une variable dans la boucle pour qu’elle puisse s’arrêter.',
      demo: String.raw`n = 100
while n > 0:
    print(n)
    n = n // 2
` },
    js: { txt: 'while (condition) { ... }. Pense à changer une variable dans la boucle pour qu’elle puisse s’arrêter. Division entière : Math.floor(n / 2).',
      demo: String.raw`let n = 100;
while (n > 0) {
  console.log(n);
  n = Math.floor(n / 2);
}
` } },
  ex: [
    { id: 'while1', n: 'Compte à rebours', q: 'Lis un entier n ≥ 1. Affiche n, n-1, … jusqu’à 1 (un par ligne), puis la ligne : Partez !',
      hint: 'Tant que n est plus grand que 0 : affiche n puis retire 1. Après la boucle, affiche Partez !',
      tests: [{ i: '3', o: '3\n2\n1\nPartez !' }, { i: '1', o: '1\nPartez !' }, { i: '5', o: '5\n4\n3\n2\n1\nPartez !' }],
      s: {
        algo: [String.raw`Algorithme Rebours
Variables
  n : Entier
Début
  Lire(n)
  // À toi : compte à rebours, puis Partez !
Fin
`, String.raw`Algorithme Rebours
Variables
  n : Entier
Début
  Lire(n)
  TantQue n > 0 Faire
    Écrire(n)
    n ← n - 1
  FinTantQue
  Écrire("Partez !")
Fin
`],
        py: [String.raw`n = int(input())
# À toi : compte à rebours, puis Partez !
`, String.raw`n = int(input())
while n > 0:
    print(n)
    n = n - 1
print("Partez !")
`],
        js: [String.raw`let n = Number(prompt());
// À toi : compte à rebours, puis Partez !
`, String.raw`let n = Number(prompt());
while (n > 0) {
  console.log(n);
  n = n - 1;
}
console.log("Partez !");
`] } },
    { id: 'while2', n: 'Nombre de chiffres', q: 'Lis un entier n ≥ 1 et affiche combien il a de chiffres (7 → 1, 100 → 3, 12345 → 5).',
      hint: 'Divise n par 10 (division entière) en comptant combien de fois tu peux le faire avant d’arriver à 0.',
      tests: [{ i: '7', o: '1' }, { i: '100', o: '3' }, { i: '12345', o: '5' }, { i: '9', o: '1' }],
      s: {
        algo: [String.raw`Algorithme NbChiffres
Variables
  n, nb : Entier
Début
  Lire(n)
  nb ← 0
  // À toi : compte les chiffres de n, puis affiche nb
Fin
`, String.raw`Algorithme NbChiffres
Variables
  n, nb : Entier
Début
  Lire(n)
  nb ← 0
  TantQue n > 0 Faire
    n ← n DIV 10
    nb ← nb + 1
  FinTantQue
  Écrire(nb)
Fin
`],
        py: [String.raw`n = int(input())
nb = 0
# À toi : compte les chiffres de n, puis affiche nb
`, String.raw`n = int(input())
nb = 0
while n > 0:
    n = n // 10
    nb = nb + 1
print(nb)
`],
        js: [String.raw`let n = Number(prompt());
let nb = 0;
// À toi : compte les chiffres de n, puis affiche nb
`, String.raw`let n = Number(prompt());
let nb = 0;
while (n > 0) {
  n = Math.floor(n / 10);
  nb = nb + 1;
}
console.log(nb);
`] } }
  ] },

/* ───────────── 7 ───────────── */
{ id: 'arr', n: 'Tableaux', ic: '🧺',
  intro: 'Un tableau range plusieurs valeurs dans une seule variable. Chaque valeur est dans une « case » numérotée, et on parcourt un tableau avec une boucle.',
  t: {
    algo: { txt: 'On déclare : t : Tableau[1..5] de Entier (cases numérotées de 1 à 5). t[1] est la première case. Longueur(t) donne le nombre de cases. On remplit et on parcourt avec Pour.',
      demo: String.raw`Algorithme Tableau
Variables
  t : Tableau[1..4] de Entier
  i, somme : Entier
Début
  t ← [4, 8, 15, 16]
  somme ← 0
  Pour i De 1 À Longueur(t) Faire
    somme ← somme + t[i]
  FinPour
  Écrire("Somme : ", somme)
Fin
` },
    py: { txt: 'Un tableau s’appelle une liste : t = [4, 8, 15]. Attention : on compte les cases à partir de 0, donc t[0] est la première. len(t) donne la taille, t.append(x) ajoute une valeur à la fin.',
      demo: String.raw`t = [4, 8, 15, 16]
somme = 0
for i in range(len(t)):
    somme = somme + t[i]
print("Somme :", somme)
` },
    js: { txt: 'const t = [4, 8, 15]; Attention : on compte les cases à partir de 0, donc t[0] est la première. t.length donne la taille, t.push(x) ajoute une valeur à la fin.',
      demo: String.raw`const t = [4, 8, 15, 16];
let somme = 0;
for (let i = 0; i < t.length; i++) {
  somme = somme + t[i];
}
console.log("Somme :", somme);
` } },
  ex: [
    { id: 'arr1', n: 'Le maximum', q: 'Lis un entier n, puis n nombres (un par ligne). Affiche le plus grand.',
      hint: 'Garde le plus grand vu jusqu’ici (commence par la première valeur) et compare-le à chaque nouvelle valeur.',
      tests: [{ i: '5\n3\n9\n2\n7\n4', o: '9' }, { i: '3\n-5\n-2\n-9', o: '-2' }, { i: '1\n8', o: '8' }, { i: '4\n1\n2\n3\n4', o: '4' }],
      s: {
        algo: [String.raw`Algorithme MaxTableau
Variables
  t : Tableau[1..100] de Entier
  n, i, grand : Entier
Début
  Lire(n)
  Pour i De 1 À n Faire
    Lire(t[i])
  FinPour
  // À toi : cherche le plus grand parmi t[1] … t[n] et affiche-le
Fin
`, String.raw`Algorithme MaxTableau
Variables
  t : Tableau[1..100] de Entier
  n, i, grand : Entier
Début
  Lire(n)
  Pour i De 1 À n Faire
    Lire(t[i])
  FinPour
  grand ← t[1]
  Pour i De 2 À n Faire
    Si t[i] > grand Alors
      grand ← t[i]
    FinSi
  FinPour
  Écrire(grand)
Fin
`],
        py: [String.raw`n = int(input())
t = []
for i in range(n):
    t.append(int(input()))
# À toi : cherche le plus grand de la liste t et affiche-le
`, String.raw`n = int(input())
t = []
for i in range(n):
    t.append(int(input()))
grand = t[0]
for x in t:
    if x > grand:
        grand = x
print(grand)
`],
        js: [String.raw`const n = Number(prompt());
const t = [];
for (let i = 0; i < n; i++) {
  t.push(Number(prompt()));
}
// À toi : cherche le plus grand du tableau t et affiche-le
`, String.raw`const n = Number(prompt());
const t = [];
for (let i = 0; i < n; i++) {
  t.push(Number(prompt()));
}
let grand = t[0];
for (const x of t) {
  if (x > grand) grand = x;
}
console.log(grand);
`] } },
    { id: 'arr2', n: 'À l’envers', q: 'Lis un entier n, puis n nombres (un par ligne). Affiche-les dans l’ordre inverse, un par ligne.',
      hint: 'Parcours le tableau de la dernière case jusqu’à la première.',
      tests: [{ i: '3\n1\n2\n3', o: '3\n2\n1' }, { i: '1\n42', o: '42' }, { i: '4\n10\n20\n30\n40', o: '40\n30\n20\n10' }],
      s: {
        algo: [String.raw`Algorithme Envers
Variables
  t : Tableau[1..100] de Entier
  n, i : Entier
Début
  Lire(n)
  Pour i De 1 À n Faire
    Lire(t[i])
  FinPour
  // À toi : affiche t[n], t[n-1], … t[1]
Fin
`, String.raw`Algorithme Envers
Variables
  t : Tableau[1..100] de Entier
  n, i : Entier
Début
  Lire(n)
  Pour i De 1 À n Faire
    Lire(t[i])
  FinPour
  Pour i De n À 1 Pas -1 Faire
    Écrire(t[i])
  FinPour
Fin
`],
        py: [String.raw`n = int(input())
t = []
for i in range(n):
    t.append(int(input()))
# À toi : affiche les valeurs de t dans l'ordre inverse
`, String.raw`n = int(input())
t = []
for i in range(n):
    t.append(int(input()))
for i in range(n - 1, -1, -1):
    print(t[i])
`],
        js: [String.raw`const n = Number(prompt());
const t = [];
for (let i = 0; i < n; i++) {
  t.push(Number(prompt()));
}
// À toi : affiche les valeurs de t dans l'ordre inverse
`, String.raw`const n = Number(prompt());
const t = [];
for (let i = 0; i < n; i++) {
  t.push(Number(prompt()));
}
for (let i = n - 1; i >= 0; i--) {
  console.log(t[i]);
}
`] } }
  ] },

/* ───────────── 8 ───────────── */
{ id: 'fn', n: 'Fonctions', ic: '🧩',
  intro: 'Une fonction est un morceau de code qui porte un nom : on l’écrit une seule fois, puis on l’utilise autant de fois qu’on veut. Elle reçoit des valeurs (paramètres) et renvoie un résultat.',
  t: {
    algo: { txt: 'Fonction nom(x : Entier) : Entier ... Retourner valeur ... FinFonction. On l’écrit avant le Début principal, puis on l’appelle : nom(5). Retourner arrête la fonction et renvoie la valeur.',
      demo: String.raw`Algorithme Fonctions
Fonction triple(x : Entier) : Entier
Début
  Retourner x * 3
FinFonction

Début
  Écrire(triple(4))
  Écrire(triple(10))
Fin
` },
    py: { txt: 'def nom(x): ... return valeur. On définit la fonction avant de l’utiliser, puis on l’appelle : nom(5). return arrête la fonction et renvoie la valeur.',
      demo: String.raw`def triple(x):
    return x * 3

print(triple(4))
print(triple(10))
` },
    js: { txt: 'function nom(x) { return valeur; }. Puis on l’appelle : nom(5). return arrête la fonction et renvoie la valeur.',
      demo: String.raw`function triple(x) {
  return x * 3;
}

console.log(triple(4));
console.log(triple(10));
` } },
  ex: [
    { id: 'fn1', n: 'Le carré', q: 'Écris une fonction carre(x) qui renvoie x × x. Lis un entier n et affiche carre(n).',
      hint: 'La fonction renvoie le résultat avec Retourner / return. C’est le programme principal qui l’affiche.',
      tests: [{ i: '5', o: '25' }, { i: '-3', o: '9' }, { i: '0', o: '0' }, { i: '12', o: '144' }],
      s: {
        algo: [String.raw`Algorithme Carre
Variables
  n : Entier

// À toi : écris la fonction carre(x : Entier) : Entier ici

Début
  Lire(n)
  Écrire(carre(n))
Fin
`, String.raw`Algorithme Carre
Variables
  n : Entier

Fonction carre(x : Entier) : Entier
Début
  Retourner x * x
FinFonction

Début
  Lire(n)
  Écrire(carre(n))
Fin
`],
        py: [String.raw`# À toi : écris la fonction carre(x) ici

n = int(input())
print(carre(n))
`, String.raw`def carre(x):
    return x * x

n = int(input())
print(carre(n))
`],
        js: [String.raw`// À toi : écris la fonction carre(x) ici

const n = Number(prompt());
console.log(carre(n));
`, String.raw`function carre(x) {
  return x * x;
}

const n = Number(prompt());
console.log(carre(n));
`] } },
    { id: 'fn2', n: 'Nombre premier ?', q: 'Écris une fonction estPremier(n). Lis un entier n et affiche premier ou pas premier. (1 et 0 ne sont pas premiers.)',
      hint: 'n est premier s’il est ≥ 2 et si aucun nombre d entre 2 et n-1 ne le divise (n MOD d = 0). Dès que tu trouves un diviseur, tu peux retourner Faux.',
      tests: [{ i: '2', o: 'premier' }, { i: '1', o: 'pas premier' }, { i: '15', o: 'pas premier' }, { i: '17', o: 'premier' }, { i: '0', o: 'pas premier' }, { i: '97', o: 'premier' }],
      s: {
        algo: [String.raw`Algorithme Premier
Variables
  n : Entier

// À toi : écris la fonction estPremier(n : Entier) : Booléen ici

Début
  Lire(n)
  Si estPremier(n) Alors
    Écrire("premier")
  Sinon
    Écrire("pas premier")
  FinSi
Fin
`, String.raw`Algorithme Premier
Variables
  n : Entier

Fonction estPremier(n : Entier) : Booléen
Variables
  d : Entier
Début
  Si n < 2 Alors
    Retourner Faux
  FinSi
  Pour d De 2 À n - 1 Faire
    Si n MOD d = 0 Alors
      Retourner Faux
    FinSi
  FinPour
  Retourner Vrai
FinFonction

Début
  Lire(n)
  Si estPremier(n) Alors
    Écrire("premier")
  Sinon
    Écrire("pas premier")
  FinSi
Fin
`],
        py: [String.raw`# À toi : écris la fonction est_premier(n) ici

n = int(input())
if est_premier(n):
    print("premier")
else:
    print("pas premier")
`, String.raw`def est_premier(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

n = int(input())
if est_premier(n):
    print("premier")
else:
    print("pas premier")
`],
        js: [String.raw`// À toi : écris la fonction estPremier(n) ici

const n = Number(prompt());
if (estPremier(n)) {
  console.log("premier");
} else {
  console.log("pas premier");
}
`, String.raw`function estPremier(n) {
  if (n < 2) return false;
  for (let d = 2; d < n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

const n = Number(prompt());
if (estPremier(n)) {
  console.log("premier");
} else {
  console.log("pas premier");
}
`] } }
  ] },

/* ───────────── 9 ───────────── */
{ id: 'str', n: 'Les textes', ic: '🔤',
  intro: 'Un texte (une « chaîne de caractères ») est une suite de lettres. On peut mesurer sa longueur, lire chaque lettre et coller des textes ensemble.',
  t: {
    algo: { txt: 'Longueur(mot) donne le nombre de lettres. mot[1] est la première lettre. Le signe & colle deux textes ensemble. On parcourt un texte avec Pour, comme un tableau.',
      demo: String.raw`Algorithme Lettres
Variables
  mot, r : Chaîne
  i : Entier
Début
  Lire(mot)
  r ← ""
  Pour i De 1 À Longueur(mot) Faire
    r ← r & mot[i] & "-"
  FinPour
  Écrire(r)
Fin
` },
    py: { txt: 'len(mot) donne le nombre de lettres. mot[0] est la première lettre (on compte à partir de 0). + colle deux textes. On parcourt un texte avec for lettre in mot.',
      demo: String.raw`mot = input()
r = ""
for lettre in mot:
    r = r + lettre + "-"
print(r)
` },
    js: { txt: 'mot.length donne le nombre de lettres. mot[0] est la première lettre (on compte à partir de 0). + colle deux textes. On parcourt un texte avec for (const lettre of mot).',
      demo: String.raw`const mot = prompt();
let r = "";
for (const lettre of mot) {
  r = r + lettre + "-";
}
console.log(r);
` } },
  ex: [
    { id: 'str1', n: 'Longueur d’un mot', q: 'Lis un mot et affiche son nombre de lettres.',
      hint: 'Il existe une fonction toute prête pour mesurer la longueur d’un texte.',
      tests: [{ i: 'bonjour', o: '7' }, { i: 'a', o: '1' }, { i: 'algorithmique', o: '13' }],
      s: {
        algo: [String.raw`Algorithme Longueur
Variables
  mot : Chaîne
Début
  Lire(mot)
  // À toi : affiche le nombre de lettres de mot
Fin
`, String.raw`Algorithme Longueur
Variables
  mot : Chaîne
Début
  Lire(mot)
  Écrire(Longueur(mot))
Fin
`],
        py: [String.raw`mot = input()
# À toi : affiche le nombre de lettres de mot
`, String.raw`mot = input()
print(len(mot))
`],
        js: [String.raw`const mot = prompt();
// À toi : affiche le nombre de lettres de mot
`, String.raw`const mot = prompt();
console.log(mot.length);
`] } },
    { id: 'str2', n: 'Mot à l’envers', q: 'Lis un mot et affiche-le à l’envers (radar → radar, bonjour → ruojnob).',
      hint: 'Pars d’un texte vide, puis ajoute les lettres une par une en parcourant le mot de la fin vers le début.',
      tests: [{ i: 'radar', o: 'radar' }, { i: 'bonjour', o: 'ruojnob' }, { i: 'ab', o: 'ba' }, { i: 'x', o: 'x' }],
      s: {
        algo: [String.raw`Algorithme Inverser
Variables
  mot, r : Chaîne
  i : Entier
Début
  Lire(mot)
  r ← ""
  // À toi : construis r avec les lettres de mot à l'envers, puis affiche r
Fin
`, String.raw`Algorithme Inverser
Variables
  mot, r : Chaîne
  i : Entier
Début
  Lire(mot)
  r ← ""
  Pour i De Longueur(mot) À 1 Pas -1 Faire
    r ← r & mot[i]
  FinPour
  Écrire(r)
Fin
`],
        py: [String.raw`mot = input()
r = ""
# À toi : construis r avec les lettres de mot à l'envers, puis affiche r
`, String.raw`mot = input()
r = ""
for i in range(len(mot) - 1, -1, -1):
    r = r + mot[i]
print(r)
`],
        js: [String.raw`const mot = prompt();
let r = "";
// À toi : construis r avec les lettres de mot à l'envers, puis affiche r
`, String.raw`const mot = prompt();
let r = "";
for (let i = mot.length - 1; i >= 0; i--) {
  r = r + mot[i];
}
console.log(r);
`] } }
  ] },

/* ───────────── 10 ───────────── */
{ id: 'classic', n: 'Algorithmes classiques', ic: '🏆',
  intro: 'Tu connais maintenant assez de choses pour écrire de vrais algorithmes célèbres. Après ces exercices, regarde l’onglet « Algorithmes » de la bibliothèque : tris, recherches, graphes, et bien d’autres.',
  t: {
    algo: { txt: 'L’algorithme d’Euclide calcule le PGCD de deux nombres : tant que b n’est pas nul, on remplace (a, b) par (b, reste de a divisé par b). Quand b vaut 0, a est le PGCD. Il a plus de 2 000 ans !',
      demo: String.raw`Algorithme Euclide
Variables
  a, b, r : Entier
Début
  a ← 48
  b ← 18
  TantQue b <> 0 Faire
    r ← a MOD b
    a ← b
    b ← r
  FinTantQue
  Écrire("PGCD : ", a)
Fin
` },
    py: { txt: 'L’algorithme d’Euclide calcule le PGCD de deux nombres : tant que b n’est pas nul, on remplace (a, b) par (b, a % b). Quand b vaut 0, a est le PGCD. Il a plus de 2 000 ans !',
      demo: String.raw`a = 48
b = 18
while b != 0:
    r = a % b
    a = b
    b = r
print("PGCD :", a)
` },
    js: { txt: 'L’algorithme d’Euclide calcule le PGCD de deux nombres : tant que b n’est pas nul, on remplace (a, b) par (b, a % b). Quand b vaut 0, a est le PGCD. Il a plus de 2 000 ans !',
      demo: String.raw`let a = 48;
let b = 18;
while (b !== 0) {
  const r = a % b;
  a = b;
  b = r;
}
console.log("PGCD :", a);
` } },
  ex: [
    { id: 'cl1', n: 'PGCD', q: 'Lis deux entiers a puis b (≥ 1) et affiche leur PGCD, avec l’algorithme d’Euclide.',
      hint: 'Répète : r = reste de a divisé par b ; a prend la valeur de b ; b prend la valeur de r. Arrête-toi quand b vaut 0, puis affiche a.',
      tests: [{ i: '48\n18', o: '6' }, { i: '35\n64', o: '1' }, { i: '12\n12', o: '12' }, { i: '100\n75', o: '25' }],
      s: {
        algo: [String.raw`Algorithme PGCD
Variables
  a, b, r : Entier
Début
  Lire(a)
  Lire(b)
  // À toi : algorithme d'Euclide, puis affiche le PGCD
Fin
`, String.raw`Algorithme PGCD
Variables
  a, b, r : Entier
Début
  Lire(a)
  Lire(b)
  TantQue b <> 0 Faire
    r ← a MOD b
    a ← b
    b ← r
  FinTantQue
  Écrire(a)
Fin
`],
        py: [String.raw`a = int(input())
b = int(input())
# À toi : algorithme d'Euclide, puis affiche le PGCD
`, String.raw`a = int(input())
b = int(input())
while b != 0:
    r = a % b
    a = b
    b = r
print(a)
`],
        js: [String.raw`let a = Number(prompt());
let b = Number(prompt());
// À toi : algorithme d'Euclide, puis affiche le PGCD
`, String.raw`let a = Number(prompt());
let b = Number(prompt());
while (b !== 0) {
  const r = a % b;
  a = b;
  b = r;
}
console.log(a);
`] } },
    { id: 'cl2', n: 'Factorielle', q: 'Lis un entier n (0 ≤ n ≤ 10) et affiche n! = 1 × 2 × … × n (avec 0! = 1).',
      hint: 'Commence avec un résultat de 1 et multiplie-le par chaque nombre de 2 à n.',
      tests: [{ i: '5', o: '120' }, { i: '0', o: '1' }, { i: '1', o: '1' }, { i: '10', o: '3628800' }],
      s: {
        algo: [String.raw`Algorithme Factorielle
Variables
  n, i, f : Entier
Début
  Lire(n)
  f ← 1
  // À toi : multiplie f par chaque nombre de 2 à n, puis affiche f
Fin
`, String.raw`Algorithme Factorielle
Variables
  n, i, f : Entier
Début
  Lire(n)
  f ← 1
  Pour i De 2 À n Faire
    f ← f * i
  FinPour
  Écrire(f)
Fin
`],
        py: [String.raw`n = int(input())
f = 1
# À toi : multiplie f par chaque nombre de 2 à n, puis affiche f
`, String.raw`n = int(input())
f = 1
for i in range(2, n + 1):
    f = f * i
print(f)
`],
        js: [String.raw`const n = Number(prompt());
let f = 1;
// À toi : multiplie f par chaque nombre de 2 à n, puis affiche f
`, String.raw`const n = Number(prompt());
let f = 1;
for (let i = 2; i <= n; i++) {
  f = f * i;
}
console.log(f);
`] } }
  ] }
];

const LES = {}, EXO = {};
LESSONS.forEach((l, i) => { l.num = i + 1; LES[l.id] = l; l.ex.forEach((e, j) => { e.les = l.id; e.num = (i + 1) + '.' + (j + 1); EXO[e.id] = e; }); });
const TOTAL_EX = Object.keys(EXO).length;

/* ---------- Parcours « à plat » : chaque parcours a sa propre liste de leçons ----------
   Un parcours = { id, ed (éditeur), n, ic, col, off, d, lessons:[ {id,n,ic,intro,txt,demo,fig?,ex:[…]} ] }
   Types d'exercice :
     run  (défaut) : { start, sol, tests:[{i, o, suffix?}] }        le programme est exécuté puis comparé
     qcm           : { choices:[…], ans: n | [n…], why }             question à choix
     dom           : { start, sol, checks:[…] }                      page web vérifiée (HTML/CSS/JS)             */
function registerTrack(T) {
  T.exMap = {};
  T.lessons.forEach((l, i) => {
    l.num = i + 1;
    l.ex.forEach((e, j) => { e.num = (i + 1) + '.' + (j + 1); e.les = l.id; e.kind = e.kind || 'run'; if (T.exMap[e.id]) throw new Error('exercice en double : ' + T.id + '/' + e.id); T.exMap[e.id] = e; });
  });
  T.total = Object.keys(T.exMap).length;
  const k = TRACKS.findIndex(x => x.id === T.id); if (k >= 0) TRACKS[k] = T; else TRACKS.push(T);
  TRK[T.id] = T; return T;
}
/* Parcours qui reprend les 10 leçons communes (algo, Python, JS, C, Java…). texts: {idLeçon:{txt,demo}} ; sols: {idExo:[départ, solution]} */
function addLangTrack(def, texts, sols) {
  const T = Object.assign({}, def, { lessons: [] });
  LESSONS.forEach(l => {
    const t = texts[l.id]; if (!t) return;
    const ex = l.ex.filter(e => sols[e.id]).map(e => ({ id: e.id, n: e.n, q: e.q, hint: e.hint, tests: e.tests, kind: 'run', start: sols[e.id][0], sol: sols[e.id][1] }));
    T.lessons.push({ id: l.id, n: l.n, ic: l.ic, intro: l.intro, txt: t.txt, demo: t.demo, ex });
  });
  return registerTrack(T);
}
['algo', 'py', 'js'].forEach(id => addLangTrack(TRK[id], Object.fromEntries(LESSONS.map(l => [l.id, l.t[id]])), Object.fromEntries(Object.values(EXO).map(e => [e.id, e.s[id]]))));

/* Histoires illustrées communes aux 10 leçons de base : LESSON_STORY[idLeçon] = [blocs]  (les blocs {code:{algo:…,py:…,js:…,c:…}} donnent un code par langage) */
const LESSON_STORY = {};
const lessonsOf = trk => TRK[trk].lessons;
const exOf = (id, trk) => TRK[trk].exMap[id];
const allEx = trk => TRK[trk].lessons.flatMap(l => l.ex);
const lesOf = (trk, id) => TRK[trk].lessons.find(l => l.id === id);

/* ---------- Correction automatique ---------- */
const normOut = s => String(s == null ? '' : s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/^\n+|\n+$/g, '');
/* SQL : on compare les lignes de résultat sans tenir compte de l'alignement (le séparateur « ---+--- » est ignoré) */
const normSql = s => { const blocks = normOut(s).split(/\n\s*\n/).filter(x => x.trim()); const last = blocks.length ? blocks[blocks.length - 1] : ''; return last.split('\n').filter(l => !/^[-+\s]+$/.test(l)).map(l => l.split('|').map(c => c.trim()).join(' | ')).join('\n'); };

/* Exécute le code sur chaque test. run(code, stdin) -> {out, err} ; renvoie {ok, passed, total, fail} */
async function gradeExercise(ex, code, run, ed) {
  let passed = 0, fail = null; const nrm = ed === 'sql' ? normSql : normOut;
  for (const t of ex.tests) {
    let r; try { r = await run(t.suffix ? code + '\n' + t.suffix : code, t.i || ''); } catch (e) { r = { out: '', err: String(e && e.message || e) }; }
    const got = nrm(r.out), want = nrm(t.o);
    if (!r.err && got === want) passed++;
    else { fail = { input: t.i || '', want, got, err: r.err || '' }; break; }
  }
  return { ok: passed === ex.tests.length, passed, total: ex.tests.length, fail };
}

/* Exercice à choix : renvoie true si le choix est juste */
function gradeQcm(ex, picks) {
  const want = [].concat(ex.ans).slice().sort().join(','), got = picks.slice().sort().join(',');
  return want === got;
}

/* Page web : vérifie le HTML/CSS/JS avec des contrôles sur le DOM rendu.
   checks : { sel, min?, max?, count?, text? (texte exact), has? (contient), css?:{prop:valeur}, attr?:{nom:valeur|true}, msg }  ou  { js:'expression', eq:valeur, msg }
   doc : document de l'iframe ; win : sa fenêtre                                                        */
function gradeDom(ex, doc, win) {
  const fails = [];
  for (const c of ex.checks) {
    let ok = true;
    try {
      if (c.js) { const v = win.eval(c.js); ok = c.eq === undefined ? !!v : String(v) === String(c.eq); }
      else {
        const els = [...doc.querySelectorAll(c.sel)], min = c.min === undefined && c.count === undefined && c.max === undefined ? 1 : c.min;
        if (c.count !== undefined) ok = els.length === c.count;
        if (min !== undefined && els.length < min) ok = false;
        if (c.max !== undefined && els.length > c.max) ok = false;
        if (ok && c.text !== undefined) ok = els.some(e => e.textContent.trim().toLowerCase() === String(c.text).toLowerCase());
        if (ok && c.has !== undefined) ok = els.some(e => e.textContent.toLowerCase().includes(String(c.has).toLowerCase()));
        if (ok && c.css) ok = els.some(e => { const cs = win.getComputedStyle(e); return Object.keys(c.css).every(k => String(cs[k]).replace(/\s+/g, '') === String(c.css[k]).replace(/\s+/g, '')); });
        if (ok && c.attr) ok = els.some(e => Object.keys(c.attr).every(k => c.attr[k] === true ? e.hasAttribute(k) && e.getAttribute(k) !== '' : (e.getAttribute(k) || '') === c.attr[k]));
      }
    } catch (er) { ok = false; }
    if (!ok) fails.push(c.msg || c.sel || c.js);
  }
  return { ok: !fails.length, total: ex.checks.length, passed: ex.checks.length - fails.length, fails };
}
