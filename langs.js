/* ==========================================================================
   Xil'code — Catalogue des langages
   Chaque langage a : une catégorie, une couleur de syntaxe, un modèle de
   départ commenté en français (pour apprendre), des snippets et des
   explications pour le mode apprentissage.
   run : 'web'  = s'exécute dans l'aperçu (HTML/CSS/JS)
         'algo' = interpréteur de pseudo-code intégré (hors-ligne)
         'py'   = Python dans le navigateur (Pyodide)
         'srv'  = exécuté sur un serveur d'exécution (Judge0)
   ========================================================================== */

const CATS = [
  { id: 'web',   n: 'Web',                 ic: '🌐', d: 'Pages, styles et sites internet' },
  { id: 'algo',  n: 'Algorithmique',       ic: '🧠', d: 'Apprendre à raisonner, sans syntaxe compliquée' },
  { id: 'script',n: 'Scripts',             ic: '📜', d: 'Simples à écrire, parfaits pour débuter' },
  { id: 'sys',   n: 'Systèmes',            ic: '⚙️', d: 'Rapides et proches de la machine' },
  { id: 'app',   n: 'Applications',        ic: '📱', d: 'Logiciels, jeux, applis mobiles' },
  { id: 'data',  n: 'Données & sciences',  ic: '📊', d: 'Bases de données, statistiques, calcul' },
  { id: 'fn',    n: 'Fonctionnel & logique', ic: 'λ', d: 'Une autre façon de penser le code' },
  { id: 'old',   n: 'Classiques',          ic: '🏛️', d: 'Les langages qui ont fait l’histoire' }
];

/* Phrases du mode apprentissage (réutilisées par tous les langages) */
const CONCEPT = {
  print: 'Affiche quelque chose à l’écran',
  read: 'Lit ce que l’utilisateur tape',
  if: 'Condition : le bloc ne s’exécute que si c’est vrai',
  else: 'Sinon : ce qui se passe quand la condition est fausse',
  for: 'Boucle : répète le bloc un nombre de fois connu',
  while: 'Boucle : répète tant que la condition reste vraie',
  fn: 'Définit une fonction : un bloc de code réutilisable',
  ret: 'Renvoie un résultat et quitte la fonction',
  var: 'Déclare une variable : une case mémoire avec un nom',
  cls: 'Classe : le plan de fabrication d’un objet',
  imp: 'Importe du code déjà écrit par d’autres',
  try: 'Gère les erreurs sans faire planter le programme',
  switch: 'Choix multiple : compare une valeur à plusieurs cas',
  main: 'Point d’entrée : le programme démarre ici',
  arr: 'Tableau / liste : plusieurs valeurs rangées ensemble'
};

/* Concepts communs aux langages à accolades */
const CF = { if: 'if', else: 'else', for: 'for', while: 'while', ret: 'return', try: 'try|catch', cls: 'class', switch: 'switch|case' };

const LANGS = [
/* ───────────────────────────── WEB ───────────────────────────── */
{ id: 'html', n: 'HTML', cat: 'web', ext: 'html', ic: '🧱', run: 'web', col: '#e8622a',
  d: 'La structure d’une page : titres, textes, images, boutons.' },
{ id: 'css', n: 'CSS', cat: 'web', ext: 'css', ic: '🎨', run: 'web', col: '#f29a4a',
  d: 'Le style : couleurs, tailles, mises en page, animations.' },
{ id: 'js', n: 'JavaScript', cat: 'web', ext: 'js', ic: '⚡', run: 'web', col: '#e6c27a',
  d: 'Rend la page vivante : clics, calculs, animations, jeux.' },

{ id: 'ts', n: 'TypeScript', cat: 'web', ext: 'ts', ic: '🔷', run: 'srv', j0: ['^TypeScript', 74], col: '#3178c6',
  d: 'JavaScript avec des types : moins d’erreurs, code plus sûr.',
  lc: ['//'], bc: ['/*', '*/'], bt: 1,
  kw: 'const let var function return if else for while do new class extends implements interface type enum import export from as async await try catch finally throw switch case break continue default this super static readonly public private protected true false null undefined of in typeof instanceof',
  ty: 'string number boolean any void never unknown object Array Promise Record',
  c: { ...CF, print: 'console\\.log', fn: 'function|=>', var: 'const|let|var', imp: 'import' },
  tpl: String.raw`// Mon premier programme TypeScript
const nom: string = "Xil";        // variable avec un type : texte
let age: number = 17;             // nombre

console.log("Salut", nom);        // affiche dans la sortie

if (age >= 18) {                  // condition
  console.log("Majeur");
} else {
  console.log("Mineur");
}

for (let i = 1; i <= 3; i++) {    // boucle
  console.log("Tour", i);
}

function carre(x: number): number {   // fonction typée
  return x * x;
}
console.log("5 au carré =", carre(5));
`,
  sn: [['log', 'console.log(§);', 'Affiche'], ['fn', 'function nom(§): void {\n  \n}', 'Fonction typée'], ['for', 'for (let i = 0; i < §; i++) {\n  \n}', 'Boucle for'], ['if', 'if (§) {\n  \n}', 'Condition'], ['interface', 'interface Nom {\n  §: string;\n}', 'Décrit la forme d’un objet'], ['type', 'type Nom = §;', 'Alias de type']] },

{ id: 'php', n: 'PHP', cat: 'web', ext: 'php', ic: '🐘', run: 'srv', j0: ['^PHP', 68], col: '#777bb3',
  d: 'Le langage de nombreux sites (WordPress…), côté serveur.',
  lc: ['//', '#'], bc: ['/*', '*/'],
  kw: 'function return if else elseif for foreach while do as new class extends implements interface public private protected static echo print require include require_once include_once try catch finally throw switch case break continue default true false null array isset empty use namespace this',
  c: { ...CF, print: 'echo|print', fn: 'function', var: '\\$\\w+', imp: 'require|include' },
  tpl: String.raw`<?php
// Mon premier programme PHP
$nom = "Xil";                     // variable : toujours précédée de $
$age = 17;

echo "Salut " . $nom . "\n";      // affiche (le point colle les textes)

if ($age >= 18) {                 // condition
    echo "Majeur\n";
} else {
    echo "Mineur\n";
}

for ($i = 1; $i <= 3; $i++) {     // boucle
    echo "Tour " . $i . "\n";
}

function carre($x) {              // fonction
    return $x * $x;
}
echo "5 au carre = " . carre(5) . "\n";
`,
  sn: [['echo', 'echo §;', 'Affiche'], ['fn', 'function nom($§) {\n    \n}', 'Fonction'], ['for', 'for ($i = 0; $i < §; $i++) {\n    \n}', 'Boucle for'], ['foreach', 'foreach ($§ as $item) {\n    \n}', 'Parcourt un tableau'], ['if', 'if (§) {\n    \n}', 'Condition']] },

/* ─────────────────────── ALGORITHMIQUE ─────────────────────── */
{ id: 'algo', n: 'Pseudo-code (Algo)', cat: 'algo', ext: 'algo', ic: '🧠', run: 'algo', col: '#a9c98f', ci: 1,
  d: 'L’algorithmique en français : parfait pour comprendre avant de coder. S’exécute ici, sans internet.',
  lc: ['//'], bc: ['{', '}'],
  kw: 'Algorithme Programme Constantes Constante Variables Variable Début Debut Fin Si Alors Sinon SinonSi FinSi Selon Cas FinSelon Pour De À Pas Faire FinPour TantQue Tant Que FinTantQue Répéter Repeter Jusqu’à Jusqua Jusqu Fonction FinFonction Procédure Procedure FinProcédure FinProcedure Retourner Retourne Écrire Ecrire Afficher Lire ET OU NON DIV MOD Vrai Faux Appeler',
  ty: 'Entier Réel Reel Chaîne Chaine Caractère Caractere Booléen Booleen Tableau',
  c: { print: 'écrire|ecrire|afficher', read: 'lire', if: 'si|sinon|alors|finsi', for: 'pour|finpour', while: 'tantque|répéter|repeter|jusqu', fn: 'fonction|procédure|procedure', ret: 'retourner', var: 'variables?|constantes?', main: 'début|debut' },
  tpl: String.raw`Algorithme MonPremierAlgo
// Ceci est un commentaire : l'ordinateur l'ignore

Variables
  nom : Chaîne
  age, i : Entier

Fonction carre(x : Entier) : Entier
Début
  Retourner x * x
FinFonction

Début
  nom ← "Xil"                    // ← range une valeur dans une variable
  age ← 17
  Écrire("Salut ", nom)          // affiche à l'écran

  Si age >= 18 Alors             // condition
    Écrire("Majeur")
  Sinon
    Écrire("Mineur")
  FinSi

  Pour i De 1 À 3 Faire          // boucle : i vaut 1, 2, 3
    Écrire("Tour ", i)
  FinPour

  Écrire("5 au carré = ", carre(5))
Fin
`,
  sn: [['algo', 'Algorithme §\nVariables\n  \nDébut\n  \nFin', 'Squelette complet'], ['si', 'Si § Alors\n  \nFinSi', 'Condition'], ['sinon', 'Si § Alors\n  \nSinon\n  \nFinSi', 'Condition avec Sinon'], ['pour', 'Pour i De 1 À § Faire\n  \nFinPour', 'Boucle Pour'], ['tantque', 'TantQue § Faire\n  \nFinTantQue', 'Boucle TantQue'], ['repeter', 'Répéter\n  \nJusqu’à §', 'Boucle Répéter'], ['selon', 'Selon § Faire\n  Cas 1 :\n    \n  Sinon\n    \nFinSelon', 'Choix multiple'], ['fonction', 'Fonction nom(x : Entier) : Entier\nDébut\n  Retourner §\nFinFonction', 'Fonction'], ['ecrire', 'Écrire(§)', 'Affiche'], ['lire', 'Lire(§)', 'Lit une valeur'], ['tableau', 'tab : Tableau[1..§] de Entier', 'Tableau'], ['var', 'Variables\n  § : Entier', 'Déclare des variables']] },

/* ───────────────────────────── SCRIPTS ───────────────────────────── */
{ id: 'jsc', n: 'JavaScript (console)', cat: 'script', ext: 'js', ic: '⚡', run: 'js', col: '#e6c27a',
  d: 'JavaScript pur, sans page web : idéal pour s’entraîner aux algorithmes avec console.log. S’exécute ici.',
  lc: ['//'], bc: ['/*', '*/'], bt: 1,
  kw: 'const let var function return if else for while do new class extends async await try catch finally throw switch case break continue default this super static true false null undefined of in typeof instanceof import export',
  c: { ...CF, print: 'console\\.log', fn: 'function|=>', var: 'const|let|var', imp: 'import' },
  tpl: String.raw`// Mon premier programme JavaScript (console)
const nom = "Xil";                // variable qui ne change pas
let age = 17;                     // variable modifiable
console.log("Salut", nom);        // affiche dans le résultat

if (age >= 18) {                  // condition
  console.log("Majeur");
} else {
  console.log("Mineur");
}

for (let i = 1; i <= 3; i++) {    // boucle
  console.log("Tour", i);
}

function carre(x) {               // fonction
  return x * x;
}
console.log("5 au carré =", carre(5));
`,
  sn: [['log', 'console.log(§);', 'Affiche'], ['fn', 'function nom(§) {\n  \n}', 'Fonction'], ['arrow', 'const nom = (§) => {\n  \n};', 'Fonction fléchée'], ['for', 'for (let i = 0; i < §; i++) {\n  \n}', 'Boucle for'], ['forof', 'for (const x of §) {\n  \n}', 'Parcourt un tableau'], ['if', 'if (§) {\n  \n}', 'Condition'], ['while', 'while (§) {\n  \n}', 'Boucle while'], ['class', 'class Nom {\n  constructor(§) {\n  }\n}', 'Classe']] },

{ id: 'py', n: 'Python', cat: 'script', ext: 'py', ic: '🐍', run: 'py', j0: ['^Python \\(3', 71], col: '#3776ab',
  d: 'Le meilleur premier langage : lisible, puissant, utilisé partout (IA, sciences, web). S’exécute ici.',
  lc: ['#'], tq: 1,
  kw: 'and as assert async await break class continue def del elif else except finally for from global if import in is lambda None nonlocal not or pass raise return try while with yield True False self',
  ty: 'int float str bool list dict set tuple',
  c: { print: 'print', read: 'input', if: 'if|elif', else: 'else', for: 'for', while: 'while', fn: 'def|lambda', ret: 'return', cls: 'class', imp: 'import|from', try: 'try|except', arr: 'list|append|len|range' },
  tpl: String.raw`# Mon premier programme Python
nom = "Xil"                      # variable (texte)
age = 17                         # variable (nombre entier)
print("Salut", nom)              # affiche à l'écran

if age >= 18:                    # condition (attention aux 4 espaces !)
    print("Majeur")
else:
    print("Mineur")

for i in range(1, 4):            # boucle : i vaut 1, 2, 3
    print("Tour", i)

def carre(x):                    # fonction
    return x * x

print("5 au carré =", carre(5))
`,
  sn: [['print', 'print(§)', 'Affiche'], ['input', 'input("§")', 'Demande une saisie'], ['def', 'def nom(§):\n    ', 'Fonction'], ['for', 'for i in range(§):\n    ', 'Boucle for'], ['forin', 'for item in §:\n    ', 'Parcourt une liste'], ['while', 'while §:\n    ', 'Boucle while'], ['if', 'if §:\n    ', 'Condition'], ['ifelse', 'if §:\n    \nelse:\n    ', 'Condition if/else'], ['class', 'class Nom:\n    def __init__(self§):\n        ', 'Classe'], ['try', 'try:\n    §\nexcept Exception as e:\n    print(e)', 'Gère les erreurs'], ['main', 'if __name__ == "__main__":\n    §', 'Point d’entrée'], ['listc', '[x for x in § if x]', 'Liste en compréhension']] },

{ id: 'rb', n: 'Ruby', cat: 'script', ext: 'rb', ic: '💎', run: 'srv', j0: ['^Ruby', 72], col: '#cc342d',
  d: 'Élégant et agréable à lire, pensé pour le plaisir du programmeur.',
  lc: ['#'], bc: ['=begin', '=end'],
  kw: 'def end if elsif else unless while until for in do return class module begin rescue ensure raise yield self nil true false and or not puts print require case when then break next',
  c: { print: 'puts|print', read: 'gets', if: 'if|elsif|unless', else: 'else', for: 'for|each|times', while: 'while|until', fn: 'def', ret: 'return', cls: 'class|module', try: 'begin|rescue' },
  tpl: String.raw`# Mon premier programme Ruby
nom = "Xil"                      # variable
age = 17
puts "Salut #{nom}"              # affiche (#{} insère une variable)

if age >= 18                     # condition
  puts "Majeur"
else
  puts "Mineur"
end

(1..3).each do |i|               # boucle : i vaut 1, 2, 3
  puts "Tour #{i}"
end

def carre(x)                     # fonction
  x * x                          # la dernière valeur est renvoyée
end
puts "5 au carré = #{carre(5)}"
`,
  sn: [['puts', 'puts §', 'Affiche'], ['def', 'def nom(§)\n  \nend', 'Fonction'], ['each', '§.each do |x|\n  \nend', 'Parcourt'], ['times', '§.times do |i|\n  \nend', 'Répète n fois'], ['if', 'if §\n  \nend', 'Condition'], ['class', 'class Nom\n  def initialize(§)\n  end\nend', 'Classe']] },

{ id: 'lua', n: 'Lua', cat: 'script', ext: 'lua', ic: '🌙', run: 'srv', j0: ['^Lua', 64], col: '#000080',
  d: 'Minuscule et rapide : utilisé dans les jeux (Roblox, Love2D).',
  lc: ['--'], bc: ['--[[', ']]'],
  kw: 'and break do else elseif end false for function goto if in local nil not or repeat return then true until while',
  c: { print: 'print', if: 'if|elseif|then', else: 'else', for: 'for', while: 'while|repeat|until', fn: 'function', ret: 'return', var: 'local' },
  tpl: String.raw`-- Mon premier programme Lua
local nom = "Xil"                -- variable locale
local age = 17
print("Salut", nom)              -- affiche

if age >= 18 then                -- condition
  print("Majeur")
else
  print("Mineur")
end

for i = 1, 3 do                  -- boucle : i vaut 1, 2, 3
  print("Tour", i)
end

local function carre(x)          -- fonction
  return x * x
end
print("5 au carré =", carre(5))
`,
  sn: [['print', 'print(§)', 'Affiche'], ['function', 'function nom(§)\n  \nend', 'Fonction'], ['for', 'for i = 1, § do\n  \nend', 'Boucle for'], ['forin', 'for i, v in ipairs(§) do\n  \nend', 'Parcourt un tableau'], ['if', 'if § then\n  \nend', 'Condition'], ['local', 'local § = ', 'Variable locale']] },

{ id: 'pl', n: 'Perl', cat: 'script', ext: 'pl', ic: '🐪', run: 'srv', j0: ['^Perl', 85], col: '#39457e',
  d: 'Le couteau suisse du texte : expressions régulières et scripts rapides.',
  lc: ['#'],
  kw: 'my our local sub return if elsif else unless while until for foreach do last next print printf use strict warnings package require die eval and or not eq ne lt gt le ge',
  c: { print: 'print|printf|say', if: 'if|elsif|unless', else: 'else', for: 'for|foreach', while: 'while|until', fn: 'sub', ret: 'return', var: 'my|our', imp: 'use|require' },
  tpl: String.raw`# Mon premier programme Perl
use strict;
use warnings;

my $nom = "Xil";                 # variable : toujours précédée de $
my $age = 17;
print "Salut $nom\n";            # affiche

if ($age >= 18) {                # condition
    print "Majeur\n";
} else {
    print "Mineur\n";
}

for my $i (1 .. 3) {             # boucle : i vaut 1, 2, 3
    print "Tour $i\n";
}

sub carre {                      # fonction
    my ($x) = @_;
    return $x * $x;
}
print "5 au carre = ", carre(5), "\n";
`,
  sn: [['print', 'print "§\\n";', 'Affiche'], ['sub', 'sub nom {\n    my ($§) = @_;\n    \n}', 'Fonction'], ['for', 'for my $i (1 .. §) {\n    \n}', 'Boucle for'], ['foreach', 'foreach my $x (@§) {\n    \n}', 'Parcourt un tableau'], ['if', 'if (§) {\n    \n}', 'Condition'], ['my', 'my $§ = ;', 'Variable']] },

{ id: 'sh', n: 'Bash', cat: 'script', ext: 'sh', ic: '💻', run: 'srv', j0: ['^Bash', 46], col: '#4eaa25',
  d: 'Le langage du terminal : automatiser des tâches sur ordinateur et serveur.',
  lc: ['#'], bt: 1,
  kw: 'if then else elif fi for in do done while until case esac function return echo read exit local export unset shift test true false',
  c: { print: 'echo|printf', read: 'read', if: 'if|elif|then', else: 'else', for: 'for', while: 'while|until', fn: 'function', ret: 'return', var: 'local|export' },
  tpl: String.raw`#!/bin/bash
# Mon premier script Bash
nom="Xil"                        # variable (PAS d'espace autour du =)
age=17
echo "Salut $nom"                # affiche

if [ $age -ge 18 ]; then         # condition (-ge = plus grand ou égal)
  echo "Majeur"
else
  echo "Mineur"
fi

for i in 1 2 3; do               # boucle
  echo "Tour $i"
done

carre() {                        # fonction
  echo $(( $1 * $1 ))
}
echo "5 au carre = $(carre 5)"
`,
  sn: [['echo', 'echo "§"', 'Affiche'], ['if', 'if [ § ]; then\n  \nfi', 'Condition'], ['for', 'for i in §; do\n  \ndone', 'Boucle for'], ['while', 'while [ § ]; do\n  \ndone', 'Boucle while'], ['func', 'nom() {\n  §\n}', 'Fonction'], ['read', 'read -r §', 'Lit une saisie']] },

/* ───────────────────────────── SYSTÈMES ───────────────────────────── */
{ id: 'c', n: 'C', cat: 'sys', ext: 'c', ic: '🔧', run: 'srv', j0: ['^C \\(GCC', 50], col: '#5c6bc0',
  d: 'Le grand-père de tous : rapide, proche de la machine. Pour comprendre comment ça marche vraiment.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'if else for while do switch case break continue default return sizeof struct union enum typedef static const extern void goto register volatile NULL',
  ty: 'int char float double long short unsigned signed size_t FILE',
  c: { ...CF, print: 'printf|puts', read: 'scanf', fn: 'void|int main', imp: '#include', var: 'int|float|double|char', main: 'main' },
  tpl: String.raw`#include <stdio.h>               // importe la bibliothèque d'affichage

int carre(int x) {                // fonction
    return x * x;
}

int main(void) {                  // le programme démarre ici
    int age = 17;                 // variable entière
    printf("Salut !\n");          // affiche (\n = retour à la ligne)

    if (age >= 18) {              // condition
        printf("Majeur\n");
    } else {
        printf("Mineur\n");
    }

    for (int i = 1; i <= 3; i++) {   // boucle
        printf("Tour %d\n", i);      // %d = nombre entier
    }

    printf("5 au carre = %d\n", carre(5));
    return 0;
}
`,
  sn: [['main', 'int main(void) {\n    §\n    return 0;\n}', 'Fonction principale'], ['printf', 'printf("§\\n");', 'Affiche'], ['scanf', 'scanf("%d", &§);', 'Lit un entier'], ['for', 'for (int i = 0; i < §; i++) {\n    \n}', 'Boucle for'], ['while', 'while (§) {\n    \n}', 'Boucle while'], ['if', 'if (§) {\n    \n}', 'Condition'], ['inc', '#include <stdio.h>\n§', 'Bibliothèque standard'], ['struct', 'struct Nom {\n    int §;\n};', 'Structure']] },

{ id: 'cpp', n: 'C++', cat: 'sys', ext: 'cpp', ic: '🚀', run: 'srv', j0: ['^C\\+\\+ \\(GCC', 54], col: '#00599c',
  d: 'C avec des objets et une énorme bibliothèque. Jeux vidéo, moteurs, logiciels performants.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'if else for while do switch case break continue default return class struct public private protected virtual override new delete this namespace using template typename const static try catch throw nullptr true false auto const constexpr',
  ty: 'int char float double long short unsigned bool void string vector map set size_t',
  c: { ...CF, print: 'cout|printf', read: 'cin|scanf', fn: 'void|int main', imp: '#include|using', main: 'main' },
  tpl: String.raw`#include <iostream>              // flux d'entrée/sortie
using namespace std;

int carre(int x) {                // fonction
    return x * x;
}

int main() {                      // le programme démarre ici
    int age = 17;                 // variable entière
    cout << "Salut !" << endl;    // affiche

    if (age >= 18) {              // condition
        cout << "Majeur" << endl;
    } else {
        cout << "Mineur" << endl;
    }

    for (int i = 1; i <= 3; i++) {   // boucle
        cout << "Tour " << i << endl;
    }

    cout << "5 au carre = " << carre(5) << endl;
    return 0;
}
`,
  sn: [['main', 'int main() {\n    §\n    return 0;\n}', 'Fonction principale'], ['cout', 'cout << § << endl;', 'Affiche'], ['cin', 'cin >> §;', 'Lit une valeur'], ['for', 'for (int i = 0; i < §; i++) {\n    \n}', 'Boucle for'], ['foreach', 'for (auto &x : §) {\n    \n}', 'Parcourt un conteneur'], ['if', 'if (§) {\n    \n}', 'Condition'], ['vector', 'vector<int> §;', 'Tableau dynamique'], ['class', 'class Nom {\npublic:\n    §\n};', 'Classe']] },

{ id: 'rs', n: 'Rust', cat: 'sys', ext: 'rs', ic: '🦀', run: 'srv', j0: ['^Rust', 73], col: '#dea584',
  d: 'Rapide ET sûr : le compilateur t’empêche de faire des erreurs de mémoire.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'fn let mut if else for while loop match return struct enum impl trait pub use mod const static as in ref move self Self true false break continue where unsafe async await',
  ty: 'i32 i64 u32 u64 u8 f32 f64 bool char str String Vec Option Result',
  c: { ...CF, print: 'println!|print!', fn: 'fn', var: 'let', cls: 'struct|impl|enum', switch: 'match', loop: 'loop', imp: 'use', main: 'main' },
  tpl: String.raw`// Mon premier programme Rust
fn carre(x: i32) -> i32 {         // fonction : renvoie un i32
    x * x                         // pas de ; = valeur renvoyée
}

fn main() {                       // le programme démarre ici
    let age = 17;                 // variable (non modifiable par défaut)
    println!("Salut !");          // affiche (le ! indique une macro)

    if age >= 18 {                // condition
        println!("Majeur");
    } else {
        println!("Mineur");
    }

    for i in 1..4 {               // boucle : i vaut 1, 2, 3
        println!("Tour {}", i);
    }

    println!("5 au carre = {}", carre(5));
}
`,
  sn: [['main', 'fn main() {\n    §\n}', 'Fonction principale'], ['println', 'println!("{}", §);', 'Affiche'], ['fn', 'fn nom(§) {\n    \n}', 'Fonction'], ['for', 'for i in 0..§ {\n    \n}', 'Boucle for'], ['let', 'let § = ;', 'Variable'], ['letmut', 'let mut § = ;', 'Variable modifiable'], ['match', 'match § {\n    _ => {}\n}', 'Choix multiple'], ['if', 'if § {\n    \n}', 'Condition']] },

{ id: 'go', n: 'Go', cat: 'sys', ext: 'go', ic: '🐹', run: 'srv', j0: ['^Go \\(', 60], col: '#00add8',
  d: 'Créé par Google : simple, rapide, parfait pour les serveurs et le cloud.',
  lc: ['//'], bc: ['/*', '*/'], bt: 1,
  kw: 'package import func var const type struct interface map chan go select defer return if else for range switch case default break continue fallthrough nil true false',
  ty: 'int int64 uint float64 string bool byte rune error',
  c: { ...CF, print: 'fmt\\.Print\\w*', fn: 'func', var: 'var|:=', imp: 'import', main: 'main' },
  tpl: String.raw`package main

import "fmt"                      // bibliothèque d'affichage

func carre(x int) int {           // fonction
	return x * x
}

func main() {                     // le programme démarre ici
	age := 17                     // := crée une variable
	fmt.Println("Salut !")        // affiche

	if age >= 18 {                // condition
		fmt.Println("Majeur")
	} else {
		fmt.Println("Mineur")
	}

	for i := 1; i <= 3; i++ {     // boucle
		fmt.Println("Tour", i)
	}

	fmt.Println("5 au carre =", carre(5))
}
`,
  sn: [['main', 'func main() {\n\t§\n}', 'Fonction principale'], ['println', 'fmt.Println(§)', 'Affiche'], ['func', 'func nom(§) {\n\t\n}', 'Fonction'], ['for', 'for i := 0; i < §; i++ {\n\t\n}', 'Boucle for'], ['range', 'for i, v := range § {\n\t\n}', 'Parcourt'], ['if', 'if § {\n\t\n}', 'Condition'], ['struct', 'type Nom struct {\n\t§ string\n}', 'Structure']] },

/* ───────────────────────────── APPLICATIONS ───────────────────────────── */
{ id: 'java', n: 'Java', cat: 'app', ext: 'java', ic: '☕', run: 'srv', j0: ['^Java \\(OpenJDK', 62], col: '#e76f00',
  d: 'Applis Android (historique), entreprises, jeux comme Minecraft. Très demandé.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'class public private protected static final void return if else for while do switch case break continue default new this super extends implements interface abstract try catch finally throw throws import package true false null instanceof enum',
  ty: 'int long double float boolean char byte short String Integer List ArrayList Map HashMap Scanner System',
  c: { ...CF, print: 'System\\.out\\.print\\w*', read: 'Scanner|nextInt|nextLine', fn: 'void|static', imp: 'import', main: 'main' },
  tpl: String.raw`public class Main {                          // tout est dans une classe

    static int carre(int x) {                 // fonction
        return x * x;
    }

    public static void main(String[] args) {  // le programme démarre ici
        int age = 17;                         // variable entière
        System.out.println("Salut !");        // affiche

        if (age >= 18) {                      // condition
            System.out.println("Majeur");
        } else {
            System.out.println("Mineur");
        }

        for (int i = 1; i <= 3; i++) {        // boucle
            System.out.println("Tour " + i);
        }

        System.out.println("5 au carre = " + carre(5));
    }
}
`,
  sn: [['main', 'public static void main(String[] args) {\n    §\n}', 'Fonction principale'], ['sout', 'System.out.println(§);', 'Affiche'], ['for', 'for (int i = 0; i < §; i++) {\n    \n}', 'Boucle for'], ['foreach', 'for (var x : §) {\n    \n}', 'Parcourt'], ['if', 'if (§) {\n    \n}', 'Condition'], ['method', 'static void nom(§) {\n    \n}', 'Méthode'], ['scanner', 'Scanner sc = new Scanner(System.in);§', 'Lire au clavier']] },

{ id: 'cs', n: 'C#', cat: 'app', ext: 'cs', ic: '🎮', run: 'srv', j0: ['^C# ', 51], col: '#68217a',
  d: 'Le langage de Unity (jeux vidéo) et des applis Windows / .NET.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'class public private protected static void return if else for foreach while do switch case break continue default new this base namespace using try catch finally throw true false null in is as interface abstract override virtual var const readonly',
  ty: 'int long double float bool char string byte object List Dictionary Console',
  c: { ...CF, print: 'Console\\.Write\\w*', read: 'Console\\.Read\\w*', fn: 'void|static', imp: 'using', main: 'Main' },
  tpl: String.raw`using System;

class Program {
    static int Carre(int x) {                 // fonction
        return x * x;
    }

    static void Main() {                      // le programme démarre ici
        int age = 17;                         // variable entière
        Console.WriteLine("Salut !");         // affiche

        if (age >= 18) {                      // condition
            Console.WriteLine("Majeur");
        } else {
            Console.WriteLine("Mineur");
        }

        for (int i = 1; i <= 3; i++) {        // boucle
            Console.WriteLine("Tour " + i);
        }

        Console.WriteLine("5 au carre = " + Carre(5));
    }
}
`,
  sn: [['main', 'static void Main() {\n        §\n    }', 'Fonction principale'], ['cw', 'Console.WriteLine(§);', 'Affiche'], ['for', 'for (int i = 0; i < §; i++) {\n    \n}', 'Boucle for'], ['foreach', 'foreach (var x in §) {\n    \n}', 'Parcourt'], ['if', 'if (§) {\n    \n}', 'Condition'], ['class', 'class Nom {\n    §\n}', 'Classe']] },

{ id: 'kt', n: 'Kotlin', cat: 'app', ext: 'kt', ic: '🤖', run: 'srv', j0: ['^Kotlin', 78], col: '#7f52ff',
  d: 'Le langage officiel d’Android : moderne, concis et sûr.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'fun val var class object interface if else for while do when return in is as try catch finally throw null true false this super override open data sealed import package companion',
  ty: 'Int Long Double Float Boolean String Char List Map Set Array Unit Any',
  c: { ...CF, print: 'println|print', fn: 'fun', var: 'val|var', switch: 'when', imp: 'import', main: 'main' },
  tpl: String.raw`fun carre(x: Int): Int {          // fonction
    return x * x
}

fun main() {                       // le programme démarre ici
    val age = 17                   // val = valeur fixe, var = modifiable
    println("Salut !")             // affiche

    if (age >= 18) {               // condition
        println("Majeur")
    } else {
        println("Mineur")
    }

    for (i in 1..3) {              // boucle : i vaut 1, 2, 3
        println("Tour " + i)
    }

    println("5 au carre = " + carre(5))
}
`,
  sn: [['main', 'fun main() {\n    §\n}', 'Fonction principale'], ['println', 'println(§)', 'Affiche'], ['fun', 'fun nom(§) {\n    \n}', 'Fonction'], ['for', 'for (i in 0 until §) {\n    \n}', 'Boucle for'], ['when', 'when (§) {\n    else -> {}\n}', 'Choix multiple'], ['if', 'if (§) {\n    \n}', 'Condition'], ['val', 'val § = ', 'Valeur fixe'], ['class', 'class Nom(val §: String)', 'Classe']] },

{ id: 'swift', n: 'Swift', cat: 'app', ext: 'swift', ic: '🍎', run: 'srv', j0: ['^Swift', 83], col: '#f05138',
  d: 'Le langage d’Apple pour les applis iPhone, iPad et Mac.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'func let var class struct enum protocol extension if else for while repeat switch case default break continue return in guard import init self super nil true false try catch throw throws as is where static private public override',
  ty: 'Int Double Float Bool String Character Array Dictionary Set Optional',
  c: { ...CF, print: 'print', fn: 'func', var: 'let|var', cls: 'class|struct', switch: 'switch|case', imp: 'import' },
  tpl: String.raw`func carre(_ x: Int) -> Int {     // fonction
    return x * x
}

let age = 17                       // let = valeur fixe, var = modifiable
print("Salut !")                   // affiche

if age >= 18 {                     // condition
    print("Majeur")
} else {
    print("Mineur")
}

for i in 1...3 {                   // boucle : i vaut 1, 2, 3
    print("Tour \(i)")             // \( ) insère une valeur
}

print("5 au carré = \(carre(5))")
`,
  sn: [['print', 'print(§)', 'Affiche'], ['func', 'func nom(§) {\n    \n}', 'Fonction'], ['for', 'for i in 0..<§ {\n    \n}', 'Boucle for'], ['forin', 'for x in § {\n    \n}', 'Parcourt'], ['if', 'if § {\n    \n}', 'Condition'], ['let', 'let § = ', 'Valeur fixe'], ['guard', 'guard § else {\n    return\n}', 'Vérifie une condition'], ['struct', 'struct Nom {\n    var §: String\n}', 'Structure']] },

{ id: 'scala', n: 'Scala', cat: 'app', ext: 'scala', ic: '🔺', run: 'srv', j0: ['^Scala', 81], col: '#dc322f',
  d: 'Objet ET fonctionnel sur la machine Java : big data et systèmes costauds.',
  lc: ['//'], bc: ['/*', '*/'],
  kw: 'def val var class object trait extends with if else for while do match case return new this super import package yield try catch finally throw true false null override abstract sealed lazy implicit',
  ty: 'Int Long Double Float Boolean String Char List Map Set Array Unit Any Option',
  c: { ...CF, print: 'println|print', fn: 'def', var: 'val|var', switch: 'match|case', cls: 'class|object|trait', imp: 'import', main: 'main' },
  tpl: String.raw`object Main {
  def carre(x: Int): Int = x * x         // fonction : une seule expression

  def main(args: Array[String]): Unit = { // le programme démarre ici
    val age = 17                         // val = valeur fixe
    println("Salut !")                   // affiche

    if (age >= 18) {                     // condition
      println("Majeur")
    } else {
      println("Mineur")
    }

    for (i <- 1 to 3) {                  // boucle : i vaut 1, 2, 3
      println("Tour " + i)
    }

    println("5 au carre = " + carre(5))
  }
}
`,
  sn: [['main', 'def main(args: Array[String]): Unit = {\n    §\n  }', 'Fonction principale'], ['println', 'println(§)', 'Affiche'], ['def', 'def nom(§): Unit = {\n    \n  }', 'Fonction'], ['for', 'for (i <- 0 until §) {\n    \n  }', 'Boucle for'], ['match', '§ match {\n    case _ =>\n  }', 'Filtrage par motif'], ['val', 'val § = ', 'Valeur fixe']] },

/* ───────────────────────── DONNÉES & SCIENCES ───────────────────────── */
{ id: 'htmlx', n: 'Page web (exercice)', cat: 'hidden', hide: 1, ext: 'html', ic: '🧱', run: 'dom', col: '#e8622a',
  d: 'Une page complète (HTML + CSS + JavaScript dans un seul fichier) pour les exercices du parcours Web.',
  lc: [], bc: ['<!--', '-->'],
  kw: 'html head body title meta link style script div span p a img h1 h2 h3 ul ol li table tr td th form input button label section header footer nav main article class id href src alt color background margin padding display flex grid border font-size function const let document',
  c: {}, tpl: String.raw`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Ma page</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Bonjour !</h1>
  <script>
    // ton JavaScript ici
  </script>
</body>
</html>
`, sn: [] },
{ id: 'sql', n: 'SQL', cat: 'data', ext: 'sql', ic: '🗄️', run: 'srv', j0: ['^SQL', 82], col: '#00758f', ci: 1,
  d: 'Le langage des bases de données : stocker, chercher et trier des informations.',
  lc: ['--'], bc: ['/*', '*/'],
  kw: 'SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP ALTER ADD PRIMARY KEY FOREIGN REFERENCES NOT NULL DEFAULT AND OR ORDER BY GROUP HAVING LIMIT JOIN INNER LEFT RIGHT OUTER ON AS DISTINCT LIKE IN BETWEEN COUNT SUM AVG MIN MAX ASC DESC UNION CASE WHEN THEN ELSE END INDEX VIEW',
  ty: 'INTEGER INT TEXT REAL BLOB VARCHAR CHAR DATE BOOLEAN',
  c: { print: 'select', var: 'create table', if: 'where|case|when', for: 'group by|order by', fn: 'count|sum|avg|min|max' },
  tpl: String.raw`-- Ma première base de données SQL
CREATE TABLE eleves (            -- crée une table (comme un tableau Excel)
  id INTEGER PRIMARY KEY,
  nom TEXT,
  age INTEGER
);

INSERT INTO eleves (nom, age) VALUES ('Xil', 17);     -- ajoute des lignes
INSERT INTO eleves (nom, age) VALUES ('Lina', 19);
INSERT INTO eleves (nom, age) VALUES ('Tom', 15);

SELECT * FROM eleves;                                  -- tout afficher

SELECT nom FROM eleves WHERE age >= 18;                -- filtrer

SELECT nom, age FROM eleves ORDER BY age DESC;         -- trier

SELECT COUNT(*) AS total, AVG(age) AS moyenne FROM eleves;   -- calculs
`,
  sn: [['select', 'SELECT § FROM table;', 'Lit des données'], ['where', 'SELECT * FROM § WHERE ;', 'Filtre'], ['insert', 'INSERT INTO § (col) VALUES ();', 'Ajoute une ligne'], ['update', 'UPDATE § SET col = WHERE ;', 'Modifie des lignes'], ['delete', 'DELETE FROM § WHERE ;', 'Supprime des lignes'], ['create', 'CREATE TABLE § (\n  id INTEGER PRIMARY KEY,\n  nom TEXT\n);', 'Crée une table'], ['join', 'SELECT * FROM § a\nJOIN b ON a.id = b.a_id;', 'Relie deux tables'], ['group', 'SELECT col, COUNT(*) FROM §\nGROUP BY col;', 'Regroupe']] },

{ id: 'r', n: 'R', cat: 'data', ext: 'r', ic: '📈', run: 'srv', j0: ['^R \\(', 80], col: '#276dc3',
  d: 'Statistiques et graphiques : le favori des scientifiques des données.',
  lc: ['#'],
  kw: 'function if else for while repeat break next return in TRUE FALSE NULL NA library require',
  c: { print: 'print|cat', read: 'readline', if: 'if|else', for: 'for', while: 'while|repeat', fn: 'function', ret: 'return', var: '<-', imp: 'library|require', arr: 'c\\(|length|mean|sum' },
  tpl: String.raw`# Mon premier programme R
nom <- "Xil"                     # <- range une valeur dans une variable
age <- 17
cat("Salut", nom, "\n")          # affiche

if (age >= 18) {                 # condition
  cat("Majeur\n")
} else {
  cat("Mineur\n")
}

for (i in 1:3) {                 # boucle : i vaut 1, 2, 3
  cat("Tour", i, "\n")
}

carre <- function(x) {           # fonction
  x * x
}
cat("5 au carré =", carre(5), "\n")

notes <- c(12, 15, 9, 18)        # un vecteur (liste de nombres)
cat("Moyenne :", mean(notes), "\n")
`,
  sn: [['cat', 'cat(§, "\\n")', 'Affiche'], ['print', 'print(§)', 'Affiche une valeur'], ['function', 'nom <- function(§) {\n  \n}', 'Fonction'], ['for', 'for (i in 1:§) {\n  \n}', 'Boucle for'], ['if', 'if (§) {\n  \n}', 'Condition'], ['c', 'c(§)', 'Vecteur'], ['mean', 'mean(§)', 'Moyenne']] },

{ id: 'oct', n: 'Octave (MATLAB)', cat: 'data', ext: 'm', ic: '🧮', run: 'srv', j0: ['^Octave', 66], col: '#0790c0',
  d: 'Calcul scientifique et matrices, très proche de MATLAB.',
  lc: ['%', '#'], bc: ['%{', '%}'],
  kw: 'function end if elseif else for while do until switch case otherwise break continue return endfunction endif endfor endwhile try catch true false',
  c: { print: 'disp|printf|fprintf', if: 'if|elseif', else: 'else', for: 'for', while: 'while', fn: 'function', ret: 'return' },
  tpl: String.raw`1;   % (nécessaire pour mettre des fonctions dans un script)
% Mon premier programme Octave
function r = carre(x)            % fonction : r est le résultat
  r = x * x;
end

age = 17;                        % le ; cache le résultat
disp("Salut !")                  % affiche

if age >= 18                     % condition
  disp("Majeur")
else
  disp("Mineur")
end

for i = 1:3                      % boucle : i vaut 1, 2, 3
  printf("Tour %d\n", i);
end

printf("5 au carre = %d\n", carre(5));

M = [1 2; 3 4];                  % une matrice 2x2
disp(M * M)
`,
  sn: [['disp', 'disp(§)', 'Affiche'], ['printf', 'printf("§\\n");', 'Affiche formaté'], ['function', 'function r = nom(§)\n  \nend', 'Fonction'], ['for', 'for i = 1:§\n  \nend', 'Boucle for'], ['if', 'if §\n  \nend', 'Condition'], ['mat', '[1 2; 3 4]§', 'Matrice']] },

/* ───────────────────── FONCTIONNEL & LOGIQUE ───────────────────── */
{ id: 'hs', n: 'Haskell', cat: 'fn', ext: 'hs', ic: '🎓', run: 'srv', j0: ['^Haskell', 61], col: '#5e5086',
  d: 'Fonctionnel pur : pas d’effets de bord, tout est fonction. Change ta façon de penser.',
  lc: ['--'], bc: ['{-', '-}'],
  kw: 'let in where if then else case of do module import data type class instance deriving return otherwise True False',
  ty: 'Int Integer Double Float Bool Char String IO Maybe Either',
  c: { print: 'putStrLn|print', if: 'if|then|case', else: 'else', fn: '::', var: 'let', imp: 'import', main: 'main', arr: 'map|filter|foldl|foldr' },
  tpl: String.raw`-- Mon premier programme Haskell
carre :: Int -> Int              -- type : prend un Int, renvoie un Int
carre x = x * x                  -- définition de la fonction

main :: IO ()                    -- le programme démarre ici
main = do
  let age = 17                   -- valeur
  putStrLn "Salut !"             -- affiche

  if age >= 18                   -- condition
    then putStrLn "Majeur"
    else putStrLn "Mineur"

  mapM_ (\i -> putStrLn ("Tour " ++ show i)) [1..3]   -- "boucle"

  putStrLn ("5 au carre = " ++ show (carre 5))
`,
  sn: [['main', 'main :: IO ()\nmain = do\n  §', 'Programme principal'], ['putStrLn', 'putStrLn §', 'Affiche'], ['fn', 'nom :: Int -> Int\nnom x = §', 'Fonction typée'], ['if', 'if § then  else ', 'Condition'], ['map', 'map (\\x -> §) liste', 'Applique à chaque élément'], ['filter', 'filter (\\x -> §) liste', 'Filtre une liste'], ['case', 'case § of\n  _ -> ', 'Choix multiple']] },

{ id: 'ml', n: 'OCaml', cat: 'fn', ext: 'ml', ic: '🐫', run: 'srv', j0: ['^OCaml', 65], col: '#ee6a1a',
  d: 'Fonctionnel et très rapide, enseigné en classes préparatoires.',
  lc: [], bc: ['(*', '*)'],
  kw: 'let in rec fun function if then else match with begin end for to downto while do done type of and or not mod true false open module struct sig try raise ref',
  ty: 'int float string bool char unit list array option',
  c: { print: 'print_endline|Printf\\.printf|print_string', if: 'if|then', else: 'else', for: 'for', while: 'while', fn: 'let rec|fun|let', var: 'let', switch: 'match', imp: 'open' },
  tpl: String.raw`(* Mon premier programme OCaml *)
let carre x = x * x              (* fonction *)

let () =                         (* le programme démarre ici *)
  let age = 17 in                (* variable *)
  print_endline "Salut !";      (* affiche *)

  if age >= 18 then              (* condition *)
    print_endline "Majeur"
  else
    print_endline "Mineur";

  for i = 1 to 3 do              (* boucle *)
    Printf.printf "Tour %d\n" i
  done;

  Printf.printf "5 au carre = %d\n" (carre 5)
`,
  sn: [['let', 'let § = ', 'Définit une valeur'], ['fn', 'let nom x = §', 'Fonction'], ['rec', 'let rec nom x =\n  §', 'Fonction récursive'], ['if', 'if § then  else ', 'Condition'], ['for', 'for i = 0 to § do\n  \ndone', 'Boucle for'], ['match', 'match § with\n| _ -> ', 'Filtrage'], ['printf', 'Printf.printf "§\\n"', 'Affiche formaté']] },

{ id: 'ex', n: 'Elixir', cat: 'fn', ext: 'exs', ic: '💧', run: 'srv', j0: ['^Elixir', 57], col: '#6e4a7e',
  d: 'Fonctionnel moderne, conçu pour des applis qui ne plantent jamais (messagerie…).',
  lc: ['#'],
  kw: 'def defp defmodule do end if else unless cond case when fn for in with import alias use require true false nil and or not',
  c: { print: 'IO\\.puts|IO\\.inspect', if: 'if|unless|cond', else: 'else', for: 'for', fn: 'def|defp|fn', cls: 'defmodule', switch: 'case', imp: 'import|alias|use' },
  tpl: String.raw`# Mon premier programme Elixir
defmodule Salut do
  def carre(x), do: x * x        # fonction courte

  def run do                     # fonction principale
    age = 17                     # variable
    IO.puts("Salut !")           # affiche

    if age >= 18 do              # condition
      IO.puts("Majeur")
    else
      IO.puts("Mineur")
    end

    for i <- 1..3 do             # boucle : i vaut 1, 2, 3
      IO.puts("Tour #{i}")
    end

    IO.puts("5 au carre = #{carre(5)}")
  end
end

Salut.run()
`,
  sn: [['puts', 'IO.puts(§)', 'Affiche'], ['def', 'def nom(§) do\n    \n  end', 'Fonction'], ['defmodule', 'defmodule § do\n  \nend', 'Module'], ['for', 'for x <- § do\n  \nend', 'Boucle'], ['if', 'if § do\n  \nend', 'Condition'], ['case', 'case § do\n  _ -> \nend', 'Choix multiple'], ['pipe', '§ |> ', 'Enchaîne les fonctions']] },

{ id: 'lisp', n: 'Lisp (Common Lisp)', cat: 'fn', ext: 'lisp', ic: '🌀', run: 'srv', j0: ['^Common Lisp', 55], col: '#3fb68b', ci: 1,
  d: 'L’un des plus anciens langages d’IA : tout est une liste entre parenthèses.',
  lc: [';'], bc: ['#|', '|#'],
  kw: 'defun defvar defparameter defmacro lambda let let* if when unless cond case loop do dolist dotimes return setq setf progn format print princ t nil and or not',
  c: { print: 'format|print|princ', if: 'if|when|unless|cond', for: 'loop|dotimes|dolist', fn: 'defun|lambda', var: 'let|setq|defvar' },
  tpl: String.raw`; Mon premier programme Lisp
(defun carre (x)                   ; fonction
  (* x x))                         ; (opération argument argument)

(let ((age 17))                    ; variable locale
  (format t "Salut !~%")           ; affiche (~% = retour à la ligne)
  (if (>= age 18)                  ; condition
      (format t "Majeur~%")
      (format t "Mineur~%")))

(loop for i from 1 to 3 do         ; boucle
  (format t "Tour ~a~%" i))

(format t "5 au carre = ~a~%" (carre 5))
`,
  sn: [['defun', '(defun nom (§)\n  )', 'Fonction'], ['format', '(format t "§~%")', 'Affiche'], ['let', '(let ((§ ))\n  )', 'Variable locale'], ['if', '(if §\n    \n    )', 'Condition'], ['loop', '(loop for i from 1 to § do\n  )', 'Boucle'], ['dolist', '(dolist (x §)\n  )', 'Parcourt une liste']] },

{ id: 'pro', n: 'Prolog', cat: 'fn', ext: 'pl', ic: '🔮', run: 'srv', j0: ['^Prolog', 69], col: '#e61b23',
  d: 'Programmation logique : tu décris les faits et les règles, l’ordinateur trouve la réponse.',
  lc: ['%'], bc: ['/*', '*/'],
  kw: 'is mod rem not true fail halt dynamic initialization',
  c: { print: 'write|nl|print', if: '->|:-', else: ';', for: 'forall|between', fn: ':-', main: 'main' },
  tpl: String.raw`% Mon premier programme Prolog
% Des FAITS : ce qu'on sait
parent(marie, paul).
parent(paul, lea).

% Une RÈGLE : grand-parent si parent d'un parent
grand_parent(X, Z) :- parent(X, Y), parent(Y, Z).

carre(X, R) :- R is X * X.

main :-
    write('Salut !'), nl,
    ( grand_parent(marie, lea) -> write('Marie est grand-mere de Lea') ; write('non') ), nl,
    forall(between(1, 3, I), (write('Tour '), write(I), nl)),
    carre(5, R), write('5 au carre = '), write(R), nl,
    halt.

:- initialization(main).
`,
  sn: [['fait', 'nom(§).', 'Un fait'], ['regle', 'nom(X) :- §.', 'Une règle'], ['write', 'write(§), nl,', 'Affiche'], ['is', 'R is §', 'Calcule'], ['forall', 'forall(between(1, §, I), (write(I), nl))', 'Boucle'], ['init', ':- initialization(main).', 'Lance main au démarrage']] },

/* ───────────────────────────── CLASSIQUES ───────────────────────────── */
{ id: 'pas', n: 'Pascal', cat: 'old', ext: 'pas', ic: '📐', run: 'srv', j0: ['^Pascal', 67], col: '#2d6da3', ci: 1,
  d: 'Conçu pour enseigner la programmation : très lisible, idéal pour les bases.',
  lc: ['//'], bc: ['{', '}'],
  kw: 'program var const begin end if then else for to downto do while repeat until function procedure type array of record case div mod and or not true false uses writeln write readln read',
  ty: 'integer real string char boolean longint byte',
  c: { print: 'writeln|write', read: 'readln|read', if: 'if|then', else: 'else', for: 'for', while: 'while|repeat|until', fn: 'function|procedure', var: 'var', main: 'begin' },
  tpl: String.raw`program MonPremier;
var                              { déclaration des variables }
  age, i: integer;

function Carre(x: integer): integer;     { fonction }
begin
  Carre := x * x;                { on range le résultat dans le nom }
end;

begin                            { le programme démarre ici }
  age := 17;                     { := range une valeur }
  writeln('Salut !');            { affiche }

  if age >= 18 then              { condition }
    writeln('Majeur')
  else
    writeln('Mineur');

  for i := 1 to 3 do             { boucle }
    writeln('Tour ', i);

  writeln('5 au carre = ', Carre(5));
end.
`,
  sn: [['prog', 'program §;\nvar\n  \nbegin\n  \nend.', 'Squelette'], ['writeln', "writeln('§');", 'Affiche'], ['readln', 'readln(§);', 'Lit une valeur'], ['for', 'for i := 1 to § do\nbegin\n  \nend;', 'Boucle for'], ['while', 'while § do\nbegin\n  \nend;', 'Boucle while'], ['if', 'if § then\nbegin\n  \nend;', 'Condition'], ['function', 'function Nom(x: integer): integer;\nbegin\n  Nom := §;\nend;', 'Fonction']] },

{ id: 'f90', n: 'Fortran', cat: 'old', ext: 'f90', ic: '🔭', run: 'srv', j0: ['^Fortran', 59], col: '#734f96', ci: 1,
  d: 'Le plus vieux langage encore utilisé : calcul scientifique et météo.',
  lc: ['!'],
  kw: 'program end implicit none integer real character logical do if then else elseif endif enddo function subroutine call return contains print write read parameter dimension allocatable result',
  c: { print: 'print|write', read: 'read', if: 'if|then|elseif', else: 'else', for: 'do', fn: 'function|subroutine', var: 'integer|real|character', main: 'program' },
  tpl: String.raw`program salut
  implicit none                  ! oblige à déclarer toutes les variables
  integer :: age, i

  age = 17
  print *, "Salut !"             ! affiche

  if (age >= 18) then            ! condition
    print *, "Majeur"
  else
    print *, "Mineur"
  end if

  do i = 1, 3                    ! boucle
    print *, "Tour", i
  end do

  print *, "5 au carre =", carre(5)

contains
  function carre(x) result(r)    ! fonction
    integer, intent(in) :: x
    integer :: r
    r = x * x
  end function carre
end program salut
`,
  sn: [['print', 'print *, §', 'Affiche'], ['do', 'do i = 1, §\n    \n  end do', 'Boucle do'], ['if', 'if (§) then\n    \n  end if', 'Condition'], ['function', 'function nom(x) result(r)\n    integer, intent(in) :: x\n    integer :: r\n    r = §\n  end function nom', 'Fonction'], ['integer', 'integer :: §', 'Variable entière'], ['real', 'real :: §', 'Variable réelle']] },

{ id: 'cob', n: 'COBOL', cat: 'old', ext: 'cob', ic: '🏦', run: 'srv', j0: ['^COBOL', 77], col: '#005ca9', ci: 1,
  d: 'Le langage des banques : encore des milliards de lignes en service !',
  lc: ['*>'],
  kw: 'IDENTIFICATION DIVISION PROGRAM-ID ENVIRONMENT DATA WORKING-STORAGE SECTION PROCEDURE DISPLAY ACCEPT MOVE TO ADD SUBTRACT MULTIPLY DIVIDE GIVING COMPUTE IF THEN ELSE END-IF PERFORM UNTIL VARYING FROM BY TIMES END-PERFORM STOP RUN PIC VALUE',
  c: { print: 'display', read: 'accept', if: 'if|then|end-if', else: 'else', for: 'perform', var: 'pic|move', main: 'procedure' },
  tpl: String.raw`IDENTIFICATION DIVISION.
PROGRAM-ID. SALUT.

DATA DIVISION.
WORKING-STORAGE SECTION.
01 AGE PIC 99 VALUE 17.          *> variable : 2 chiffres, valeur 17
01 I PIC 9 VALUE 1.
01 CARRE PIC 99.

PROCEDURE DIVISION.
    DISPLAY "Salut !".           *> affiche

    IF AGE >= 18
        DISPLAY "Majeur"
    ELSE
        DISPLAY "Mineur"
    END-IF.

    PERFORM VARYING I FROM 1 BY 1 UNTIL I > 3     *> boucle
        DISPLAY "Tour " I
    END-PERFORM.

    COMPUTE CARRE = 5 * 5.
    DISPLAY "5 au carre = " CARRE.
    STOP RUN.
`,
  sn: [['display', 'DISPLAY "§".', 'Affiche'], ['accept', 'ACCEPT §.', 'Lit une valeur'], ['move', 'MOVE § TO ', 'Range une valeur'], ['compute', 'COMPUTE § = ', 'Calcule'], ['if', 'IF §\n    \nEND-IF.', 'Condition'], ['perform', 'PERFORM VARYING I FROM 1 BY 1 UNTIL I > §\n    \nEND-PERFORM.', 'Boucle'], ['pic', '01 § PIC 99.', 'Déclare une variable']] }
];

/* ---------- Accès rapides ---------- */
const LANG = {}; LANGS.forEach(l => LANG[l.id] = l);
const WEB_IDS = ['html', 'css', 'js'];
const isWeb = id => WEB_IDS.includes(id);
const RUN_LABEL = { web: '▶ Aperçu en direct', algo: '▶ Hors-ligne', py: '▶ Dans le navigateur', js: '▶ Dans le navigateur', srv: '☁ Via serveur' };

/* ---------- Coloration générique ---------- */
function xEsc(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }
function buildHL(L) {
  const P = [], C = [];
  const cm = [];
  (L.lc || []).forEach(x => cm.push(xEsc(x) + '.*'));
  if (L.bc) cm.push(xEsc(L.bc[0]) + '[\\s\\S]*?(?:' + xEsc(L.bc[1]) + '|$)');
  if (cm.length) { P.push('(' + cm.join('|') + ')'); C.push('c'); }
  let st = '"(?:\\\\.|[^"\\\\\\n])*"?|\'(?:\\\\.|[^\'\\\\\\n])*\'?';
  if (L.tq) st = '"""[\\s\\S]*?(?:"""|$)|\'\'\'[\\s\\S]*?(?:\'\'\'|$)|' + st;
  if (L.bt) st += '|`(?:\\\\.|[^`\\\\])*`?';
  P.push('(' + st + ')'); C.push('s');
  P.push('(\\b0[xX][0-9a-fA-F]+\\b|\\b\\d[\\d_]*\\.?\\d*(?:[eE][+-]?\\d+)?\\b)'); C.push('n');
  const B = '(?<![\\p{L}\\d_$])', A = '(?![\\p{L}\\d_])';
  if (L.kw) { P.push(B + '(' + L.kw.split(/\s+/).map(xEsc).join('|') + ')' + A); C.push('k'); }
  if (L.ty) { P.push(B + '(' + L.ty.split(/\s+/).map(xEsc).join('|') + ')' + A); C.push('a'); }
  P.push('([\\p{L}_][\\p{L}\\d_]*(?=\\())'); C.push('f');
  return { rx: new RegExp(P.join('|'), 'gu' + (L.ci ? 'i' : '')), cl: C };
}
function langSyntax(RX, CL) {
  LANGS.forEach(L => { if (isWeb(L.id)) return; const h = buildHL(L); RX[L.id] = h.rx; CL[L.id] = h.cl; });
}

/* ---------- Mode apprentissage générique ---------- */
function explainLang(id, line) {
  const L = LANG[id]; if (!L || !L.c) return [];
  const out = [], t = line.trim();
  if (L.lc && L.lc.some(x => t.startsWith(x))) return ['<b>Commentaire</b> : ' + CONCEPT_COM];
  for (const k of Object.keys(L.c)) {
    if (!CONCEPT[k]) continue;
    let re; try { re = new RegExp('(?<![\\p{L}\\d_])(?:' + L.c[k] + ')(?![\\p{L}\\d_])', 'u' + (L.ci ? 'i' : '')); } catch (e) { continue; }
    const m = re.exec(t);
    if (m) out.push('<b>' + m[0].replace(/</g, '&lt;') + '</b> : ' + CONCEPT[k]);
  }
  return out;
}
const CONCEPT_COM = 'une note pour toi, l’ordinateur l’ignore';

/* ---------- Langage d'un bloc de code (réponses de Xil GPT) ---------- */
const FENCE = { html: 'html', css: 'css', js: 'js', javascript: 'js', typescript: 'ts', ts: 'ts', php: 'php', algo: 'algo', algorithme: 'algo', pseudocode: 'algo', pseudo: 'algo',
  python: 'py', py: 'py', ruby: 'rb', rb: 'rb', lua: 'lua', perl: 'pl', bash: 'sh', sh: 'sh', shell: 'sh', c: 'c', cpp: 'cpp', 'c++': 'cpp', rust: 'rs', rs: 'rs', go: 'go', golang: 'go',
  java: 'java', csharp: 'cs', 'c#': 'cs', cs: 'cs', kotlin: 'kt', kt: 'kt', swift: 'swift', scala: 'scala', sql: 'sql', r: 'r', octave: 'oct', matlab: 'oct',
  haskell: 'hs', hs: 'hs', ocaml: 'ml', ml: 'ml', elixir: 'ex', ex: 'ex', lisp: 'lisp', commonlisp: 'lisp', prolog: 'pro', pascal: 'pas', fortran: 'f90', cobol: 'cob' };
const fenceLang = g => FENCE[(g || '').toLowerCase()] || '';
/* Langages où Entrée doit indenter la ligne suivante */
const INDENT = {
  py: /:\s*$/, algo: /(alors|sinon|faire|r[eé]p[eé]ter|d[eé]but|variables?|constantes?)\s*$/i, lua: /(\bthen|\bdo|\belse|\brepeat|\)\s*)$/,
  rb: /(\bdo(\s*\|[^|]*\|)?|\bthen|\belse|\bbegin|^\s*(def|class|module)\b.*)\s*$/, sh: /(\bthen|\bdo|\belse)\s*$/, pas: /\b(begin|then|do|else|var|repeat)\s*$/i,
  ex: /\bdo\s*$/, hs: /(\bdo|\bwhere|\bof|=)\s*$/, ml: /(\bdo|\bthen|\bbegin|\bwith|=)\s*$/, f90: /(\bthen|^\s*(do|program|function|subroutine)\b.*)\s*$/i,
  pl: /\{\s*$/, sql: /\(\s*$/, lisp: /\(\s*$/
};
/* Langages où l'apostrophe n'est pas un guillemet : pas de fermeture automatique */
const NOQUOTE = new Set(['lisp', 'ml', 'pro', 'hs', 'rs', 'pas', 'algo', 'sql', 'f90', 'cob']);
