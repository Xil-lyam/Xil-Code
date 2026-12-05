/* Parcours SQL : parler à une base de données */
(() => {
  const D1 = "CREATE TABLE eleve (id INTEGER PRIMARY KEY, nom TEXT, age INTEGER, classe TEXT);\nINSERT INTO eleve VALUES (1,'Lina',12,'6A'),(2,'Tom',11,'6B'),(3,'Sara',12,'6A'),(4,'Noé',13,'5A'),(5,'Emma',11,'6B'),(6,'Hugo',13,'5A'),(7,'Zoé',12,'6A');\n";
  const D2 = D1 + "CREATE TABLE note (id INTEGER PRIMARY KEY, eleve_id INTEGER, matiere TEXT, valeur INTEGER);\nINSERT INTO note VALUES (1,1,'maths',15),(2,1,'fr',12),(3,2,'maths',9),(4,3,'maths',18),(5,4,'fr',14);\n";
  const TE = Fig.table('eleve', ['id', 'nom', 'age', 'classe'], [[1, 'Lina', 12, '6A'], [2, 'Tom', 11, '6B'], [3, 'Sara', 12, '6A'], [4, 'Noé', 13, '5A']], { pk: 0, cap: 'La table eleve (il y a 7 élèves, on en montre 4).' });
  // exercice « écris une requête » : le résultat de ta requête est comparé
  const Q = (id, n, q, hint, sol, o, data = D1) => ({ id, n, q, hint, start: data + '-- ta requête ici\n', sol: data + sol + '\n', tests: [{ suffix: '', o }, { suffix: '', o }] });
  const M = (id, n, q, hint, sol, t, data = D1) => ({ id, n, q, hint, start: data + '-- ta requête ici\n', sol: data + sol + '\n', tests: t });
  registerTrack({
    id: 'sql', ed: 'sql', grp: 'data', n: 'SQL', ic: '🗄️', col: '#00758f', off: 'eng',
    d: 'Pose des questions à une base de données : SELECT, WHERE, JOIN, GROUP BY…',
    lessons: [
      { id: 'select', n: 'SELECT : lire des données', ic: '🔎', intro: 'SELECT demande à la base d’afficher des colonnes.',
        story: [
          { say: 'SQL, c’est le langage pour parler à une base de données. Une phrase = une question !' },
          { h: 'Image : demander à la maîtresse' },
          { p: 'Tu dis : « Donne-moi les noms de tous les élèves ». Elle regarde son classeur et te répond. En SQL, on dit pareil, en anglais.' },
          { fig: TE },
          { ex: 'Ta première question', p: '`SELECT` = « montre-moi ». `FROM` = « dans quelle table ».', code: D1 + 'SELECT nom FROM eleve;', out: 'nom\nLina\nTom\nSara\nNoé\nEmma\nHugo\nZoé' },
          { p: 'Plusieurs colonnes ? On les sépare par des virgules. Toutes les colonnes ? On écrit `*` (étoile).' },
          { fig: Fig.flow(['🗄️ table eleve', '🔎 SELECT nom, age', '📋 2 colonnes'], { cap: 'SELECT choisit les colonnes à montrer.' }) },
          { ex: 'Deux colonnes', code: D1 + 'SELECT nom, age FROM eleve;', out: 'nom | age\nLina | 12\nTom | 11\nSara | 12\nNoé | 13\nEmma | 11\nHugo | 13\nZoé | 12' },
          { h: 'Sans les doublons' },
          { p: '`DISTINCT` enlève les répétitions. Il y a 7 élèves mais seulement 3 classes différentes.' },
          { code: D1 + 'SELECT DISTINCT classe FROM eleve;', out: 'classe\n6A\n6B\n5A' },
          { tip: 'Une requête finit par un point-virgule `;`. Les mots SELECT et FROM s’écrivent comme tu veux (majuscules ou non).' },
          { warn: 'Le nom de la table et des colonnes doit être écrit exactement comme dans la base (eleve, pas élève).' },
          { recap: ['SELECT colonnes FROM table;', '`*` = toutes les colonnes.', 'DISTINCT enlève les doublons.'] }],
        ex: [
          { id: 'select_q1', n: 'Le bon mot', kind: 'qcm', q: 'Quel mot SQL sert à AFFICHER des données ?', choices: ['SHOW', 'SELECT', 'READ'], ans: 1, hint: 'Il commence par S.', why: 'SELECT est le mot pour lire des données.' },
          Q('select_noms', 'Tous les noms', 'Affiche la colonne `nom` de tous les élèves.', 'SELECT nom FROM ...', 'SELECT nom FROM eleve;', 'nom\nLina\nTom\nSara\nNoé\nEmma\nHugo\nZoé'),
          Q('select_deux', 'Nom et âge', 'Affiche `nom` puis `age` de tous les élèves.', 'Sépare par une virgule.', 'SELECT nom, age FROM eleve;', 'nom | age\nLina | 12\nTom | 11\nSara | 12\nNoé | 13\nEmma | 11\nHugo | 13\nZoé | 12'),
          Q('select_dist', 'Les classes', 'Affiche chaque classe UNE seule fois (colonne `classe`).', 'DISTINCT', 'SELECT DISTINCT classe FROM eleve;', 'classe\n6A\n6B\n5A')] },

      { id: 'where', n: 'WHERE : filtrer', ic: '🧲', intro: 'WHERE ne garde que les lignes qui répondent à une condition.',
        story: [
          { say: 'Et si je veux seulement certains élèves ? Je mets un filtre !' },
          { h: 'Image : le tamis' },
          { p: 'Un tamis laisse passer le sable fin et garde les cailloux. `WHERE` est un tamis : seules les lignes qui respectent la condition passent.' },
          { fig: Fig.flow(['📋 Toutes les lignes', '🧲 WHERE age = 12', '✅ Lignes gardées'], { cap: 'WHERE trie les lignes.' }) },
          { ex: 'Les élèves de 12 ans', code: D1 + 'SELECT nom FROM eleve WHERE age = 12;', out: 'nom\nLina\nSara\nZoé' },
          { p: 'Pour comparer : `=` égal, `<>` différent, `<` plus petit, `>` plus grand, `<=` et `>=`. Un texte s’écrit entre apostrophes : `\'6B\'`.' },
          { ex: 'Du texte', code: D1 + "SELECT nom, age FROM eleve WHERE classe = '6B';", out: 'nom | age\nTom | 11\nEmma | 11' },
          { h: 'AND, OR' },
          { p: '`AND` : les deux conditions en même temps. `OR` : l’une ou l’autre.' },
          { fig: Fig.compare({ t: 'AND', l: ['age > 11', 'ET classe = 6A', '→ plus strict'] }, { t: 'OR', l: ['age > 11', 'OU classe = 6A', '→ plus large'] }) },
          { h: 'LIKE : chercher un début de mot' },
          { p: '`%` veut dire « n’importe quoi ». `\'E%\'` = commence par E.' },
          { code: D1 + "SELECT nom FROM eleve WHERE nom LIKE 'E%';", out: 'nom\nEmma' },
          { warn: 'Les textes vont entre apostrophes `\' \'`, pas entre guillemets doubles.' },
          { recap: ['WHERE garde les lignes qui respectent la condition.', 'AND = les deux, OR = l’un des deux.', 'LIKE avec % cherche un morceau de texte.'] }],
        ex: [
          { id: 'where_q1', n: 'AND ou OR ?', kind: 'qcm', q: 'Pour garder les élèves de 6A QUI ont 12 ans (les deux conditions), on utilise :', choices: ['OR', 'AND', 'LIKE'], ans: 1, hint: 'Les deux en même temps.', why: 'AND exige que les deux conditions soient vraies.' },
          Q('where_age', 'Les 12 ans', 'Affiche le `nom` des élèves qui ont 12 ans.', 'WHERE age = 12', 'SELECT nom FROM eleve WHERE age = 12;', 'nom\nLina\nSara\nZoé'),
          Q('where_classe', 'Classe 6B', 'Affiche `nom` et `age` des élèves de la classe 6B.', "WHERE classe = '6B'", "SELECT nom, age FROM eleve WHERE classe = '6B';", 'nom | age\nTom | 11\nEmma | 11'),
          Q('where_and', 'Grands hors 6A', 'Affiche le `nom` des élèves de plus de 11 ans qui ne sont PAS en 6A.', "age > 11 AND classe <> '6A'", "SELECT nom FROM eleve WHERE age > 11 AND classe <> '6A';", 'nom\nNoé\nHugo'),
          Q('where_like', 'Commence par E', 'Affiche le `nom` des élèves dont le nom commence par E.', "LIKE 'E%'", "SELECT nom FROM eleve WHERE nom LIKE 'E%';", 'nom\nEmma')] },

      { id: 'order', n: 'ORDER BY et LIMIT', ic: '📶', intro: 'Trier les résultats et n’en garder que quelques-uns.',
        story: [
          { say: 'Mettons de l’ordre ! Comme ranger les élèves du plus petit au plus grand.' },
          { h: 'Image : la file à la cantine' },
          { p: 'Tout le monde se range par âge. `ORDER BY age` trie du plus petit au plus grand. `DESC` inverse l’ordre.' },
          { fig: Fig.scene([{ e: '🧒', t: '11 ans' }, { e: '🧑', t: '12 ans' }, { e: '👦', t: '13 ans' }], { cap: 'ASC : du plus petit au plus grand (par défaut). DESC : l’inverse.' }) },
          { fig: Fig.array([11, 11, 12, 12, 12, 13, 13], { name: 'ages triés (ASC)' }) },
          { ex: 'Du plus âgé au plus jeune', code: D1 + 'SELECT nom, age FROM eleve ORDER BY age DESC;', out: 'nom | age\nNoé | 13\nHugo | 13\nLina | 12\nSara | 12\nZoé | 12\nTom | 11\nEmma | 11' },
          { p: 'Égalité sur l’âge ? On ajoute un 2e critère : `ORDER BY age DESC, nom`.' },
          { h: 'LIMIT : seulement les premiers' },
          { p: '`LIMIT 3` ne garde que 3 lignes. Pratique pour un « top 3 ».' },
          { code: D1 + 'SELECT nom FROM eleve ORDER BY age, nom LIMIT 3;', out: 'nom\nEmma\nTom\nLina' },
          { tip: 'L’ordre des mots compte : SELECT, FROM, WHERE, ORDER BY, LIMIT.' },
          { warn: 'Sans ORDER BY, l’ordre des lignes n’est pas garanti. Si l’ordre compte, demande-le !' },
          { recap: ['ORDER BY trie (ASC par défaut, DESC pour inverser).', 'Plusieurs critères séparés par une virgule.', 'LIMIT n garde n lignes.'] }],
        ex: [
          { id: 'order_q1', n: 'Sens du tri', kind: 'qcm', q: 'Pour trier du plus GRAND au plus petit :', choices: ['ORDER BY age ASC', 'ORDER BY age DESC', 'ORDER BY age LIMIT'], ans: 1, hint: 'D comme descendant.', why: 'DESC trie en descendant.' },
          Q('order_desc', 'Les plus âgés d’abord', 'Affiche `nom` et `age`, du plus âgé au plus jeune, et à âge égal par `nom` (A→Z).', 'ORDER BY age DESC, nom', 'SELECT nom, age FROM eleve ORDER BY age DESC, nom;', 'nom | age\nHugo | 13\nNoé | 13\nLina | 12\nSara | 12\nZoé | 12\nEmma | 11\nTom | 11'),
          Q('order_limit', 'Top 3 des plus jeunes', 'Affiche le `nom` des 3 élèves les plus jeunes (à âge égal, par nom A→Z).', 'ORDER BY age, nom LIMIT 3', 'SELECT nom FROM eleve ORDER BY age, nom LIMIT 3;', 'nom\nEmma\nTom\nLina')] },

      { id: 'agg', n: 'Compter, additionner', ic: '🧮', intro: 'COUNT, SUM, MIN, MAX calculent sur plusieurs lignes.',
        story: [
          { say: 'Compter à la main, c’est long. SQL le fait en un clin d’œil !' },
          { h: 'Image : la calculatrice' },
          { p: 'Les **fonctions d’agrégat** transforment plein de lignes en UN résultat.' },
          { fig: Fig.table('Les fonctions', ['fonction', 'elle calcule'], [['COUNT(*)', 'combien de lignes'], ['SUM(col)', 'la somme'], ['MIN / MAX', 'le plus petit / grand']], { cap: 'Tu peux donner un nom au résultat avec AS.' }) },
          { fig: Fig.boxes([{ label: 'COUNT', val: '7', ic: '🔢' }, { label: 'MIN', val: '11', ic: '⬇️' }, { label: 'MAX', val: '13', ic: '⬆️' }], { cap: 'Sur 7 élèves : le nombre, le plus petit âge, le plus grand.' }) },
          { ex: 'Combien d’élèves ?', code: D1 + 'SELECT COUNT(*) AS n FROM eleve;', out: 'n\n7' },
          { ex: 'Le plus petit et le plus grand âge', code: D1 + 'SELECT MIN(age) AS petit, MAX(age) AS grand FROM eleve;', out: 'petit | grand\n11 | 13' },
          { ex: 'Avec un filtre', p: 'On peut mélanger avec WHERE : compter seulement la 6A.', code: D1 + "SELECT COUNT(*) AS n FROM eleve WHERE classe = '6A';", out: 'n\n3' },
          { tip: '`AS` donne un joli nom à la colonne du résultat.' },
          { warn: 'Ne mélange pas une colonne normale et un agrégat sans GROUP BY (prochaine leçon).' },
          { recap: ['COUNT, SUM, MIN, MAX, AVG calculent sur plusieurs lignes.', 'Le résultat est UNE seule ligne.', 'AS renomme la colonne.'] }],
        ex: [
          { id: 'agg_q1', n: 'Quelle fonction ?', kind: 'qcm', q: 'Pour savoir COMBIEN de lignes il y a :', choices: ['SUM', 'COUNT', 'MAX'], ans: 1, hint: 'Compter en anglais.', why: 'COUNT compte les lignes.' },
          Q('agg_count', 'Combien ?', 'Affiche le nombre d’élèves, dans une colonne nommée `n`.', 'COUNT(*) AS n', 'SELECT COUNT(*) AS n FROM eleve;', 'n\n7'),
          Q('agg_sum', 'Total des âges', 'Affiche la somme des âges dans une colonne `total`.', 'SUM(age)', 'SELECT SUM(age) AS total FROM eleve;', 'total\n84'),
          Q('agg_minmax', 'Plus petit, plus grand', 'Affiche l’âge minimum (colonne `petit`) et l’âge maximum (colonne `grand`).', 'MIN(age) AS petit, MAX(age) AS grand', 'SELECT MIN(age) AS petit, MAX(age) AS grand FROM eleve;', 'petit | grand\n11 | 13')] },

      { id: 'group', n: 'GROUP BY : par groupes', ic: '🧺', intro: 'GROUP BY fait un calcul pour chaque groupe.',
        story: [
          { say: 'Et si je veux compter les élèves classe par classe ? J’ai besoin de groupes !' },
          { h: 'Image : les paniers' },
          { p: 'On met chaque élève dans le panier de sa classe. Puis on compte chaque panier.' },
          { fig: Fig.scene([{ e: '🧺', t: '5A : 2' }, { e: '🧺', t: '6A : 3' }, { e: '🧺', t: '6B : 2' }], { cap: 'Un panier par classe.' }) },
          { ex: 'Élèves par classe', code: D1 + 'SELECT classe, COUNT(*) AS n FROM eleve GROUP BY classe ORDER BY classe;', out: 'classe | n\n5A | 2\n6A | 3\n6B | 2' },
          { fig: Fig.flow(['📋 7 élèves', '🧺 GROUP BY classe', '🔢 COUNT par panier'], { cap: 'On range en groupes, puis on calcule dans chaque groupe.' }) },
          { p: 'Règle : chaque colonne affichée est soit dans GROUP BY, soit dans un agrégat.' },
          { h: 'HAVING : filtrer les groupes' },
          { p: '`WHERE` filtre les lignes AVANT le groupage. `HAVING` filtre les groupes APRÈS.' },
          { code: D1 + 'SELECT classe FROM eleve GROUP BY classe HAVING COUNT(*) > 2;', out: 'classe\n6A' },
          { tip: 'Phrase : « Pour chaque classe, donne-moi… » → GROUP BY classe.' },
          { warn: 'On ne peut pas écrire `WHERE COUNT(*) > 2`. Pour filtrer un calcul de groupe, c’est HAVING.' },
          { recap: ['GROUP BY fait un calcul par groupe.', 'WHERE filtre les lignes, HAVING filtre les groupes.', 'Colonne affichée = dans GROUP BY ou dans un agrégat.'] }],
        ex: [
          { id: 'group_q1', n: 'WHERE ou HAVING ?', kind: 'qcm', q: 'Pour garder les classes qui ont plus de 2 élèves :', choices: ['WHERE COUNT(*) > 2', 'HAVING COUNT(*) > 2', 'ORDER BY COUNT(*) > 2'], ans: 1, hint: 'On filtre des groupes.', why: 'Un calcul de groupe se filtre avec HAVING.' },
          Q('group_count', 'Par classe', 'Pour chaque classe, affiche `classe` et le nombre d’élèves `n`, trié par classe.', 'GROUP BY classe ORDER BY classe', 'SELECT classe, COUNT(*) AS n FROM eleve GROUP BY classe ORDER BY classe;', 'classe | n\n5A | 2\n6A | 3\n6B | 2'),
          Q('group_max', 'Le plus âgé par classe', 'Pour chaque classe, affiche `classe` et l’âge max `grand`, trié par classe.', 'MAX(age) AS grand', 'SELECT classe, MAX(age) AS grand FROM eleve GROUP BY classe ORDER BY classe;', 'classe | grand\n5A | 13\n6A | 12\n6B | 11'),
          Q('group_having', 'Grandes classes', 'Affiche la `classe` (une seule colonne) qui a plus de 2 élèves.', 'HAVING COUNT(*) > 2', 'SELECT classe FROM eleve GROUP BY classe HAVING COUNT(*) > 2;', 'classe\n6A')] },

      { id: 'edit', n: 'Ajouter, changer, supprimer', ic: '✏️', intro: 'INSERT, UPDATE et DELETE modifient la base.',
        story: [
          { say: 'Jusqu’ici on a juste regardé. Maintenant on change des choses : attention, c’est puissant !' },
          { h: 'Trois verbes' },
          { fig: Fig.compare({ t: 'Verbe', l: ['INSERT', 'UPDATE', 'DELETE'] }, { t: 'Il fait…', l: ['ajoute une ligne', 'modifie des lignes', 'supprime des lignes'] }) },
          { fig: Fig.flow(['➕ INSERT', '✏️ UPDATE', '🗑️ DELETE'], { cap: 'Ajouter, modifier, supprimer.' }) },
          { ex: 'Ajouter un élève', p: 'Dans l’ordre des colonnes : id, nom, age, classe.', code: D1 + "INSERT INTO eleve VALUES (8,'Léa',10,'6B');\nSELECT nom FROM eleve WHERE id = 8;", out: 'nom\nLéa' },
          { ex: 'Changer une valeur', code: D1 + "UPDATE eleve SET classe = '5A' WHERE nom = 'Tom';\nSELECT classe FROM eleve WHERE nom = 'Tom';", out: 'classe\n5A' },
          { ex: 'Supprimer', code: D1 + 'DELETE FROM eleve WHERE age = 13;\nSELECT COUNT(*) AS n FROM eleve;', out: 'n\n5' },
          { warn: 'Sans WHERE, UPDATE et DELETE touchent TOUTES les lignes ! Vérifie toujours ton WHERE.' },
          { tip: 'Avant un DELETE, teste ton WHERE avec un SELECT : tu vois les lignes concernées.' },
          { recap: ['INSERT INTO table VALUES (...) ajoute.', 'UPDATE table SET col = valeur WHERE ... modifie.', 'DELETE FROM table WHERE ... supprime.'] }],
        ex: [
          { id: 'edit_q1', n: 'Le danger', kind: 'qcm', q: 'Que fait `DELETE FROM eleve;` (sans WHERE) ?', choices: ['Supprime un élève', 'Supprime tous les élèves', 'Ne fait rien'], ans: 1, hint: 'Pas de filtre…', why: 'Sans WHERE, toutes les lignes sont supprimées.' },
          M('edit_insert', 'Nouvel élève', "Ajoute Léa : id 8, 10 ans, classe '6B'.", 'INSERT INTO eleve VALUES (8, ...)', "INSERT INTO eleve VALUES (8,'Léa',10,'6B');", [{ suffix: 'SELECT nom, age FROM eleve WHERE id = 8;', o: 'nom | age\nLéa | 10' }, { suffix: 'SELECT COUNT(*) AS n FROM eleve;', o: 'n\n8' }]),
          M('edit_update', 'Tom change de classe', "Fais passer Tom (et seulement lui) en classe '5A'.", "UPDATE ... SET classe = '5A' WHERE ...", "UPDATE eleve SET classe = '5A' WHERE nom = 'Tom';", [{ suffix: "SELECT nom, classe FROM eleve WHERE nom IN ('Tom','Emma') ORDER BY nom;", o: 'nom | classe\nEmma | 6B\nTom | 5A' }, { suffix: "SELECT COUNT(*) AS n FROM eleve WHERE classe = '5A';", o: 'n\n3' }]),
          M('edit_delete', 'Départ des 13 ans', 'Supprime les élèves qui ont 13 ans.', 'DELETE FROM eleve WHERE ...', 'DELETE FROM eleve WHERE age = 13;', [{ suffix: 'SELECT COUNT(*) AS n FROM eleve;', o: 'n\n5' }, { suffix: 'SELECT MAX(age) AS m FROM eleve;', o: 'm\n12' }])] },

      { id: 'join', n: 'JOIN : relier les tables', ic: '🔗', intro: 'JOIN combine deux tables grâce à la clé étrangère.',
        story: [
          { say: 'Tu te souviens des clés étrangères ? C’est elles qui permettent de relier des tables !' },
          { h: 'Image : deux fiches à recoller' },
          { p: 'Les notes sont dans une table à part. Pour voir « Lina : 15 », il faut recoller l’élève et sa note grâce à `eleve_id`.' },
          { fig: Fig.table('note', ['id', 'eleve_id', 'matiere', 'valeur'], [[1, 1, 'maths', 15], [2, 1, 'fr', 12], [3, 2, 'maths', 9]], { pk: 0, fk: [1], cap: 'eleve_id est la clé étrangère vers eleve.id.' }) },
          { fig: Fig.table('eleve', ['id', 'nom'], [[1, 'Lina'], [2, 'Tom'], [3, 'Sara']], { pk: 0, cap: 'eleve.id = 1 ↔ note.eleve_id = 1 : c’est le même élève (Lina).' }) },
          { ex: 'JOIN', p: 'On dit sur quoi relier avec `ON`. `e` et `n` sont des surnoms de tables.', code: D2 + "SELECT e.nom, n.valeur FROM eleve e JOIN note n ON n.eleve_id = e.id WHERE n.matiere = 'maths' ORDER BY e.nom;", out: 'nom | valeur\nLina | 15\nSara | 18\nTom | 9' },
          { h: 'LEFT JOIN : garder tout le monde' },
          { p: 'Un JOIN simple oublie les élèves sans note. `LEFT JOIN` garde tous les élèves ; les infos manquantes valent NULL (« vide »).' },
          { ex: 'Élèves sans aucune note', code: D2 + 'SELECT e.nom FROM eleve e LEFT JOIN note n ON n.eleve_id = e.id WHERE n.id IS NULL ORDER BY e.nom;', out: 'nom\nEmma\nHugo\nZoé' },
          { tip: 'Pour tester le vide, on écrit `IS NULL` (jamais `= NULL`).' },
          { warn: 'Oublier le `ON` mélange toutes les lignes avec toutes les autres : résultat énorme et faux !' },
          { recap: ['JOIN relie deux tables avec ON.', 'LEFT JOIN garde aussi les lignes sans correspondance.', 'IS NULL teste une valeur vide.'] }],
        ex: [
          { id: 'join_q1', n: 'Quel JOIN ?', kind: 'qcm', q: 'Pour lister TOUS les élèves, même ceux sans note :', choices: ['JOIN', 'LEFT JOIN', 'ORDER BY'], ans: 1, hint: 'On garde la table de gauche entière.', why: 'LEFT JOIN garde toutes les lignes de la table de gauche.' },
          Q('join_maths', 'Notes de maths', "Affiche `nom` et `valeur` (la note) des notes de 'maths', triées par nom.", 'JOIN note n ON n.eleve_id = e.id', "SELECT e.nom, n.valeur FROM eleve e JOIN note n ON n.eleve_id = e.id WHERE n.matiere = 'maths' ORDER BY e.nom;", 'nom | valeur\nLina | 15\nSara | 18\nTom | 9', D2),
          Q('join_sans', 'Sans note', 'Affiche le `nom` des élèves qui n’ont AUCUNE note, trié par nom.', 'LEFT JOIN ... WHERE n.id IS NULL', 'SELECT e.nom FROM eleve e LEFT JOIN note n ON n.eleve_id = e.id WHERE n.id IS NULL ORDER BY e.nom;', 'nom\nEmma\nHugo\nZoé', D2)] }
      ,{ id: 'null', n: 'NULL et CASE', ic: '🕳️', intro: 'NULL veut dire « pas de valeur » ; CASE choisit une valeur selon une condition.',
        story: [
          { say: 'Parfois, on ne connaît pas une information. En SQL, on dit qu’elle vaut NULL.' },
          { h: 'Image : la case vide' },
          { p: 'Sur une fiche de club, la salle n’est pas encore choisie : la case reste **vide**. Ce n’est ni zéro, ni un texte vide : c’est **NULL**, « on ne sait pas ».' },
          { fig: Fig.table('club', ['id', 'nom', 'salle'], [[1, 'Échecs', 'B12'], [2, 'Théâtre', 'NULL'], [3, 'Foot', 'NULL'], [4, 'Chorale', 'A01']], { pk: 0, hl: [[1, 2], [2, 2]], cap: 'Deux clubs n’ont pas encore de salle.' }) },
          { ex: 'Trouver les cases vides', p: 'On teste avec `IS NULL` (jamais `= NULL`).', code: D1 + "CREATE TABLE club (id INTEGER PRIMARY KEY, nom TEXT, salle TEXT);\nINSERT INTO club VALUES (1,'Échecs','B12'),(2,'Théâtre',NULL),(3,'Foot',NULL),(4,'Chorale','A01');\nSELECT nom FROM club WHERE salle IS NULL;", out: 'nom\nThéâtre\nFoot' },
          { h: 'Remplacer le vide' },
          { p: '`COALESCE(salle, \'à définir\')` donne la salle, ou « à définir » si elle est NULL.' },
          { code: D1 + "CREATE TABLE club (id INTEGER PRIMARY KEY, nom TEXT, salle TEXT);\nINSERT INTO club VALUES (1,'Échecs','B12'),(2,'Théâtre',NULL);\nSELECT nom, COALESCE(salle, 'à définir') AS lieu FROM club;", out: 'nom | lieu\nÉchecs | B12\nThéâtre | à définir' },
          { h: 'CASE : un « si… alors… sinon »' },
          { fig: Fig.flow(['age >= 13 ?', 'oui → « grand »', 'non → « petit »'], { cap: 'CASE choisit un texte selon la condition.' }) },
          { code: D1 + "SELECT nom, CASE WHEN age >= 13 THEN 'grand' ELSE 'petit' END AS taille FROM eleve ORDER BY id;", out: 'nom | taille\nLina | petit\nTom | petit\nSara | petit\nNoé | grand\nEmma | petit\nHugo | grand\nZoé | petit' },
          { warn: '`COUNT(*)` compte toutes les lignes, mais `COUNT(salle)` ignore les NULL !' },
          { recap: ['NULL = pas de valeur.', 'IS NULL / IS NOT NULL pour tester.', 'COALESCE remplace NULL ; CASE choisit selon une condition.'] }],
        ex: [
          { id: 'null_q1', n: 'Le bon test', kind: 'qcm', q: 'Comment teste-t-on qu’une salle est vide ?', choices: ['salle = NULL', 'salle IS NULL', 'salle = \'\''], ans: 1, hint: 'NULL ne se compare pas avec =.', why: 'On écrit IS NULL.' },
          Q('null_vides', 'Clubs sans salle', 'Affiche le `nom` des clubs dont la salle est NULL (dans l’ordre des id).', 'WHERE salle IS NULL', 'SELECT nom FROM club WHERE salle IS NULL ORDER BY id;', 'nom\nThéâtre\nFoot', D1 + "CREATE TABLE club (id INTEGER PRIMARY KEY, nom TEXT, salle TEXT);\nINSERT INTO club VALUES (1,'Échecs','B12'),(2,'Théâtre',NULL),(3,'Foot',NULL),(4,'Chorale','A01');\n"),
          Q('null_count', 'Salles connues', 'Affiche le nombre de clubs qui ont une salle, dans une colonne `n`.', 'COUNT(salle) ignore les NULL.', 'SELECT COUNT(salle) AS n FROM club;', 'n\n2', D1 + "CREATE TABLE club (id INTEGER PRIMARY KEY, nom TEXT, salle TEXT);\nINSERT INTO club VALUES (1,'Échecs','B12'),(2,'Théâtre',NULL),(3,'Foot',NULL),(4,'Chorale','A01');\n"),
          Q('null_case', 'Grand ou petit', "Affiche `nom` et `taille` : 'grand' si l’âge est au moins 13, sinon 'petit'. Ordre : id.", 'CASE WHEN age >= 13 THEN … ELSE … END', "SELECT nom, CASE WHEN age >= 13 THEN 'grand' ELSE 'petit' END AS taille FROM eleve ORDER BY id;", 'nom | taille\nLina | petit\nTom | petit\nSara | petit\nNoé | grand\nEmma | petit\nHugo | grand\nZoé | petit')] },

      { id: 'sub', n: 'Requêtes dans une requête', ic: '🪆', intro: 'Une sous-requête est une question posée à l’intérieur d’une autre.',
        story: [
          { say: 'Parfois, il faut d’abord poser une petite question avant de poser la grande !' },
          { h: 'Image : deux questions emboîtées' },
          { p: '« Qui est plus âgé que la moyenne ? » Il faut d’abord **calculer la moyenne**, puis comparer. SQL le fait en emboîtant deux requêtes.' },
          { fig: Fig.flow(['❶ petite question : moyenne d’âge = 12', '❷ grande question : âge > 12 ?'], { v: true, cap: 'La requête dans les parenthèses est exécutée en premier.' }) },
          { ex: 'Plus âgés que la moyenne', code: D1 + 'SELECT nom FROM eleve WHERE age > (SELECT AVG(age) FROM eleve) ORDER BY id;', out: 'nom\nNoé\nHugo' },
          { h: 'Avec IN : une liste' },
          { p: 'Une sous-requête peut renvoyer une liste. `IN` vérifie si une valeur est dans cette liste.' },
          { ex: 'Élèves qui ont une note en maths', code: D2 + "SELECT nom FROM eleve WHERE id IN (SELECT eleve_id FROM note WHERE matiere = 'maths') ORDER BY nom;", out: 'nom\nLina\nSara\nTom' },
          { fig: Fig.scene([{ e: '📝', t: 'notes de maths' }, { e: '🔎', t: 'ids trouvés : 1, 2, 3' }, { e: '🧒', t: 'noms correspondants' }], { cap: 'La liste d’ids sert de filtre.' }) },
          { tip: 'Teste d’abord la petite requête seule : tu vois ce qu’elle renvoie.' },
          { warn: 'Une sous-requête avec `=` doit renvoyer UNE seule valeur. Pour plusieurs, utilise IN.' },
          { recap: ['Une sous-requête s’écrit entre parenthèses.', 'Elle est exécutée en premier.', '= pour une valeur, IN pour une liste.'] }],
        ex: [
          { id: 'sub_q1', n: 'Qui passe en premier ?', kind: 'qcm', q: 'Dans `WHERE age > (SELECT AVG(age) FROM eleve)`, qu’est-ce qui s’exécute d’abord ?', choices: ['La requête principale', 'La requête entre parenthèses', 'Les deux en même temps'], ans: 1, hint: 'Il faut connaître la moyenne avant de comparer.', why: 'La sous-requête calcule d’abord la moyenne.' },
          Q('sub_moy', 'Au-dessus de la moyenne', 'Affiche le `nom` des élèves plus âgés que la moyenne des âges (ordre : id).', 'age > (SELECT AVG(age) FROM eleve)', 'SELECT nom FROM eleve WHERE age > (SELECT AVG(age) FROM eleve) ORDER BY id;', 'nom\nNoé\nHugo'),
          Q('sub_tom', 'Les camarades de Tom', "Affiche le `nom` des élèves de la même classe que Tom (sans Tom).", "classe = (SELECT classe FROM eleve WHERE nom = 'Tom')", "SELECT nom FROM eleve WHERE classe = (SELECT classe FROM eleve WHERE nom = 'Tom') AND nom <> 'Tom';", 'nom\nEmma'),
          Q('sub_in', 'Avec une note de maths', "Affiche le `nom` des élèves qui ont une note en 'maths' (ordre alphabétique).", 'id IN (SELECT eleve_id FROM note WHERE …)', "SELECT nom FROM eleve WHERE id IN (SELECT eleve_id FROM note WHERE matiere = 'maths') ORDER BY nom;", 'nom\nLina\nSara\nTom', D2)] },

      { id: 'tables', n: 'Créer ses tables et ses index', ic: '🏗️', intro: 'CREATE TABLE avec règles, et INDEX pour chercher plus vite.',
        story: [
          { say: 'Tu as appris à lire. Maintenant, construisons nos propres tables, solides et rapides !' },
          { h: 'Image : l’étagère' },
          { p: 'Avant de ranger, on construit l’étagère : on décide des cases (colonnes) et des règles (qui a le droit de rentrer).' },
          { fig: Fig.table('prof', ['id', 'nom', 'matiere'], [[1, 'Mme Dupont', 'maths'], [2, 'M. Martin', 'sport']], { pk: 0, cap: 'La table prof que l’on va créer.' }) },
          { ex: 'Créer une table', code: 'CREATE TABLE prof (\n  id INTEGER PRIMARY KEY,\n  nom TEXT NOT NULL,\n  matiere TEXT\n);\nINSERT INTO prof VALUES (1, \'Mme Dupont\', \'maths\');\nSELECT nom FROM prof;', out: 'nom\nMme Dupont' },
          { h: 'Les règles (contraintes)' },
          { fig: Fig.table('Contraintes', ['mot', 'règle'], [['PRIMARY KEY', 'unique, identifie la ligne'], ['NOT NULL', 'ne peut pas être vide'], ['UNIQUE', 'pas deux fois la même valeur'], ['DEFAULT x', 'valeur si on ne dit rien']]) },
          { h: 'L’index : le sommaire du livre' },
          { p: 'Pour trouver un mot dans un gros livre, on lit le **sommaire**. Un **index** est le sommaire d’une colonne : les recherches deviennent rapides.' },
          { code: D1 + 'CREATE INDEX idx_nom ON eleve(nom);', run: false },
          { tip: 'Crée un index sur les colonnes que tu cherches souvent (nom, email…).' },
          { warn: 'Trop d’index ralentit les ajouts. Ne mets pas un index partout !' },
          { recap: ['CREATE TABLE définit colonnes et règles.', 'PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT.', 'CREATE INDEX accélère la recherche.'] }],
        ex: [
          { id: 'tables_q1', n: 'Quelle règle ?', kind: 'qcm', q: 'Quelle règle interdit une colonne vide ?', choices: ['UNIQUE', 'NOT NULL', 'DEFAULT'], ans: 1, hint: 'Pas NULL.', why: 'NOT NULL interdit la valeur vide.' },
          M('tables_prof', 'Table prof', 'Crée la table `prof` : `id` (entier, clé primaire), `nom` (texte, obligatoire), `matiere` (texte).', 'nom TEXT NOT NULL', 'CREATE TABLE prof (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, matiere TEXT);', [{ suffix: "INSERT INTO prof VALUES (1,'Mme Dupont','maths'); SELECT nom, matiere FROM prof;", o: 'nom | matiere\nMme Dupont | maths' }, { suffix: "INSERT OR IGNORE INTO prof (id, nom) VALUES (2, NULL); SELECT COUNT(*) AS n FROM prof;", o: 'n\n0' }], ''),
          M('tables_index', 'Un index', 'Crée un index nommé `idx_nom` sur la colonne `nom` de la table `eleve`.', 'CREATE INDEX idx_nom ON eleve(nom);', 'CREATE INDEX idx_nom ON eleve(nom);', [{ suffix: "SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_nom';", o: 'name\nidx_nom' }, { suffix: "SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'index' AND tbl_name = 'eleve';", o: 'n\n1' }]),
          M('tables_defaut', 'Valeur par défaut', "Crée `club` avec `id` (clé primaire), `nom` (texte) et `salle` (texte, valeur par défaut 'à définir').", "salle TEXT DEFAULT 'à définir'", "CREATE TABLE club (id INTEGER PRIMARY KEY, nom TEXT, salle TEXT DEFAULT 'à définir');", [{ suffix: "INSERT INTO club (id, nom) VALUES (1,'Foot'); SELECT nom, salle FROM club;", o: 'nom | salle\nFoot | à définir' }, { suffix: "INSERT INTO club VALUES (2,'Chorale','A01'); SELECT salle FROM club WHERE id = 2;", o: 'salle\nA01' }], '')] }

    ] });
})();
