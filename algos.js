/* ==========================================================================
   Xil'code — Bibliothèque d'algorithmes (partie 1)
   Chaque algorithme : explication en français + code dans plusieurs langages.
   Les versions "algo" (pseudo-code) s'exécutent directement dans l'appli.
   ========================================================================== */

const ALGO_CATS = [
  { id: 'bases',  n: 'Les bases',            ic: '🌱', d: 'Variables, conditions, boucles' },
  { id: 'search', n: 'Recherche',            ic: '🔎', d: 'Retrouver une valeur dans des données' },
  { id: 'sort',   n: 'Tris',                 ic: '↕️', d: 'Mettre en ordre un tableau' },
  { id: 'math',   n: 'Maths & nombres',      ic: '🔢', d: 'PGCD, nombres premiers, Fibonacci…' },
  { id: 'text',   n: 'Chaînes de caractères', ic: '🔤', d: 'Travailler sur du texte' },
  { id: 'rec',    n: 'Récursivité',          ic: '🪆', d: 'Une fonction qui s’appelle elle-même' },
  { id: 'ds',     n: 'Structures de données', ic: '🧱', d: 'Piles, files, listes, arbres' },
  { id: 'graph',  n: 'Graphes',              ic: '🕸️', d: 'Parcours et plus courts chemins' },
  { id: 'dp',     n: 'Optimisation',         ic: '🧩', d: 'Programmation dynamique, algorithmes gloutons' },
  { id: 'matrix', n: 'Matrices',             ic: '▦', d: 'Tableaux à deux dimensions' }
];
const ALGO_LVL = ['', 'Débutant', 'Intermédiaire', 'Avancé'];
const ALGO_LANGS = ['algo', 'py', 'js', 'c', 'java'];   // ordre d'affichage des onglets de code

const ALGOS = [

/* ───────────────────────────── LES BASES ───────────────────────────── */
{ id: 'somme2', cat: 'bases', n: 'Additionner deux nombres', lvl: 1, cx: '',
  d: 'Le tout premier algorithme : mettre des valeurs dans des variables, calculer, puis afficher le résultat. Toute la programmation repose sur ces trois gestes : stocker, calculer, afficher.',
  code: {
algo: String.raw`Algorithme Somme
Variables
  a, b, s : Entier
Début
  a ← 12
  b ← 30
  s ← a + b
  Écrire("La somme de ", a, " et ", b, " vaut ", s)
Fin
`,
py: String.raw`a = 12
b = 30
s = a + b
print("La somme de", a, "et", b, "vaut", s)
`,
js: String.raw`const a = 12;
const b = 30;
const s = a + b;
console.log("La somme de", a, "et", b, "vaut", s);
`}},

{ id: 'pairimpair', cat: 'bases', n: 'Pair ou impair ?', lvl: 1, cx: '',
  d: 'Un nombre est pair si le reste de sa division par 2 vaut 0. L’opérateur « reste » (MOD en pseudo-code, % en Python et JavaScript) est l’un des outils les plus utilisés en algorithmique.',
  code: {
algo: String.raw`Algorithme PairImpair
Variables
  n : Entier
Début
  Pour n De 1 À 4 Faire
    Si n MOD 2 = 0 Alors
      Écrire(n, " est pair")
    Sinon
      Écrire(n, " est impair")
    FinSi
  FinPour
Fin
`,
py: String.raw`for n in range(1, 5):
    if n % 2 == 0:
        print(n, "est pair")
    else:
        print(n, "est impair")
`,
js: String.raw`for (let n = 1; n <= 4; n++) {
  if (n % 2 === 0) console.log(n, "est pair");
  else console.log(n, "est impair");
}
`}},

{ id: 'max3', cat: 'bases', n: 'Le plus grand de trois nombres', lvl: 1, cx: '',
  d: 'On suppose que le premier nombre est le plus grand, puis on le compare aux suivants : s’il y en a un plus grand, on le retient. C’est exactement le principe de la recherche du maximum dans un tableau.',
  code: {
algo: String.raw`Algorithme Maximum3
Variables
  a, b, c, grand : Entier
Début
  a ← 7
  b ← 19
  c ← 4
  grand ← a
  Si b > grand Alors
    grand ← b
  FinSi
  Si c > grand Alors
    grand ← c
  FinSi
  Écrire("Le plus grand : ", grand)
Fin
`,
py: String.raw`a, b, c = 7, 19, 4
grand = a
if b > grand:
    grand = b
if c > grand:
    grand = c
print("Le plus grand :", grand)
`,
js: String.raw`const a = 7, b = 19, c = 4;
let grand = a;
if (b > grand) grand = b;
if (c > grand) grand = c;
console.log("Le plus grand :", grand);
`}},

{ id: 'table', cat: 'bases', n: 'Table de multiplication', lvl: 1, cx: '',
  d: 'Une boucle « Pour » répète des instructions un nombre de fois connu à l’avance. Ici, i prend les valeurs 1, 2, 3, 4, 5 et on affiche 7 × i à chaque tour.',
  code: {
algo: String.raw`Algorithme TableDe7
Variables
  i : Entier
Début
  Pour i De 1 À 5 Faire
    Écrire("7 x ", i, " = ", 7 * i)
  FinPour
Fin
`,
py: String.raw`for i in range(1, 6):
    print("7 x", i, "=", 7 * i)
`,
js: String.raw`for (let i = 1; i <= 5; i++) {
  console.log("7 x", i, "=", 7 * i);
}
`}},

{ id: 'moyenne', cat: 'bases', n: 'Moyenne d’une liste de notes', lvl: 1, cx: 'O(n)',
  d: 'On parcourt le tableau en additionnant chaque note dans un « accumulateur », puis on divise par le nombre de notes. Le schéma accumulateur + boucle sert pour toutes les sommes, les comptages et les moyennes.',
  code: {
algo: String.raw`Algorithme Moyenne
Variables
  notes : Tableau[1..4] de Entier
  i, somme : Entier
Début
  notes ← [12, 15, 9, 18]
  somme ← 0
  Pour i De 1 À Longueur(notes) Faire
    somme ← somme + notes[i]
  FinPour
  Écrire("Moyenne : ", somme / Longueur(notes))
Fin
`,
py: String.raw`notes = [12, 15, 9, 18]
somme = 0
for note in notes:
    somme = somme + note
print("Moyenne :", somme / len(notes))
`,
js: String.raw`const notes = [12, 15, 9, 18];
let somme = 0;
for (const note of notes) {
  somme = somme + note;
}
console.log("Moyenne :", somme / notes.length);
`}},

{ id: 'echange', cat: 'bases', n: 'Échanger deux variables', lvl: 1, cx: '',
  d: 'Pour échanger a et b, il faut une variable temporaire : sinon la première copie écrase la valeur de l’autre. C’est la brique de base de tous les tris.',
  code: {
algo: String.raw`Algorithme Echange
Variables
  a, b, tmp : Entier
Début
  a ← 3
  b ← 8
  tmp ← a
  a ← b
  b ← tmp
  Écrire("a = ", a, ", b = ", b)
Fin
`,
py: String.raw`a = 3
b = 8
tmp = a
a = b
b = tmp
print(f"a = {a}, b = {b}")
`,
js: String.raw`let a = 3;
let b = 8;
const tmp = a;
a = b;
b = tmp;
console.log("a = " + a + ", b = " + b);
`}},

/* ───────────────────────────── RECHERCHE ───────────────────────────── */
{ id: 'maxtab', cat: 'search', n: 'Maximum d’un tableau', lvl: 1, cx: 'O(n)',
  d: 'On garde en mémoire le meilleur élément vu jusqu’ici (et sa position). Pour chaque case, si elle est plus grande, elle devient la nouvelle meilleure. Il faut regarder TOUTES les cases : c’est un parcours complet.',
  code: {
algo: String.raw`Algorithme MaximumTableau
Variables
  t : Tableau[1..5] de Entier
  i, grand, pos : Entier
Début
  t ← [4, 17, 9, 25, 3]
  grand ← t[1]
  pos ← 1
  Pour i De 2 À 5 Faire
    Si t[i] > grand Alors
      grand ← t[i]
      pos ← i
    FinSi
  FinPour
  Écrire("Maximum : ", grand, " (case ", pos, ")")
Fin
`,
py: String.raw`t = [4, 17, 9, 25, 3]
grand = t[0]
pos = 1
for i in range(1, len(t)):
    if t[i] > grand:
        grand = t[i]
        pos = i + 1
print("Maximum :", grand, "(case", str(pos) + ")")
`,
js: String.raw`const t = [4, 17, 9, 25, 3];
let grand = t[0];
let pos = 1;
for (let i = 1; i < t.length; i++) {
  if (t[i] > grand) {
    grand = t[i];
    pos = i + 1;
  }
}
console.log("Maximum :", grand, "(case " + pos + ")");
`}},

{ id: 'seq', cat: 'search', n: 'Recherche séquentielle', lvl: 1, cx: 'O(n)',
  d: 'On regarde les cases une par une, depuis le début, jusqu’à trouver la valeur. Si on arrive au bout sans succès, elle n’est pas là (ici on renvoie 0). Ça marche sur n’importe quel tableau, trié ou non.',
  code: {
algo: String.raw`Algorithme RechercheSequentielle
Variables
  t : Tableau[1..5] de Entier

Fonction cherche(tab : Tableau de Entier, x : Entier) : Entier
Variables
  i : Entier
Début
  Pour i De 1 À Longueur(tab) Faire
    Si tab[i] = x Alors
      Retourner i
    FinSi
  FinPour
  Retourner 0
FinFonction

Début
  t ← [8, 3, 15, 6, 12]
  Écrire("6 : case ", cherche(t, 6))
  Écrire("7 : case ", cherche(t, 7))
Fin
`,
py: String.raw`def cherche(t, x):
    for i in range(len(t)):
        if t[i] == x:
            return i + 1       # numéro de case (on compte à partir de 1)
    return 0                   # 0 = absent

t = [8, 3, 15, 6, 12]
print("6 : case", cherche(t, 6))
print("7 : case", cherche(t, 7))
`,
js: String.raw`function cherche(t, x) {
  for (let i = 0; i < t.length; i++) {
    if (t[i] === x) return i + 1;   // numéro de case (on compte à partir de 1)
  }
  return 0;                          // 0 = absent
}

const t = [8, 3, 15, 6, 12];
console.log("6 : case", cherche(t, 6));
console.log("7 : case", cherche(t, 7));
`}},

{ id: 'dicho', cat: 'search', n: 'Recherche dichotomique', lvl: 2, cx: 'O(log n)',
  d: 'Sur un tableau TRIÉ, on regarde la case du milieu : si la valeur est plus grande, on garde la moitié droite, sinon la moitié gauche. À chaque tour on élimine la moitié des cases : pour 1 000 000 de cases, 20 comparaisons suffisent !',
  code: {
algo: String.raw`Algorithme Dichotomie
Variables
  t : Tableau[1..10] de Entier

Fonction dicho(tab : Tableau de Entier, x : Entier) : Entier
Variables
  bas, haut, milieu : Entier
Début
  bas ← 1
  haut ← Longueur(tab)
  TantQue bas <= haut Faire
    milieu ← (bas + haut) DIV 2
    Si tab[milieu] = x Alors
      Retourner milieu
    SinonSi tab[milieu] < x Alors
      bas ← milieu + 1
    Sinon
      haut ← milieu - 1
    FinSi
  FinTantQue
  Retourner 0
FinFonction

Début
  t ← [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
  Écrire("23 : case ", dicho(t, 23))
  Écrire("7 : case ", dicho(t, 7))
Fin
`,
py: String.raw`def dicho(t, x):
    bas, haut = 0, len(t) - 1
    while bas <= haut:
        milieu = (bas + haut) // 2
        if t[milieu] == x:
            return milieu + 1
        elif t[milieu] < x:
            bas = milieu + 1
        else:
            haut = milieu - 1
    return 0

t = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print("23 : case", dicho(t, 23))
print("7 : case", dicho(t, 7))
`,
js: String.raw`function dicho(t, x) {
  let bas = 0, haut = t.length - 1;
  while (bas <= haut) {
    const milieu = Math.floor((bas + haut) / 2);
    if (t[milieu] === x) return milieu + 1;
    else if (t[milieu] < x) bas = milieu + 1;
    else haut = milieu - 1;
  }
  return 0;
}

const t = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
console.log("23 : case", dicho(t, 23));
console.log("7 : case", dicho(t, 7));
`,
c: String.raw`#include <stdio.h>

int dicho(int t[], int n, int x) {
    int bas = 0, haut = n - 1;
    while (bas <= haut) {
        int milieu = (bas + haut) / 2;
        if (t[milieu] == x) return milieu + 1;
        else if (t[milieu] < x) bas = milieu + 1;
        else haut = milieu - 1;
    }
    return 0;
}

int main(void) {
    int t[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    printf("23 : case %d\n", dicho(t, 10, 23));
    printf("7 : case %d\n", dicho(t, 10, 7));
    return 0;
}
`}},

/* ───────────────────────────── TRIS ───────────────────────────── */
{ id: 'bulle', cat: 'sort', n: 'Tri à bulles', lvl: 1, cx: 'O(n²)',
  d: 'On compare les cases voisines deux par deux et on les échange si elles sont dans le mauvais ordre. À chaque passage, le plus grand élément « remonte » comme une bulle jusqu’à sa place. Simple à comprendre, mais lent sur de grands tableaux.',
  code: {
algo: String.raw`Algorithme TriBulles
Variables
  t : Tableau[1..5] de Entier
  i, j, tmp, n : Entier
  s : Chaîne
Début
  t ← [5, 2, 9, 1, 7]
  n ← Longueur(t)
  Pour i De 1 À n - 1 Faire
    Pour j De 1 À n - i Faire
      Si t[j] > t[j + 1] Alors
        tmp ← t[j]
        t[j] ← t[j + 1]
        t[j + 1] ← tmp
      FinSi
    FinPour
  FinPour
  s ← ""
  Pour i De 1 À n Faire
    s ← s & t[i] & " "
  FinPour
  Écrire("Trié : ", s)
Fin
`,
py: String.raw`t = [5, 2, 9, 1, 7]
n = len(t)
for i in range(1, n):
    for j in range(n - i):
        if t[j] > t[j + 1]:
            t[j], t[j + 1] = t[j + 1], t[j]
print("Trié :", " ".join(str(x) for x in t))
`,
js: String.raw`const t = [5, 2, 9, 1, 7];
const n = t.length;
for (let i = 1; i < n; i++) {
  for (let j = 0; j < n - i; j++) {
    if (t[j] > t[j + 1]) {
      const tmp = t[j];
      t[j] = t[j + 1];
      t[j + 1] = tmp;
    }
  }
}
console.log("Trié :", t.join(" "));
`,
c: String.raw`#include <stdio.h>

int main(void) {
    int t[] = {5, 2, 9, 1, 7};
    int n = 5;
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < n - i; j++) {
            if (t[j] > t[j + 1]) {
                int tmp = t[j];
                t[j] = t[j + 1];
                t[j + 1] = tmp;
            }
        }
    }
    printf("Trie :");
    for (int i = 0; i < n; i++) printf(" %d", t[i]);
    printf("\n");
    return 0;
}
`,
java: String.raw`public class Main {
    public static void main(String[] args) {
        int[] t = {5, 2, 9, 1, 7};
        int n = t.length;
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < n - i; j++) {
                if (t[j] > t[j + 1]) {
                    int tmp = t[j];
                    t[j] = t[j + 1];
                    t[j + 1] = tmp;
                }
            }
        }
        StringBuilder sb = new StringBuilder("Trie :");
        for (int x : t) sb.append(" ").append(x);
        System.out.println(sb);
    }
}
`}},

{ id: 'selection', cat: 'sort', n: 'Tri par sélection', lvl: 1, cx: 'O(n²)',
  d: 'On cherche le plus petit élément du tableau et on le place en première position, puis le plus petit du reste en deuxième position, etc. Le début du tableau est ainsi construit petit à petit, déjà trié.',
  code: {
algo: String.raw`Algorithme TriSelection
Variables
  t : Tableau[1..5] de Entier
  i, j, imin, tmp, n : Entier
  s : Chaîne
Début
  t ← [64, 25, 12, 22, 11]
  n ← Longueur(t)
  Pour i De 1 À n - 1 Faire
    imin ← i
    Pour j De i + 1 À n Faire
      Si t[j] < t[imin] Alors
        imin ← j
      FinSi
    FinPour
    tmp ← t[i]
    t[i] ← t[imin]
    t[imin] ← tmp
  FinPour
  s ← ""
  Pour i De 1 À n Faire
    s ← s & t[i] & " "
  FinPour
  Écrire("Trié : ", s)
Fin
`,
py: String.raw`t = [64, 25, 12, 22, 11]
n = len(t)
for i in range(n - 1):
    imin = i
    for j in range(i + 1, n):
        if t[j] < t[imin]:
            imin = j
    t[i], t[imin] = t[imin], t[i]
print("Trié :", " ".join(str(x) for x in t))
`,
js: String.raw`const t = [64, 25, 12, 22, 11];
const n = t.length;
for (let i = 0; i < n - 1; i++) {
  let imin = i;
  for (let j = i + 1; j < n; j++) {
    if (t[j] < t[imin]) imin = j;
  }
  [t[i], t[imin]] = [t[imin], t[i]];
}
console.log("Trié :", t.join(" "));
`}},

{ id: 'insertion', cat: 'sort', n: 'Tri par insertion', lvl: 1, cx: 'O(n²)',
  d: 'C’est comme trier des cartes dans sa main : on prend la carte suivante et on la glisse à la bonne place parmi celles déjà triées, en décalant les plus grandes vers la droite. Très efficace sur les petits tableaux ou déjà presque triés.',
  code: {
algo: String.raw`Algorithme TriInsertion
Variables
  t : Tableau[1..5] de Entier
  i, j, cle, n : Entier
  s : Chaîne
Début
  t ← [12, 11, 13, 5, 6]
  n ← Longueur(t)
  Pour i De 2 À n Faire
    cle ← t[i]
    j ← i - 1
    TantQue j >= 1 ET t[j] > cle Faire
      t[j + 1] ← t[j]
      j ← j - 1
    FinTantQue
    t[j + 1] ← cle
  FinPour
  s ← ""
  Pour i De 1 À n Faire
    s ← s & t[i] & " "
  FinPour
  Écrire("Trié : ", s)
Fin
`,
py: String.raw`t = [12, 11, 13, 5, 6]
for i in range(1, len(t)):
    cle = t[i]
    j = i - 1
    while j >= 0 and t[j] > cle:
        t[j + 1] = t[j]
        j -= 1
    t[j + 1] = cle
print("Trié :", " ".join(str(x) for x in t))
`,
js: String.raw`const t = [12, 11, 13, 5, 6];
for (let i = 1; i < t.length; i++) {
  const cle = t[i];
  let j = i - 1;
  while (j >= 0 && t[j] > cle) {
    t[j + 1] = t[j];
    j--;
  }
  t[j + 1] = cle;
}
console.log("Trié :", t.join(" "));
`}},

{ id: 'fusion', cat: 'sort', n: 'Tri fusion', lvl: 3, cx: 'O(n log n)',
  d: '« Diviser pour régner » : on coupe le tableau en deux moitiés, on trie chaque moitié (récursivement), puis on fusionne les deux moitiés triées en prenant toujours le plus petit élément de tête. Très rapide et régulier, mais il demande un tableau auxiliaire.',
  code: {
algo: String.raw`Algorithme TriFusion
Variables
  t, aux : Tableau[1..8] de Entier
  i : Entier
  s : Chaîne

Procédure fusionner(g : Entier, m : Entier, d : Entier)
Variables
  i, j, k : Entier
Début
  i ← g
  j ← m + 1
  Pour k De g À d Faire
    Si i <= m ET (j > d OU t[i] <= t[j]) Alors
      aux[k] ← t[i]
      i ← i + 1
    Sinon
      aux[k] ← t[j]
      j ← j + 1
    FinSi
  FinPour
  Pour k De g À d Faire
    t[k] ← aux[k]
  FinPour
FinProcédure

Procédure trier(g : Entier, d : Entier)
Variables
  m : Entier
Début
  Si g < d Alors
    m ← (g + d) DIV 2
    trier(g, m)
    trier(m + 1, d)
    fusionner(g, m, d)
  FinSi
FinProcédure

Début
  t ← [38, 27, 43, 3, 9, 82, 10, 5]
  trier(1, 8)
  s ← ""
  Pour i De 1 À 8 Faire
    s ← s & t[i] & " "
  FinPour
  Écrire("Trié : ", s)
Fin
`,
py: String.raw`def tri_fusion(t):
    if len(t) <= 1:
        return t
    milieu = len(t) // 2
    gauche = tri_fusion(t[:milieu])
    droite = tri_fusion(t[milieu:])
    # fusion : on prend toujours le plus petit élément de tête
    res = []
    i = j = 0
    while i < len(gauche) and j < len(droite):
        if gauche[i] <= droite[j]:
            res.append(gauche[i])
            i += 1
        else:
            res.append(droite[j])
            j += 1
    return res + gauche[i:] + droite[j:]

t = [38, 27, 43, 3, 9, 82, 10, 5]
print("Trié :", " ".join(str(x) for x in tri_fusion(t)))
`,
js: String.raw`function triFusion(t) {
  if (t.length <= 1) return t;
  const milieu = Math.floor(t.length / 2);
  const gauche = triFusion(t.slice(0, milieu));
  const droite = triFusion(t.slice(milieu));
  // fusion : on prend toujours le plus petit élément de tête
  const res = [];
  let i = 0, j = 0;
  while (i < gauche.length && j < droite.length) {
    if (gauche[i] <= droite[j]) res.push(gauche[i++]);
    else res.push(droite[j++]);
  }
  return res.concat(gauche.slice(i), droite.slice(j));
}

const t = [38, 27, 43, 3, 9, 82, 10, 5];
console.log("Trié :", triFusion(t).join(" "));
`}},

{ id: 'rapide', cat: 'sort', n: 'Tri rapide (Quicksort)', lvl: 3, cx: 'O(n log n)',
  d: 'On choisit un « pivot », on place à gauche tout ce qui est plus petit et à droite tout ce qui est plus grand, puis on recommence sur chaque côté. En pratique, c’est l’un des tris les plus rapides, et il trie « sur place » sans tableau auxiliaire.',
  code: {
algo: String.raw`Algorithme TriRapide
Variables
  t : Tableau[1..7] de Entier
  i : Entier
  s : Chaîne

Fonction partition(bas : Entier, haut : Entier) : Entier
Variables
  pivot, i, j, tmp : Entier
Début
  pivot ← t[haut]
  i ← bas - 1
  Pour j De bas À haut - 1 Faire
    Si t[j] <= pivot Alors
      i ← i + 1
      tmp ← t[i]
      t[i] ← t[j]
      t[j] ← tmp
    FinSi
  FinPour
  tmp ← t[i + 1]
  t[i + 1] ← t[haut]
  t[haut] ← tmp
  Retourner i + 1
FinFonction

Procédure triRapide(bas : Entier, haut : Entier)
Variables
  p : Entier
Début
  Si bas < haut Alors
    p ← partition(bas, haut)
    triRapide(bas, p - 1)
    triRapide(p + 1, haut)
  FinSi
FinProcédure

Début
  t ← [10, 7, 8, 9, 1, 5, 3]
  triRapide(1, 7)
  s ← ""
  Pour i De 1 À 7 Faire
    s ← s & t[i] & " "
  FinPour
  Écrire("Trié : ", s)
Fin
`,
py: String.raw`def tri_rapide(t):
    if len(t) <= 1:
        return t
    pivot = t[-1]
    petits = [x for x in t[:-1] if x <= pivot]
    grands = [x for x in t[:-1] if x > pivot]
    return tri_rapide(petits) + [pivot] + tri_rapide(grands)

t = [10, 7, 8, 9, 1, 5, 3]
print("Trié :", " ".join(str(x) for x in tri_rapide(t)))
`,
js: String.raw`function triRapide(t) {
  if (t.length <= 1) return t;
  const pivot = t[t.length - 1];
  const reste = t.slice(0, -1);
  const petits = reste.filter(x => x <= pivot);
  const grands = reste.filter(x => x > pivot);
  return [...triRapide(petits), pivot, ...triRapide(grands)];
}

const t = [10, 7, 8, 9, 1, 5, 3];
console.log("Trié :", triRapide(t).join(" "));
`}},

/* ───────────────────────────── MATHS & NOMBRES ───────────────────────────── */
{ id: 'factorielle', cat: 'math', n: 'Factorielle (avec une boucle)', lvl: 1, cx: 'O(n)',
  d: 'n! = 1 × 2 × 3 × … × n. On part de 1 et on multiplie par chaque entier de 2 à n. Utile pour compter les façons d’ordonner des objets (5 livres → 120 rangements).',
  code: {
algo: String.raw`Algorithme Factorielle
Variables
  n, i, f : Entier
Début
  n ← 5
  f ← 1
  Pour i De 2 À n Faire
    f ← f * i
  FinPour
  Écrire(n, "! = ", f)
Fin
`,
py: String.raw`n = 5
f = 1
for i in range(2, n + 1):
    f = f * i
print(f"{n}! = {f}")
`,
js: String.raw`const n = 5;
let f = 1;
for (let i = 2; i <= n; i++) {
  f = f * i;
}
console.log(n + "! = " + f);
`,
c: String.raw`#include <stdio.h>

int main(void) {
    int n = 5, f = 1;
    for (int i = 2; i <= n; i++) {
        f = f * i;
    }
    printf("%d! = %d\n", n, f);
    return 0;
}
`}},

{ id: 'pgcd', cat: 'math', n: 'PGCD (algorithme d’Euclide)', lvl: 2, cx: 'O(log n)',
  d: 'Le plus grand commun diviseur de a et b ne change pas si on remplace (a, b) par (b, reste de a ÷ b). On répète jusqu’à obtenir un reste nul : le dernier diviseur est le PGCD. Cet algorithme date de l’Antiquité grecque (vers 300 av. J.-C.) !',
  code: {
algo: String.raw`Algorithme PGCD
Fonction pgcd(a : Entier, b : Entier) : Entier
Variables
  r : Entier
Début
  TantQue b <> 0 Faire
    r ← a MOD b
    a ← b
    b ← r
  FinTantQue
  Retourner a
FinFonction

Début
  Écrire("PGCD(48, 18) = ", pgcd(48, 18))
  Écrire("PGCD(35, 64) = ", pgcd(35, 64))
Fin
`,
py: String.raw`def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print("PGCD(48, 18) =", pgcd(48, 18))
print("PGCD(35, 64) =", pgcd(35, 64))
`,
js: String.raw`function pgcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

console.log("PGCD(48, 18) =", pgcd(48, 18));
console.log("PGCD(35, 64) =", pgcd(35, 64));
`,
c: String.raw`#include <stdio.h>

int pgcd(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main(void) {
    printf("PGCD(48, 18) = %d\n", pgcd(48, 18));
    printf("PGCD(35, 64) = %d\n", pgcd(35, 64));
    return 0;
}
`,
java: String.raw`public class Main {
    static int pgcd(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static void main(String[] args) {
        System.out.println("PGCD(48, 18) = " + pgcd(48, 18));
        System.out.println("PGCD(35, 64) = " + pgcd(35, 64));
    }
}
`}},

{ id: 'premier', cat: 'math', n: 'Nombre premier (test)', lvl: 2, cx: 'O(√n)',
  d: 'Un nombre est premier s’il n’a aucun diviseur autre que 1 et lui-même. Astuce : inutile de tester les diviseurs au-delà de √n, car si n a un diviseur plus grand, il en a forcément un plus petit.',
  code: {
algo: String.raw`Algorithme NombresPremiers
Variables
  n : Entier
  s : Chaîne

Fonction estPremier(n : Entier) : Booléen
Variables
  d : Entier
Début
  Si n < 2 Alors
    Retourner Faux
  FinSi
  d ← 2
  TantQue d * d <= n Faire
    Si n MOD d = 0 Alors
      Retourner Faux
    FinSi
    d ← d + 1
  FinTantQue
  Retourner Vrai
FinFonction

Début
  s ← ""
  Pour n De 2 À 20 Faire
    Si estPremier(n) Alors
      s ← s & n & " "
    FinSi
  FinPour
  Écrire("Premiers : ", s)
Fin
`,
py: String.raw`def est_premier(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

premiers = [n for n in range(2, 21) if est_premier(n)]
print("Premiers :", " ".join(str(x) for x in premiers))
`,
js: String.raw`function estPremier(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

const premiers = [];
for (let n = 2; n <= 20; n++) {
  if (estPremier(n)) premiers.push(n);
}
console.log("Premiers :", premiers.join(" "));
`,
c: String.raw`#include <stdio.h>

int estPremier(int n) {
    if (n < 2) return 0;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return 0;
    }
    return 1;
}

int main(void) {
    printf("Premiers :");
    for (int n = 2; n <= 20; n++) {
        if (estPremier(n)) printf(" %d", n);
    }
    printf("\n");
    return 0;
}
`}},

{ id: 'crible', cat: 'math', n: 'Crible d’Ératosthène', lvl: 2, cx: 'O(n log log n)',
  d: 'Pour trouver tous les nombres premiers jusqu’à N : on écrit tous les nombres, puis pour chaque nombre premier trouvé on « raye » tous ses multiples. Ce qui reste non rayé est premier. Inventé il y a plus de 2 000 ans, et encore très utilisé.',
  code: {
algo: String.raw`Algorithme Crible
Variables
  p : Tableau[2..30] de Booléen
  i, j : Entier
  s : Chaîne
Début
  Pour i De 2 À 30 Faire
    p[i] ← Vrai
  FinPour
  s ← ""
  Pour i De 2 À 30 Faire
    Si p[i] Alors
      s ← s & i & " "
      Pour j De i * i À 30 Pas i Faire
        p[j] ← Faux
      FinPour
    FinSi
  FinPour
  Écrire("Premiers : ", s)
Fin
`,
py: String.raw`N = 30
p = [True] * (N + 1)
premiers = []
for i in range(2, N + 1):
    if p[i]:
        premiers.append(i)
        for j in range(i * i, N + 1, i):
            p[j] = False
print("Premiers :", " ".join(str(x) for x in premiers))
`,
js: String.raw`const N = 30;
const p = new Array(N + 1).fill(true);
const premiers = [];
for (let i = 2; i <= N; i++) {
  if (p[i]) {
    premiers.push(i);
    for (let j = i * i; j <= N; j += i) p[j] = false;
  }
}
console.log("Premiers :", premiers.join(" "));
`}},

{ id: 'fibo', cat: 'math', n: 'Suite de Fibonacci', lvl: 1, cx: 'O(n)',
  d: 'Chaque terme est la somme des deux précédents : 0, 1, 1, 2, 3, 5, 8… Cette suite apparaît dans la nature (spirales de tournesol, coquillages). Ici on la calcule avec une boucle et deux variables qui « glissent ».',
  code: {
algo: String.raw`Algorithme Fibonacci
Variables
  a, b, c, i : Entier
  s : Chaîne
Début
  a ← 0
  b ← 1
  s ← ""
  Pour i De 1 À 10 Faire
    s ← s & a & " "
    c ← a + b
    a ← b
    b ← c
  FinPour
  Écrire("Fibonacci : ", s)
Fin
`,
py: String.raw`a, b = 0, 1
termes = []
for i in range(10):
    termes.append(a)
    a, b = b, a + b
print("Fibonacci :", " ".join(str(x) for x in termes))
`,
js: String.raw`let a = 0, b = 1;
const termes = [];
for (let i = 0; i < 10; i++) {
  termes.push(a);
  [a, b] = [b, a + b];
}
console.log("Fibonacci :", termes.join(" "));
`,
c: String.raw`#include <stdio.h>

int main(void) {
    int a = 0, b = 1;
    printf("Fibonacci :");
    for (int i = 0; i < 10; i++) {
        printf(" %d", a);
        int c = a + b;
        a = b;
        b = c;
    }
    printf("\n");
    return 0;
}
`}},

{ id: 'puissance', cat: 'math', n: 'Puissance rapide', lvl: 3, cx: 'O(log n)',
  d: 'Pour calculer x^n sans faire n multiplications : on regarde n en binaire. À chaque tour on met x au carré et on divise n par 2 ; quand n est impair, on multiplie le résultat par x. 3^13 ne demande plus que 4 tours au lieu de 13.',
  code: {
algo: String.raw`Algorithme PuissanceRapide
Fonction puissance(x : Entier, n : Entier) : Entier
Variables
  r : Entier
Début
  r ← 1
  TantQue n > 0 Faire
    Si n MOD 2 = 1 Alors
      r ← r * x
    FinSi
    x ← x * x
    n ← n DIV 2
  FinTantQue
  Retourner r
FinFonction

Début
  Écrire("3 puissance 13 = ", puissance(3, 13))
Fin
`,
py: String.raw`def puissance(x, n):
    r = 1
    while n > 0:
        if n % 2 == 1:
            r = r * x
        x = x * x
        n = n // 2
    return r

print("3 puissance 13 =", puissance(3, 13))
`,
js: String.raw`function puissance(x, n) {
  let r = 1;
  while (n > 0) {
    if (n % 2 === 1) r = r * x;
    x = x * x;
    n = Math.floor(n / 2);
  }
  return r;
}

console.log("3 puissance 13 =", puissance(3, 13));
`}},

{ id: 'binaire', cat: 'math', n: 'Convertir en binaire', lvl: 2, cx: 'O(log n)',
  d: 'Pour écrire n en base 2 : on divise n par 2 en notant chaque reste (0 ou 1), jusqu’à arriver à 0. Les restes lus de bas en haut donnent le nombre binaire. C’est la façon dont un ordinateur représente les nombres.',
  code: {
algo: String.raw`Algorithme Binaire
Variables
  n : Entier
  s : Chaîne
Début
  n ← 37
  s ← ""
  TantQue n > 0 Faire
    s ← (n MOD 2) & s
    n ← n DIV 2
  FinTantQue
  Écrire("37 en binaire : ", s)
Fin
`,
py: String.raw`n = 37
s = ""
while n > 0:
    s = str(n % 2) + s
    n = n // 2
print("37 en binaire :", s)
`,
js: String.raw`let n = 37;
let s = "";
while (n > 0) {
  s = (n % 2) + s;
  n = Math.floor(n / 2);
}
console.log("37 en binaire :", s);
`}}

];
