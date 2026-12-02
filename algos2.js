/* ==========================================================================
   Xil'code — Bibliothèque d'algorithmes (partie 2)
   Chaînes, récursivité, structures de données, graphes, optimisation, matrices
   ========================================================================== */

ALGOS.push(

/* ───────────────────────────── CHAÎNES ───────────────────────────── */
{ id: 'palindrome', cat: 'text', n: 'Palindrome', lvl: 1, cx: 'O(n)',
  d: 'Un palindrome se lit pareil dans les deux sens (« radar », « kayak »). On compare la première lettre avec la dernière, la deuxième avec l’avant-dernière, etc. Dès qu’une paire diffère, ce n’est pas un palindrome.',
  code: {
algo: String.raw`Algorithme Palindrome
Variables
  mots : Tableau[1..3] de Chaîne
  k : Entier

Fonction estPalindrome(mot : Chaîne) : Booléen
Variables
  i, n : Entier
Début
  n ← Longueur(mot)
  Pour i De 1 À n DIV 2 Faire
    Si mot[i] <> mot[n - i + 1] Alors
      Retourner Faux
    FinSi
  FinPour
  Retourner Vrai
FinFonction

Début
  mots ← ["radar", "bonjour", "kayak"]
  Pour k De 1 À 3 Faire
    Si estPalindrome(mots[k]) Alors
      Écrire(mots[k], " : oui")
    Sinon
      Écrire(mots[k], " : non")
    FinSi
  FinPour
Fin
`,
py: String.raw`def est_palindrome(mot):
    n = len(mot)
    for i in range(n // 2):
        if mot[i] != mot[n - 1 - i]:
            return False
    return True

for mot in ["radar", "bonjour", "kayak"]:
    print(mot, ": oui" if est_palindrome(mot) else ": non")
`,
js: String.raw`function estPalindrome(mot) {
  const n = mot.length;
  for (let i = 0; i < Math.floor(n / 2); i++) {
    if (mot[i] !== mot[n - 1 - i]) return false;
  }
  return true;
}

for (const mot of ["radar", "bonjour", "kayak"]) {
  console.log(mot, estPalindrome(mot) ? ": oui" : ": non");
}
`}},

{ id: 'voyelles', cat: 'text', n: 'Compter les voyelles', lvl: 1, cx: 'O(n)',
  d: 'On parcourt le texte lettre par lettre et on ajoute 1 à un compteur à chaque voyelle. On passe d’abord le texte en minuscules pour ne pas avoir à tester « A » ET « a ».',
  code: {
algo: String.raw`Algorithme Voyelles
Variables
  mot : Chaîne
  i, nb : Entier
Début
  mot ← Minuscule("Algorithmique")
  nb ← 0
  Pour i De 1 À Longueur(mot) Faire
    Si Position("aeiouy", mot[i]) > 0 Alors
      nb ← nb + 1
    FinSi
  FinPour
  Écrire("Voyelles : ", nb)
Fin
`,
py: String.raw`mot = "Algorithmique".lower()
nb = 0
for lettre in mot:
    if lettre in "aeiouy":
        nb += 1
print("Voyelles :", nb)
`,
js: String.raw`const mot = "Algorithmique".toLowerCase();
let nb = 0;
for (const lettre of mot) {
  if ("aeiouy".includes(lettre)) nb++;
}
console.log("Voyelles :", nb);
`}},

{ id: 'inverser', cat: 'text', n: 'Inverser un texte', lvl: 1, cx: 'O(n)',
  d: 'On parcourt le mot de la dernière lettre à la première et on les colle les unes après les autres dans un nouveau texte. Une boucle qui compte « à l’envers » (pas de -1) fait tout le travail.',
  code: {
algo: String.raw`Algorithme Inverser
Variables
  mot, r : Chaîne
  i : Entier
Début
  mot ← "bonjour"
  r ← ""
  Pour i De Longueur(mot) À 1 Pas -1 Faire
    r ← r & mot[i]
  FinPour
  Écrire(mot, " → ", r)
Fin
`,
py: String.raw`mot = "bonjour"
r = ""
for i in range(len(mot) - 1, -1, -1):
    r = r + mot[i]
print(mot, "→", r)
`,
js: String.raw`const mot = "bonjour";
let r = "";
for (let i = mot.length - 1; i >= 0; i--) {
  r = r + mot[i];
}
console.log(mot, "→", r);
`}},

{ id: 'anagramme', cat: 'text', n: 'Anagrammes', lvl: 2, cx: 'O(n)',
  d: 'Deux mots sont des anagrammes s’ils ont exactement les mêmes lettres (« chien » et « niche »). On compte les lettres du premier (+1) et on retire celles du second (−1) dans un tableau de 26 cases : si tout revient à 0, ce sont des anagrammes.',
  code: {
algo: String.raw`Algorithme Anagrammes
Fonction anagrammes(a : Chaîne, b : Chaîne) : Booléen
Variables
  compte : Tableau[0..25] de Entier
  i : Entier
Début
  Si Longueur(a) <> Longueur(b) Alors
    Retourner Faux
  FinSi
  Pour i De 1 À Longueur(a) Faire
    compte[Code(a[i]) - 97] ← compte[Code(a[i]) - 97] + 1
    compte[Code(b[i]) - 97] ← compte[Code(b[i]) - 97] - 1
  FinPour
  Pour i De 0 À 25 Faire
    Si compte[i] <> 0 Alors
      Retourner Faux
    FinSi
  FinPour
  Retourner Vrai
FinFonction

Début
  Écrire("chien / niche : ", anagrammes("chien", "niche"))
  Écrire("chat / chats : ", anagrammes("chat", "chats"))
Fin
`,
py: String.raw`def anagrammes(a, b):
    if len(a) != len(b):
        return False
    compte = [0] * 26
    for i in range(len(a)):
        compte[ord(a[i]) - 97] += 1
        compte[ord(b[i]) - 97] -= 1
    return all(c == 0 for c in compte)

def vrai_faux(x):
    return "Vrai" if x else "Faux"

print("chien / niche :", vrai_faux(anagrammes("chien", "niche")))
print("chat / chats :", vrai_faux(anagrammes("chat", "chats")))
`,
js: String.raw`function anagrammes(a, b) {
  if (a.length !== b.length) return false;
  const compte = new Array(26).fill(0);
  for (let i = 0; i < a.length; i++) {
    compte[a.charCodeAt(i) - 97]++;
    compte[b.charCodeAt(i) - 97]--;
  }
  return compte.every(c => c === 0);
}

const vraiFaux = x => (x ? "Vrai" : "Faux");
console.log("chien / niche :", vraiFaux(anagrammes("chien", "niche")));
console.log("chat / chats :", vraiFaux(anagrammes("chat", "chats")));
`}},

{ id: 'cesar', cat: 'text', n: 'Chiffre de César', lvl: 2, cx: 'O(n)',
  d: 'Jules César cachait ses messages en décalant chaque lettre de 3 rangs dans l’alphabet (a→d, b→e…). On convertit la lettre en nombre (a=0 … z=25), on ajoute le décalage, on reprend le MOD 26 pour « faire le tour », puis on reconvertit en lettre. Décoder = décaler de 26 − 3 = 23.',
  code: {
algo: String.raw`Algorithme Cesar
Fonction cesar(texte : Chaîne, decalage : Entier) : Chaîne
Variables
  i, c : Entier
  r : Chaîne
Début
  r ← ""
  Pour i De 1 À Longueur(texte) Faire
    c ← Code(texte[i]) - 97
    c ← (c + decalage) MOD 26
    r ← r & Car(c + 97)
  FinPour
  Retourner r
FinFonction

Début
  Écrire("Codé : ", cesar("bonjour", 3))
  Écrire("Décodé : ", cesar("erqmrxu", 23))
Fin
`,
py: String.raw`def cesar(texte, decalage):
    r = ""
    for lettre in texte:
        c = ord(lettre) - 97
        c = (c + decalage) % 26
        r = r + chr(c + 97)
    return r

print("Codé :", cesar("bonjour", 3))
print("Décodé :", cesar("erqmrxu", 23))
`,
js: String.raw`function cesar(texte, decalage) {
  let r = "";
  for (const lettre of texte) {
    let c = lettre.charCodeAt(0) - 97;
    c = (c + decalage) % 26;
    r = r + String.fromCharCode(c + 97);
  }
  return r;
}

console.log("Codé :", cesar("bonjour", 3));
console.log("Décodé :", cesar("erqmrxu", 23));
`}},

/* ───────────────────────────── RÉCURSIVITÉ ───────────────────────────── */
{ id: 'factrec', cat: 'rec', n: 'Factorielle récursive', lvl: 2, cx: 'O(n)',
  d: 'Une fonction récursive s’appelle elle-même sur un problème plus petit. Il faut TOUJOURS un cas de base qui s’arrête (ici n ≤ 1 → 1), sinon elle ne s’arrête jamais. n! = n × (n−1)!',
  code: {
algo: String.raw`Algorithme FactorielleRecursive
Fonction fact(n : Entier) : Entier
Début
  Si n <= 1 Alors
    Retourner 1
  FinSi
  Retourner n * fact(n - 1)
FinFonction

Début
  Écrire("6! = ", fact(6))
Fin
`,
py: String.raw`def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print("6! =", fact(6))
`,
js: String.raw`function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}

console.log("6! =", fact(6));
`,
c: String.raw`#include <stdio.h>

int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main(void) {
    printf("6! = %d\n", fact(6));
    return 0;
}
`}},

{ id: 'fibrec', cat: 'rec', n: 'Fibonacci récursif', lvl: 2, cx: 'O(2ⁿ)',
  d: 'Très fidèle à la définition (fib(n) = fib(n−1) + fib(n−2)), mais LENT : le même calcul est refait des milliers de fois. Essaie fib(40) pour le constater, puis regarde la version avec mémoire dans « Optimisation ».',
  code: {
algo: String.raw`Algorithme FibonacciRecursif
Fonction fib(n : Entier) : Entier
Début
  Si n < 2 Alors
    Retourner n
  FinSi
  Retourner fib(n - 1) + fib(n - 2)
FinFonction

Début
  Écrire("fib(10) = ", fib(10))
Fin
`,
py: String.raw`def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print("fib(10) =", fib(10))
`,
js: String.raw`function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}

console.log("fib(10) =", fib(10));
`}},

{ id: 'hanoi', cat: 'rec', n: 'Tours de Hanoï', lvl: 2, cx: 'O(2ⁿ)',
  d: 'Déplacer n disques du piquet de départ à l’arrivée : (1) on déplace les n−1 disques du dessus vers le piquet auxiliaire, (2) on déplace le plus grand disque, (3) on remet les n−1 disques par-dessus. Un casse-tête qui se résout en quelques lignes grâce à la récursivité.',
  code: {
algo: String.raw`Algorithme Hanoi
Procédure hanoi(n : Entier, depart : Chaîne, arrivee : Chaîne, aux : Chaîne)
Début
  Si n > 0 Alors
    hanoi(n - 1, depart, aux, arrivee)
    Écrire("Disque ", n, " : ", depart, " → ", arrivee)
    hanoi(n - 1, aux, arrivee, depart)
  FinSi
FinProcédure

Début
  hanoi(3, "A", "C", "B")
Fin
`,
py: String.raw`def hanoi(n, depart, arrivee, aux):
    if n > 0:
        hanoi(n - 1, depart, aux, arrivee)
        print("Disque", n, ":", depart, "→", arrivee)
        hanoi(n - 1, aux, arrivee, depart)

hanoi(3, "A", "C", "B")
`,
js: String.raw`function hanoi(n, depart, arrivee, aux) {
  if (n > 0) {
    hanoi(n - 1, depart, aux, arrivee);
    console.log("Disque", n, ":", depart, "→", arrivee);
    hanoi(n - 1, aux, arrivee, depart);
  }
}

hanoi(3, "A", "C", "B");
`}},

{ id: 'sommechiffres', cat: 'rec', n: 'Somme des chiffres', lvl: 1, cx: 'O(log n)',
  d: 'La somme des chiffres de 4825, c’est son dernier chiffre (4825 MOD 10 = 5) plus la somme des chiffres de ce qui reste (4825 DIV 10 = 482). On s’arrête quand il ne reste plus rien (0).',
  code: {
algo: String.raw`Algorithme SommeChiffres
Fonction sommeChiffres(n : Entier) : Entier
Début
  Si n = 0 Alors
    Retourner 0
  FinSi
  Retourner (n MOD 10) + sommeChiffres(n DIV 10)
FinFonction

Début
  Écrire("Somme des chiffres de 4825 : ", sommeChiffres(4825))
Fin
`,
py: String.raw`def somme_chiffres(n):
    if n == 0:
        return 0
    return (n % 10) + somme_chiffres(n // 10)

print("Somme des chiffres de 4825 :", somme_chiffres(4825))
`,
js: String.raw`function sommeChiffres(n) {
  if (n === 0) return 0;
  return (n % 10) + sommeChiffres(Math.floor(n / 10));
}

console.log("Somme des chiffres de 4825 :", sommeChiffres(4825));
`}},

/* ───────────────────────── STRUCTURES DE DONNÉES ───────────────────────── */
{ id: 'pile', cat: 'ds', n: 'Pile (LIFO)', lvl: 2, cx: 'O(1)',
  d: 'Une pile, c’est comme une pile d’assiettes : on ne peut poser et reprendre que SUR LE DESSUS. Le dernier arrivé est le premier sorti (LIFO). C’est ce qui fait fonctionner le bouton « Annuler » et les appels de fonctions.',
  code: {
algo: String.raw`Algorithme Pile
Constantes
  MAX = 10
Variables
  pile : Tableau[1..MAX] de Entier
  sommet : Entier

Procédure empiler(x : Entier)
Début
  sommet ← sommet + 1
  pile[sommet] ← x
FinProcédure

Fonction depiler() : Entier
Variables
  x : Entier
Début
  x ← pile[sommet]
  sommet ← sommet - 1
  Retourner x
FinFonction

Début
  sommet ← 0
  empiler(10)
  empiler(20)
  empiler(30)
  Écrire(depiler())
  Écrire(depiler())
  Écrire(depiler())
Fin
`,
py: String.raw`class Pile:
    def __init__(self):
        self.elements = []

    def empiler(self, x):
        self.elements.append(x)

    def depiler(self):
        return self.elements.pop()

pile = Pile()
pile.empiler(10)
pile.empiler(20)
pile.empiler(30)
print(pile.depiler())
print(pile.depiler())
print(pile.depiler())
`,
js: String.raw`class Pile {
  constructor() { this.elements = []; }
  empiler(x) { this.elements.push(x); }
  depiler() { return this.elements.pop(); }
}

const pile = new Pile();
pile.empiler(10);
pile.empiler(20);
pile.empiler(30);
console.log(pile.depiler());
console.log(pile.depiler());
console.log(pile.depiler());
`}},

{ id: 'file', cat: 'ds', n: 'File (FIFO)', lvl: 2, cx: 'O(1)',
  d: 'Une file, c’est la queue devant une boulangerie : le premier arrivé est le premier servi (FIFO). On ajoute à la fin, on retire au début. Elle sert pour les imprimantes, les messages, et pour le parcours en largeur des graphes.',
  code: {
algo: String.raw`Algorithme File
Constantes
  MAX = 10
Variables
  file : Tableau[1..MAX] de Entier
  tete, queue : Entier

Procédure enfiler(x : Entier)
Début
  queue ← queue + 1
  file[queue] ← x
FinProcédure

Fonction defiler() : Entier
Variables
  x : Entier
Début
  x ← file[tete]
  tete ← tete + 1
  Retourner x
FinFonction

Début
  tete ← 1
  queue ← 0
  enfiler(10)
  enfiler(20)
  enfiler(30)
  Écrire(defiler())
  Écrire(defiler())
  Écrire(defiler())
Fin
`,
py: String.raw`from collections import deque

file = deque()
file.append(10)      # enfiler
file.append(20)
file.append(30)
print(file.popleft())   # défiler
print(file.popleft())
print(file.popleft())
`,
js: String.raw`const file = [];
file.push(10);       // enfiler
file.push(20);
file.push(30);
console.log(file.shift());   // défiler
console.log(file.shift());
console.log(file.shift());
`}},

{ id: 'liste', cat: 'ds', n: 'Liste chaînée', lvl: 3, cx: 'O(n)',
  d: 'Au lieu d’un tableau, chaque élément (« nœud ») contient sa valeur ET un lien vers le nœud suivant. Insérer au début est instantané, mais pour retrouver un élément il faut suivre les liens un par un.',
  code: {
py: String.raw`class Noeud:
    def __init__(self, valeur):
        self.valeur = valeur
        self.suivant = None

class Liste:
    def __init__(self):
        self.tete = None

    def ajouter_fin(self, valeur):
        nouveau = Noeud(valeur)
        if self.tete is None:
            self.tete = nouveau
            return
        courant = self.tete
        while courant.suivant is not None:
            courant = courant.suivant
        courant.suivant = nouveau

    def afficher(self):
        parties = []
        courant = self.tete
        while courant is not None:
            parties.append(str(courant.valeur))
            courant = courant.suivant
        print(" -> ".join(parties))

liste = Liste()
liste.ajouter_fin(10)
liste.ajouter_fin(20)
liste.ajouter_fin(30)
liste.afficher()
`,
js: String.raw`class Noeud {
  constructor(valeur) {
    this.valeur = valeur;
    this.suivant = null;
  }
}

class Liste {
  constructor() { this.tete = null; }

  ajouterFin(valeur) {
    const nouveau = new Noeud(valeur);
    if (this.tete === null) { this.tete = nouveau; return; }
    let courant = this.tete;
    while (courant.suivant !== null) courant = courant.suivant;
    courant.suivant = nouveau;
  }

  afficher() {
    const parties = [];
    let courant = this.tete;
    while (courant !== null) {
      parties.push(String(courant.valeur));
      courant = courant.suivant;
    }
    console.log(parties.join(" -> "));
  }
}

const liste = new Liste();
liste.ajouterFin(10);
liste.ajouterFin(20);
liste.ajouterFin(30);
liste.afficher();
`}},

{ id: 'abr', cat: 'ds', n: 'Arbre binaire de recherche', lvl: 3, cx: 'O(log n)',
  d: 'Chaque nœud a au plus deux enfants : les valeurs plus petites vont à gauche, les plus grandes à droite. Chercher ou insérer revient à descendre l’arbre en éliminant une moitié à chaque étape. Un parcours « gauche, nœud, droite » affiche les valeurs triées.',
  code: {
py: String.raw`class Noeud:
    def __init__(self, valeur):
        self.valeur = valeur
        self.gauche = None
        self.droite = None

def inserer(noeud, valeur):
    if noeud is None:
        return Noeud(valeur)
    if valeur < noeud.valeur:
        noeud.gauche = inserer(noeud.gauche, valeur)
    else:
        noeud.droite = inserer(noeud.droite, valeur)
    return noeud

def parcours(noeud, resultat):
    if noeud is not None:
        parcours(noeud.gauche, resultat)
        resultat.append(noeud.valeur)
        parcours(noeud.droite, resultat)

racine = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    racine = inserer(racine, v)

resultat = []
parcours(racine, resultat)
print("Parcours trié :", " ".join(str(x) for x in resultat))
`,
js: String.raw`class Noeud {
  constructor(valeur) {
    this.valeur = valeur;
    this.gauche = null;
    this.droite = null;
  }
}

function inserer(noeud, valeur) {
  if (noeud === null) return new Noeud(valeur);
  if (valeur < noeud.valeur) noeud.gauche = inserer(noeud.gauche, valeur);
  else noeud.droite = inserer(noeud.droite, valeur);
  return noeud;
}

function parcours(noeud, resultat) {
  if (noeud !== null) {
    parcours(noeud.gauche, resultat);
    resultat.push(noeud.valeur);
    parcours(noeud.droite, resultat);
  }
}

let racine = null;
for (const v of [50, 30, 70, 20, 40, 60, 80]) racine = inserer(racine, v);

const resultat = [];
parcours(racine, resultat);
console.log("Parcours trié :", resultat.join(" "));
`}},

/* ───────────────────────────── GRAPHES ───────────────────────────── */
{ id: 'bfs', cat: 'graph', n: 'Parcours en largeur (BFS)', lvl: 3, cx: 'O(S + A)',
  d: 'On visite d’abord les voisins du départ, puis les voisins des voisins, etc., « cercle par cercle ». On utilise une FILE pour retenir les sommets à visiter. Idéal pour trouver le chemin le plus court en nombre d’étapes.',
  code: {
algo: String.raw`Algorithme ParcoursLargeur
Constantes
  N = 6
Variables
  adj : Tableau[1..N, 1..N] de Entier
  vu : Tableau[1..N] de Booléen
  file : Tableau[1..N] de Entier
  tete, queue, s, v : Entier
  r : Chaîne

Procédure lier(a : Entier, b : Entier)
Début
  adj[a, b] ← 1
  adj[b, a] ← 1
FinProcédure

Début
  { A=1 B=2 C=3 D=4 E=5 F=6 }
  lier(1, 2)
  lier(1, 3)
  lier(2, 4)
  lier(2, 5)
  lier(3, 6)
  lier(5, 6)
  tete ← 1
  queue ← 1
  file[1] ← 1
  vu[1] ← Vrai
  r ← ""
  TantQue tete <= queue Faire
    s ← file[tete]
    tete ← tete + 1
    r ← r & Car(64 + s) & " "
    Pour v De 1 À N Faire
      Si adj[s, v] = 1 ET NON vu[v] Alors
        vu[v] ← Vrai
        queue ← queue + 1
        file[queue] ← v
      FinSi
    FinPour
  FinTantQue
  Écrire("Ordre de visite : ", r)
Fin
`,
py: String.raw`from collections import deque

graphe = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "F"],
    "D": ["B"],
    "E": ["B", "F"],
    "F": ["C", "E"],
}

def bfs(depart):
    vus = {depart}
    file = deque([depart])
    ordre = []
    while file:
        s = file.popleft()
        ordre.append(s)
        for voisin in graphe[s]:
            if voisin not in vus:
                vus.add(voisin)
                file.append(voisin)
    return ordre

print("Ordre de visite :", " ".join(bfs("A")))
`,
js: String.raw`const graphe = {
  A: ["B", "C"],
  B: ["A", "D", "E"],
  C: ["A", "F"],
  D: ["B"],
  E: ["B", "F"],
  F: ["C", "E"],
};

function bfs(depart) {
  const vus = new Set([depart]);
  const file = [depart];
  const ordre = [];
  while (file.length > 0) {
    const s = file.shift();
    ordre.push(s);
    for (const voisin of graphe[s]) {
      if (!vus.has(voisin)) {
        vus.add(voisin);
        file.push(voisin);
      }
    }
  }
  return ordre;
}

console.log("Ordre de visite :", bfs("A").join(" "));
`}},

{ id: 'dfs', cat: 'graph', n: 'Parcours en profondeur (DFS)', lvl: 3, cx: 'O(S + A)',
  d: 'On s’enfonce le plus loin possible dans une direction, et on ne revient en arrière que lorsqu’on est coincé. C’est naturellement récursif (ou avec une PILE). Utile pour détecter des cycles ou explorer un labyrinthe.',
  code: {
algo: String.raw`Algorithme ParcoursProfondeur
Constantes
  N = 6
Variables
  adj : Tableau[1..N, 1..N] de Entier
  vu : Tableau[1..N] de Booléen
  r : Chaîne

Procédure lier(a : Entier, b : Entier)
Début
  adj[a, b] ← 1
  adj[b, a] ← 1
FinProcédure

Procédure dfs(s : Entier)
Variables
  v : Entier
Début
  vu[s] ← Vrai
  r ← r & Car(64 + s) & " "
  Pour v De 1 À N Faire
    Si adj[s, v] = 1 ET NON vu[v] Alors
      dfs(v)
    FinSi
  FinPour
FinProcédure

Début
  { A=1 B=2 C=3 D=4 E=5 F=6 }
  lier(1, 2)
  lier(1, 3)
  lier(2, 4)
  lier(2, 5)
  lier(3, 6)
  lier(5, 6)
  r ← ""
  dfs(1)
  Écrire("Ordre de visite : ", r)
Fin
`,
py: String.raw`graphe = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "F"],
    "D": ["B"],
    "E": ["B", "F"],
    "F": ["C", "E"],
}

def dfs(s, vus, ordre):
    vus.add(s)
    ordre.append(s)
    for voisin in graphe[s]:
        if voisin not in vus:
            dfs(voisin, vus, ordre)

ordre = []
dfs("A", set(), ordre)
print("Ordre de visite :", " ".join(ordre))
`,
js: String.raw`const graphe = {
  A: ["B", "C"],
  B: ["A", "D", "E"],
  C: ["A", "F"],
  D: ["B"],
  E: ["B", "F"],
  F: ["C", "E"],
};

function dfs(s, vus, ordre) {
  vus.add(s);
  ordre.push(s);
  for (const voisin of graphe[s]) {
    if (!vus.has(voisin)) dfs(voisin, vus, ordre);
  }
}

const ordre = [];
dfs("A", new Set(), ordre);
console.log("Ordre de visite :", ordre.join(" "));
`}},

{ id: 'dijkstra', cat: 'graph', n: 'Plus court chemin (Dijkstra)', lvl: 3, cx: 'O(S²)',
  d: 'Sur un graphe dont les liens ont un « poids » (distance, coût), Dijkstra calcule la distance minimale depuis un départ vers tous les sommets. À chaque étape on choisit le sommet non traité le plus proche, puis on regarde si passer par lui raccourcit le chemin vers ses voisins. C’est le cœur des GPS.',
  code: {
algo: String.raw`Algorithme Dijkstra
Constantes
  N = 6
  INF = 9999
Variables
  w : Tableau[1..N, 1..N] de Entier
  dist : Tableau[1..N] de Entier
  fait : Tableau[1..N] de Booléen
  i, k, u, v : Entier
  r : Chaîne

Procédure lier(a : Entier, b : Entier, poids : Entier)
Début
  w[a, b] ← poids
  w[b, a] ← poids
FinProcédure

Début
  { A=1 B=2 C=3 D=4 E=5 F=6 }
  lier(1, 2, 4)
  lier(1, 3, 2)
  lier(2, 3, 1)
  lier(2, 4, 5)
  lier(3, 4, 8)
  lier(3, 5, 10)
  lier(4, 5, 2)
  lier(4, 6, 6)
  lier(5, 6, 3)
  Pour i De 1 À N Faire
    dist[i] ← INF
  FinPour
  dist[1] ← 0
  Pour k De 1 À N Faire
    u ← 0
    Pour i De 1 À N Faire
      Si NON fait[i] ET (u = 0 OU dist[i] < dist[u]) Alors
        u ← i
      FinSi
    FinPour
    fait[u] ← Vrai
    Pour v De 1 À N Faire
      Si w[u, v] > 0 ET dist[u] + w[u, v] < dist[v] Alors
        dist[v] ← dist[u] + w[u, v]
      FinSi
    FinPour
  FinPour
  r ← ""
  Pour i De 1 À N Faire
    r ← r & Car(64 + i) & " " & dist[i]
    Si i < N Alors
      r ← r & ", "
    FinSi
  FinPour
  Écrire("Distances depuis A : ", r)
Fin
`,
py: String.raw`import heapq

graphe = {
    "A": {"B": 4, "C": 2},
    "B": {"A": 4, "C": 1, "D": 5},
    "C": {"A": 2, "B": 1, "D": 8, "E": 10},
    "D": {"B": 5, "C": 8, "E": 2, "F": 6},
    "E": {"C": 10, "D": 2, "F": 3},
    "F": {"D": 6, "E": 3},
}

def dijkstra(depart):
    dist = {s: float("inf") for s in graphe}
    dist[depart] = 0
    a_traiter = [(0, depart)]
    while a_traiter:
        d, u = heapq.heappop(a_traiter)
        if d > dist[u]:
            continue
        for v, poids in graphe[u].items():
            if d + poids < dist[v]:
                dist[v] = d + poids
                heapq.heappush(a_traiter, (dist[v], v))
    return dist

dist = dijkstra("A")
print("Distances depuis A :", ", ".join(s + " " + str(dist[s]) for s in sorted(dist)))
`,
js: String.raw`const graphe = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 1, D: 5 },
  C: { A: 2, B: 1, D: 8, E: 10 },
  D: { B: 5, C: 8, E: 2, F: 6 },
  E: { C: 10, D: 2, F: 3 },
  F: { D: 6, E: 3 },
};

function dijkstra(depart) {
  const dist = {};
  const fait = {};
  for (const s in graphe) dist[s] = Infinity;
  dist[depart] = 0;
  for (let k = 0; k < Object.keys(graphe).length; k++) {
    // on choisit le sommet non traité le plus proche
    let u = null;
    for (const s in graphe) {
      if (!fait[s] && (u === null || dist[s] < dist[u])) u = s;
    }
    fait[u] = true;
    for (const v in graphe[u]) {
      if (dist[u] + graphe[u][v] < dist[v]) dist[v] = dist[u] + graphe[u][v];
    }
  }
  return dist;
}

const dist = dijkstra("A");
console.log("Distances depuis A :", Object.keys(dist).sort().map(s => s + " " + dist[s]).join(", "));
`}},

/* ───────────────────────────── OPTIMISATION ───────────────────────────── */
{ id: 'fibmemo', cat: 'dp', n: 'Fibonacci avec mémoire', lvl: 3, cx: 'O(n)',
  d: 'La version récursive recalcule les mêmes valeurs des milliers de fois. En « mémoïsant » (mémorisant) chaque résultat dans un tableau, on ne calcule chaque valeur qu’une seule fois : fib(30) devient instantané. C’est l’idée de base de la programmation dynamique.',
  code: {
algo: String.raw`Algorithme FibonacciMemo
Variables
  memo : Tableau[0..30] de Entier

Fonction fib(n : Entier) : Entier
Début
  Si n < 2 Alors
    Retourner n
  FinSi
  Si memo[n] = 0 Alors
    memo[n] ← fib(n - 1) + fib(n - 2)
  FinSi
  Retourner memo[n]
FinFonction

Début
  Écrire("fib(30) = ", fib(30))
Fin
`,
py: String.raw`memo = {}

def fib(n):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print("fib(30) =", fib(30))
`,
js: String.raw`const memo = {};

function fib(n) {
  if (n < 2) return n;
  if (!(n in memo)) memo[n] = fib(n - 1) + fib(n - 2);
  return memo[n];
}

console.log("fib(30) =", fib(30));
`}},

{ id: 'monnaie', cat: 'dp', n: 'Rendu de monnaie (glouton)', lvl: 2, cx: 'O(n)',
  d: 'Un algorithme glouton fait à chaque étape le meilleur choix immédiat : ici, prendre la plus grosse pièce possible. Avec les pièces et billets européens, ça donne toujours le bon résultat (mais pas avec n’importe quel système de pièces !).',
  code: {
algo: String.raw`Algorithme RenduMonnaie
Variables
  pieces : Tableau[1..6] de Entier
  reste, i : Entier
  r : Chaîne
Début
  pieces ← [50, 20, 10, 5, 2, 1]
  reste ← 87
  r ← ""
  Pour i De 1 À 6 Faire
    TantQue reste >= pieces[i] Faire
      reste ← reste - pieces[i]
      r ← r & pieces[i] & " "
    FinTantQue
  FinPour
  Écrire("Pièces : ", r)
Fin
`,
py: String.raw`pieces = [50, 20, 10, 5, 2, 1]
reste = 87
rendu = []
for p in pieces:
    while reste >= p:
        reste -= p
        rendu.append(p)
print("Pièces :", " ".join(str(x) for x in rendu))
`,
js: String.raw`const pieces = [50, 20, 10, 5, 2, 1];
let reste = 87;
const rendu = [];
for (const p of pieces) {
  while (reste >= p) {
    reste -= p;
    rendu.push(p);
  }
}
console.log("Pièces :", rendu.join(" "));
`}},

{ id: 'sacados', cat: 'dp', n: 'Sac à dos (0/1)', lvl: 3, cx: 'O(n × C)',
  d: 'Tu as un sac de capacité limitée et des objets qui ont chacun un poids et une valeur : que prendre pour obtenir la plus grande valeur ? On remplit un tableau où la case [i][c] = meilleure valeur avec les i premiers objets et une capacité c, en choisissant à chaque fois entre « prendre » ou « laisser » l’objet.',
  code: {
algo: String.raw`Algorithme SacADos
Constantes
  N = 4
  CAP = 7
Variables
  poids, valeur : Tableau[1..N] de Entier
  dp : Tableau[0..N, 0..CAP] de Entier
  i, c : Entier
Début
  poids ← [1, 3, 4, 5]
  valeur ← [1, 4, 5, 7]
  Pour i De 1 À N Faire
    Pour c De 0 À CAP Faire
      dp[i, c] ← dp[i - 1, c]
      Si poids[i] <= c ET dp[i - 1, c - poids[i]] + valeur[i] > dp[i, c] Alors
        dp[i, c] ← dp[i - 1, c - poids[i]] + valeur[i]
      FinSi
    FinPour
  FinPour
  Écrire("Valeur maximale : ", dp[N, CAP])
Fin
`,
py: String.raw`poids = [1, 3, 4, 5]
valeur = [1, 4, 5, 7]
CAP = 7
n = len(poids)

dp = [[0] * (CAP + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for c in range(CAP + 1):
        dp[i][c] = dp[i - 1][c]                      # on laisse l'objet
        if poids[i - 1] <= c:                        # ou on le prend
            dp[i][c] = max(dp[i][c], dp[i - 1][c - poids[i - 1]] + valeur[i - 1])
print("Valeur maximale :", dp[n][CAP])
`,
js: String.raw`const poids = [1, 3, 4, 5];
const valeur = [1, 4, 5, 7];
const CAP = 7;
const n = poids.length;

const dp = Array.from({ length: n + 1 }, () => new Array(CAP + 1).fill(0));
for (let i = 1; i <= n; i++) {
  for (let c = 0; c <= CAP; c++) {
    dp[i][c] = dp[i - 1][c];                         // on laisse l'objet
    if (poids[i - 1] <= c) {                         // ou on le prend
      dp[i][c] = Math.max(dp[i][c], dp[i - 1][c - poids[i - 1]] + valeur[i - 1]);
    }
  }
}
console.log("Valeur maximale :", dp[n][CAP]);
`}},

{ id: 'lcs', cat: 'dp', n: 'Plus longue sous-suite commune', lvl: 3, cx: 'O(n × m)',
  d: 'Quelle est la plus longue suite de lettres (pas forcément collées) présente dans les deux mots, dans le même ordre ? C’est ce que fait l’outil « diff » pour comparer deux fichiers. On remplit un tableau : si les lettres sont égales on prend la diagonale + 1, sinon le meilleur de la case du dessus ou de gauche.',
  code: {
algo: String.raw`Algorithme PlusLongueSousSuite
Constantes
  A = "ABCBDAB"
  B = "BDCABA"
Variables
  dp : Tableau[0..7, 0..6] de Entier
  i, j : Entier
Début
  Pour i De 1 À Longueur(A) Faire
    Pour j De 1 À Longueur(B) Faire
      Si A[i] = B[j] Alors
        dp[i, j] ← dp[i - 1, j - 1] + 1
      Sinon
        dp[i, j] ← Max(dp[i - 1, j], dp[i, j - 1])
      FinSi
    FinPour
  FinPour
  Écrire("Longueur : ", dp[Longueur(A), Longueur(B)])
Fin
`,
py: String.raw`a = "ABCBDAB"
b = "BDCABA"

dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
print("Longueur :", dp[len(a)][len(b)])
`,
js: String.raw`const a = "ABCBDAB";
const b = "BDCABA";

const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
for (let i = 1; i <= a.length; i++) {
  for (let j = 1; j <= b.length; j++) {
    if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
    else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
  }
}
console.log("Longueur :", dp[a.length][b.length]);
`}},

/* ───────────────────────────── MATRICES ───────────────────────────── */
{ id: 'transposee', cat: 'matrix', n: 'Transposée d’une matrice', lvl: 2, cx: 'O(n × m)',
  d: 'Transposer une matrice, c’est échanger ses lignes et ses colonnes : la case (i, j) devient la case (j, i). Une matrice de 2 lignes × 3 colonnes devient 3 lignes × 2 colonnes.',
  code: {
algo: String.raw`Algorithme Transposee
Variables
  m : Tableau[1..2, 1..3] de Entier
  t : Tableau[1..3, 1..2] de Entier
  i, j : Entier
  s : Chaîne
Début
  m[1, 1] ← 1
  m[1, 2] ← 2
  m[1, 3] ← 3
  m[2, 1] ← 4
  m[2, 2] ← 5
  m[2, 3] ← 6
  Pour i De 1 À 2 Faire
    Pour j De 1 À 3 Faire
      t[j, i] ← m[i, j]
    FinPour
  FinPour
  Pour i De 1 À 3 Faire
    s ← t[i, 1] & " " & t[i, 2]
    Écrire(s)
  FinPour
Fin
`,
py: String.raw`m = [[1, 2, 3],
     [4, 5, 6]]

t = [[0] * 2 for _ in range(3)]
for i in range(2):
    for j in range(3):
        t[j][i] = m[i][j]

for ligne in t:
    print(" ".join(str(x) for x in ligne))
`,
js: String.raw`const m = [[1, 2, 3],
           [4, 5, 6]];

const t = Array.from({ length: 3 }, () => new Array(2).fill(0));
for (let i = 0; i < 2; i++) {
  for (let j = 0; j < 3; j++) {
    t[j][i] = m[i][j];
  }
}

for (const ligne of t) console.log(ligne.join(" "));
`}},

{ id: 'produitmat', cat: 'matrix', n: 'Produit de deux matrices', lvl: 3, cx: 'O(n³)',
  d: 'La case (i, j) du résultat est la somme des produits « ligne i de A × colonne j de B ». Trois boucles imbriquées : une pour la ligne, une pour la colonne, une pour faire la somme. Indispensable en graphisme 3D et en intelligence artificielle.',
  code: {
algo: String.raw`Algorithme ProduitMatrices
Variables
  a, b, c : Tableau[1..2, 1..2] de Entier
  i, j, k : Entier
  s : Chaîne
Début
  a[1, 1] ← 1
  a[1, 2] ← 2
  a[2, 1] ← 3
  a[2, 2] ← 4
  b[1, 1] ← 5
  b[1, 2] ← 6
  b[2, 1] ← 7
  b[2, 2] ← 8
  Pour i De 1 À 2 Faire
    Pour j De 1 À 2 Faire
      c[i, j] ← 0
      Pour k De 1 À 2 Faire
        c[i, j] ← c[i, j] + a[i, k] * b[k, j]
      FinPour
    FinPour
  FinPour
  Pour i De 1 À 2 Faire
    s ← c[i, 1] & " " & c[i, 2]
    Écrire(s)
  FinPour
Fin
`,
py: String.raw`a = [[1, 2], [3, 4]]
b = [[5, 6], [7, 8]]

c = [[0] * 2 for _ in range(2)]
for i in range(2):
    for j in range(2):
        for k in range(2):
            c[i][j] += a[i][k] * b[k][j]

for ligne in c:
    print(" ".join(str(x) for x in ligne))
`,
js: String.raw`const a = [[1, 2], [3, 4]];
const b = [[5, 6], [7, 8]];

const c = Array.from({ length: 2 }, () => new Array(2).fill(0));
for (let i = 0; i < 2; i++) {
  for (let j = 0; j < 2; j++) {
    for (let k = 0; k < 2; k++) {
      c[i][j] += a[i][k] * b[k][j];
    }
  }
}

for (const ligne of c) console.log(ligne.join(" "));
`}}

);

/* ---------- Accès rapides ---------- */
const ALGO = {}; ALGOS.forEach(a => ALGO[a.id] = a);
