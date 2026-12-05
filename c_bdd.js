/* Données d'exemple pour les exercices de requêtes (médiathèque) */
const _MED = "CREATE TABLE adherent (id_adh INTEGER PRIMARY KEY, nom TEXT);\nCREATE TABLE livre (id_livre INTEGER PRIMARY KEY, titre TEXT);\nCREATE TABLE emprunt (id_adh INTEGER, id_livre INTEGER, date_emprunt TEXT, PRIMARY KEY (id_adh, id_livre));\nINSERT INTO adherent VALUES (1,'Lina'),(2,'Tom'),(3,'Sara');\nINSERT INTO livre VALUES (1,'Dune'),(2,'Emma'),(3,'Heidi');\nINSERT INTO emprunt VALUES (1,1,'02/12'),(1,2,'03/12'),(2,1,'04/12');\n";
const _QB = (id, n, q, hint, sol, o) => ({ id, n, q, hint, start: _MED + '-- ta requête ici\n', sol: _MED + sol + '\n', tests: [{ suffix: '', o }, { suffix: '', o }] });
/* Parcours « Bases de données (Merise) » — MCD, MCT, MLD, MPD */
registerTrack({
  id: 'bdd', ed: 'sql', grp: 'data', n: 'Bases de données (Merise)', ic: '🧩', col: '#8e5bd0', off: 'eng',
  d: 'Dessine une base de données avant de la construire : MCD, MCT, MLD, MPD.',
  lessons: [
    { id: 'cestquoi', n: 'C’est quoi une base de données ?', ic: '🗃️',
      intro: 'Une base de données range des informations pour les retrouver vite.',
      story: [
        { say: 'Salut ! Moi c’est Xil le renard 🦊. Aujourd’hui, on apprend à ranger des informations comme un pro.' },
        { h: 'Image : le classeur de l’école' },
        { p: 'Imagine le classeur de ta maîtresse. Il y a une fiche par élève. Sur chaque fiche : le nom, l’âge, la classe.' },
        { fig: Fig.scene([{ e: '🗄️', t: 'le classeur' }, { e: '📄', t: 'une fiche' }, { e: '🧒', t: 'un élève' }], { cap: 'Un classeur contient des fiches. Chaque fiche parle d’une chose.' }) },
        { p: 'Une **base de données** (BDD), c’est un grand classeur dans l’ordinateur. On y met des informations bien rangées.' },
        { h: 'Pourquoi pas un simple cahier ?' },
        { p: 'Dans un cahier, retrouver « tous les élèves de 11 ans » prend du temps. Dans une base de données, l’ordinateur répond en un clin d’œil.' },
        { fig: Fig.compare({ t: 'Cahier', l: ['Chercher à la main', 'Fautes de frappe', 'Doublons'] }, { t: 'Base de données', l: ['Réponse immédiate', 'Règles de rangement', 'Chaque info 1 fois'] }, { cap: 'Une base de données est plus rapide et plus sûre.' }) },
        { h: 'Le vrai vocabulaire' },
        { ex: 'Une table', p: 'Une **table** ressemble à un tableau. Chaque **ligne** est une fiche. Chaque **colonne** est un renseignement.', fig: Fig.table('ELEVE', ['id', 'nom', 'age'], [[1, 'Lina', 12], [2, 'Tom', 11], [3, 'Sara', 12]], { pk: 0, hl: [[1, 1]], cap: 'Ligne 2 = la fiche de Tom.' }) },
        { tip: 'Ligne = une chose (un élève). Colonne = un renseignement (l’âge).' },
        { warn: 'Ne confonds pas « base de données » (le classeur entier) et « table » (un seul tableau dedans).' },
        { recap: ['Une base de données range des informations.', 'Elle est faite de tables.', 'Une ligne = une fiche, une colonne = un renseignement.'] }
      ],
      ex: [
        { id: 'cestquoi_q1', n: 'Ligne ou colonne ?', kind: 'qcm', q: 'Dans la table ELEVE, que représente UNE ligne ?', choices: ['Un renseignement (l’âge)', 'Une fiche (un élève)', 'La base entière'], ans: 1, hint: 'Pense à une fiche du classeur.', why: 'Une ligne est une fiche : toutes les infos d’un seul élève.' },
        { id: 'cestquoi_q2', n: 'Le bon mot', kind: 'qcm', q: 'Comment s’appelle « age » dans la table ELEVE ?', choices: ['Une colonne', 'Une table', 'Une base'], ans: 0, hint: 'C’est un renseignement qui revient sur chaque fiche.', why: 'age est une colonne (aussi appelée attribut).' }
      ] },

    { id: 'entites', n: 'Entités et attributs', ic: '🧱',
      intro: 'Une entité est une chose du monde ; ses attributs la décrivent.',
      story: [
        { say: 'Avant de construire une base, on la dessine ! Comme on fait un plan avant de bâtir une maison.' },
        { h: 'Image : les personnages d’un jeu' },
        { p: 'Dans un jeu vidéo, il y a des joueurs, des armes, des niveaux. Chaque sorte de chose est une **entité**.' },
        { fig: Fig.scene([{ e: '🧑‍🎮', t: 'JOUEUR' }, { e: '🗡️', t: 'ARME' }, { e: '🏰', t: 'NIVEAU' }], { cap: 'Trois entités : JOUEUR, ARME, NIVEAU.' }) },
        { p: 'Un **attribut**, c’est un renseignement sur l’entité : le pseudo du joueur, son score, sa couleur.' },
        { ex: 'L’entité JOUEUR', p: 'Dans le dessin, le nom est en haut, les attributs en dessous.', fig: Fig.entity('JOUEUR', ['id_joueur', 'pseudo', 'score']) },
        { h: 'L’identifiant' },
        { p: 'Deux joueurs peuvent avoir le même pseudo ! Il faut un **identifiant** : une valeur unique, comme un numéro de carte d’identité.' },
        { p: 'On le souligne. Dans le dessin, c’est le premier attribut. Plus tard, il deviendra la **clé primaire**.' },
        { fig: Fig.table('JOUEUR', ['id_joueur', 'pseudo', 'score'], [[1, 'Zoé', 80], [2, 'Zoé', 55]], { pk: 0, cap: 'Deux Zoé, mais deux numéros différents.' }) },
        { tip: 'Bon identifiant : unique, jamais vide, qui ne change pas. Un simple numéro marche très bien.' },
        { warn: 'Ne mets pas « l’âge » comme attribut s’il change chaque année : préfère la date de naissance.' },
        { recap: ['Entité = une sorte de chose.', 'Attribut = un renseignement sur elle.', 'Identifiant = valeur unique, souligné.'] }
      ],
      ex: [
        { id: 'entites_q1', n: 'Entité ou attribut ?', kind: 'qcm', q: 'Pour une bibliothèque : lequel est une ENTITÉ ?', choices: ['titre', 'LIVRE', 'nombre_de_pages'], ans: 1, hint: 'Une entité est une chose entière, pas un détail.', why: 'LIVRE est une chose ; titre et nombre_de_pages la décrivent.' },
        { id: 'entites_q2', n: 'Le bon identifiant', kind: 'qcm', q: 'Quel attribut est le meilleur identifiant d’un ÉLÈVE ?', choices: ['prénom', 'classe', 'numéro_élève'], ans: 2, hint: 'Il faut quelque chose d’unique.', why: 'Deux élèves peuvent partager un prénom ou une classe, pas un numéro.' },
        { id: 'entites_q3', n: 'Compter les attributs', kind: 'qcm', q: 'L’entité CHAT a : id_chat, nom, race, couleur. Combien a-t-elle d’attributs ?', choices: ['3', '4', '5'], ans: 1, hint: 'Compte aussi l’identifiant.', why: 'L’identifiant est un attribut : 4 au total.' }
      ] },

    { id: 'assoc', n: 'Associations et cardinalités', ic: '🔗',
      intro: 'Les entités sont liées par des associations ; les cardinalités disent combien.',
      story: [
        { say: 'Les choses ne vivent pas seules : un élève va dans une classe. On appelle ça une association.' },
        { h: 'Image : la cantine' },
        { p: 'Un élève mange à une cantine. Le lien entre les deux, c’est le verbe : l’élève « mange » à la cantine. Ce verbe est une **association**.' },
        { fig: Fig.flow(['🧒 ÉLÈVE', '➡ appartient à', '🏫 CLASSE'], { cap: 'Association = un verbe entre deux entités.' }) },
        { h: 'Les cardinalités : « combien ? »' },
        { p: 'On pose deux questions, une par côté. **Minimum** et **maximum**. On écrit (min,max).' },
        { p: 'Valeurs de min : **0** (peut-être aucun) ou **1** (au moins un). Valeurs de max : **1** (un seul) ou **n** (plusieurs).' },
        { ex: 'Élève et classe', p: 'Un élève est dans 1 seule classe : (1,1). Une classe peut avoir 0 à plusieurs élèves : (0,n).', fig: Fig.mcd({ ents: [{ n: 'ELEVE', a: ['id_eleve', 'nom'], at: [0, 0] }, { n: 'CLASSE', a: ['id_classe', 'salle'], at: [2, 0] }], rels: [{ from: 0, to: 1, n: 'APPARTENIR', cf: '1,1', ct: '0,n' }] }) },
        { tip: 'Pour trouver la cardinalité d’un côté, demande : « Un élève appartient à combien de classes ? » → exactement 1 → (1,1).' },
        { ex: 'Le même dessin, lu à l’envers', p: '« Une classe contient combien d’élèves ? » Au minimum 0 (classe vide), au maximum plusieurs : (0,n).' },
        { warn: 'Ne mélange pas les deux côtés : (1,1) près d’ELEVE parle des élèves, (0,n) près de CLASSE parle des classes.' },
        { recap: ['Association = un verbe qui relie des entités.', 'Cardinalité (min,max) : combien de fois on participe.', 'min vaut 0 ou 1 ; max vaut 1 ou n.'] }
      ],
      ex: [
        { id: 'assoc_q1', n: 'Lire (1,1)', kind: 'qcm', q: 'Un élève a la cardinalité (1,1) avec CLASSE. Ça veut dire :', choices: ['Il peut être dans plusieurs classes', 'Il est dans exactement une classe', 'Il peut ne pas avoir de classe'], ans: 1, hint: 'min = 1 et max = 1.', why: '(1,1) : au moins une et au plus une, donc exactement une.' },
        { id: 'assoc_q2', n: 'Lire (0,n)', kind: 'qcm', q: 'Une CLASSE a (0,n) avec ELEVE. Ça veut dire :', choices: ['Exactement 1 élève', 'De 0 à plusieurs élèves', 'Au moins 1 élève'], ans: 1, hint: 'n = plusieurs, 0 = peut être vide.', why: '(0,n) : aucun minimum, plusieurs au maximum.' },
        { id: 'assoc_q3', n: 'Écrire la cardinalité', kind: 'qcm', q: 'Un LIVRE est écrit par au moins 1 auteur, et peut en avoir plusieurs. Cardinalité côté LIVRE ?', choices: ['(0,1)', '(1,n)', '(1,1)'], ans: 1, hint: 'Minimum 1, maximum plusieurs.', why: '(1,n) = au moins un, plusieurs possibles.' }
      ] },

    { id: 'mcd', n: 'Le MCD complet', ic: '🗺️',
      intro: 'Le MCD dessine entités, associations et cardinalités.',
      story: [
        { say: 'Maintenant, on assemble tout : c’est le MCD, le plan de notre base !' },
        { p: 'MCD veut dire **Modèle Conceptuel de Données**. « Conceptuel » = on pense à l’idée, pas à l’ordinateur.' },
        { h: 'Un exemple : la médiathèque' },
        { p: 'Un adhérent emprunte des livres. Un livre est emprunté par des adhérents (au fil du temps).' },
        { fig: Fig.mcd({ ents: [{ n: 'ADHERENT', a: ['id_adh', 'nom'], at: [0, 0] }, { n: 'LIVRE', a: ['id_livre', 'titre'], at: [2, 0] }], rels: [{ from: 0, to: 1, n: 'EMPRUNTER', cf: '0,n', ct: '0,n', a: ['date_emprunt'] }] }, { cap: 'Une association peut avoir ses propres attributs.' }) },
        { p: 'Ici, la date appartient à l’emprunt, pas au livre ni à l’adhérent : elle est portée par l’association.' },
        { h: 'Les trois types d’associations' },
        { fig: Fig.compare({ t: '1 – n', l: ['Élève → Classe', 'un seul côté a n'] }, { t: 'n – n', l: ['Adhérent ↔ Livre', 'les deux côtés ont n'] }, { cap: 'Le type se lit avec les max : 1 ou n de chaque côté.' }) },
        { tip: 'Si les deux max valent n, c’est une association « plusieurs à plusieurs ». Elle demandera un traitement spécial plus tard.' },
        { warn: 'Ne mets pas deux fois la même information : si le nom de la classe est dans CLASSE, ne le recopie pas dans ELEVE.' },
        { recap: ['MCD = plan conceptuel de la base.', 'Entités + associations + cardinalités.', 'Une association peut porter des attributs.'] }
      ],
      ex: [
        { id: 'mcd_q1', n: 'Où va la date ?', kind: 'qcm', q: 'Dans « un adhérent emprunte un livre », où range-t-on la date d’emprunt ?', choices: ['Dans ADHERENT', 'Dans LIVRE', 'Dans l’association EMPRUNTER'], ans: 2, hint: 'La date dépend des deux à la fois.', why: 'Elle dépend du couple adhérent + livre : on la met dans l’association.' },
        { id: 'mcd_q2', n: 'Type d’association', kind: 'qcm', q: 'ADHERENT (0,n) – EMPRUNTER – (0,n) LIVRE est une association :', choices: ['1 – 1', '1 – n', 'n – n'], ans: 2, hint: 'Regarde les deux maximums.', why: 'n des deux côtés : plusieurs à plusieurs.' },
        { id: 'mcd_q3', n: 'Que veut dire MCD ?', kind: 'qcm', q: 'MCD signifie :', choices: ['Modèle Conceptuel de Données', 'Méthode de Calcul Directe', 'Mémoire Centrale Digitale'], ans: 0, hint: 'Pense à « plan ».', why: 'Modèle Conceptuel de Données.' }
      ] }
    ,{ id: 'mct', n: 'Le MCT : les traitements', ic: '⚙️',
      intro: 'Le MCT décrit ce qui se passe : événements, opérations, résultats.',
      story: [
        { say: 'Le MCD montre les informations. Le MCT montre l’action : qui fait quoi, et quand ?' },
        { h: 'Image : une recette' },
        { p: 'Une recette dit : « quand les invités arrivent, on prépare le plat, et on obtient un repas ». Le **MCT** (Modèle Conceptuel des Traitements) raconte pareil l’activité d’une organisation.' },
        { fig: Fig.flow(['📨 Événement', '⚙️ Opération', '✅ Résultat'], { cap: 'Un événement déclenche une opération qui produit un résultat.' }) },
        { h: 'Les trois mots à connaître' },
        { p: 'Un **événement** : ce qui déclenche (« un adhérent demande un livre »). Une **opération** : ce que l’on fait (« enregistrer l’emprunt »). Un **résultat** : ce qui sort (« le livre est prêté »).' },
        { ex: 'La médiathèque', p: 'Voici un petit MCT du prêt d’un livre.', fig: Fig.flow(['📨 Demande de prêt', '⚙️ Vérifier la carte', '⚙️ Enregistrer l’emprunt', '✅ Livre prêté'], { v: true, cap: 'Les opérations utilisent des données du MCD (adhérent, livre).' }) },
        { h: 'Règle d’émission' },
        { p: 'Parfois un résultat dépend d’une condition. Exemple : si la carte est valide, on prête ; sinon on refuse. On appelle ça la **règle d’émission**.' },
        { tip: 'Pour un événement, demande-toi : « Qu’est-ce qui lance l’action ? ». Pour un résultat : « Qu’est-ce qui en sort ? ».' },
        { warn: 'Une opération ne s’arrête pas à « faire un truc » : elle a toujours un événement avant et un résultat après.' },
        { recap: ['MCT = les traitements de l’organisation.', 'Événement → opération → résultat.', 'Une règle d’émission décide quel résultat sort.'] }
      ],
      ex: [
        { id: 'mct_q1', n: 'Événement ?', kind: 'qcm', q: 'Lequel est un ÉVÉNEMENT ?', choices: ['Enregistrer la commande', 'Un client passe commande', 'Commande enregistrée'], ans: 1, hint: 'Un événement déclenche tout.', why: 'Le client qui passe commande lance le traitement.' },
        { id: 'mct_q2', n: 'Opération ?', kind: 'qcm', q: 'Lequel est une OPÉRATION ?', choices: ['Facture envoyée', 'Vérifier le stock', 'Le client arrive'], ans: 1, hint: 'C’est un verbe d’action.', why: 'Vérifier le stock est une action ; les deux autres sont des événement/résultat.' },
        { id: 'mct_q3', n: 'Quel modèle ?', kind: 'qcm', q: 'Quel modèle décrit « ce qui se passe » et non « ce qu’on range » ?', choices: ['MCD', 'MCT', 'MLD'], ans: 1, hint: 'T comme Traitements.', why: 'Le MCT décrit les traitements ; le MCD décrit les données.' }
      ] },

    { id: 'mld', n: 'Du MCD au MLD', ic: '🔄',
      intro: 'On transforme le MCD en tables avec clés primaires et étrangères.',
      story: [
        { say: 'On passe du dessin aux vraies tables. C’est le MLD, le Modèle Logique de Données.' },
        { h: 'Image : traduire' },
        { p: 'Le MCD est une idée en français. Le **MLD** est la même idée « traduite » en tables, pour une base relationnelle.' },
        { fig: Fig.flow(['🗺️ MCD', '➡ règles', '📊 MLD'], { cap: 'On applique des règles pour passer de l’un à l’autre.' }) },
        { h: 'Règle 1 : une entité devient une table' },
        { p: 'Chaque entité devient une table. Son identifiant devient la **clé primaire** (PK 🔑) : elle identifie chaque ligne.' },
        { h: 'Règle 2 : l’association 1–n' },
        { p: 'Pour (1,1)–(0,n), la clé primaire du côté « n » est copiée dans la table du côté « 1 ». Cette copie s’appelle la **clé étrangère** (FK 🔗).' },
        { ex: 'ELEVE et CLASSE', p: 'Un élève est dans 1 classe : on met l’identifiant de la classe dans la table ELEVE.', fig: Fig.table('ELEVE', ['id_eleve', 'nom', 'id_classe'], [[1, 'Lina', 10], [2, 'Tom', 10], [3, 'Sara', 11]], { pk: 0, fk: [2], cap: '🔑 clé primaire, 🔗 clé étrangère qui pointe vers CLASSE.' }) },
        { fig: Fig.table('CLASSE', ['id_classe', 'salle'], [[10, 'B12'], [11, 'C03']], { pk: 0 }) },
        { p: 'Lina et Tom ont id_classe = 10 : ils sont dans la classe de la salle B12.' },
        { tip: 'On écrit souvent : ELEVE(**id_eleve**, nom, #id_classe). Le gras = clé primaire, le # = clé étrangère.' },
        { warn: 'La clé étrangère va toujours du côté « 1 » (celui qui a un maximum de 1), pas du côté « n ».' },
        { recap: ['Entité → table, identifiant → clé primaire.', 'Association 1–n : la clé primaire passe en clé étrangère.', 'La clé étrangère se met du côté « 1 ».'] }
      ],
      ex: [
        { id: 'mld_q1', n: 'Où va la clé ?', kind: 'qcm', q: 'ELEVE (1,1)–APPARTENIR–(0,n) CLASSE. Où met-on la clé étrangère ?', choices: ['Dans CLASSE', 'Dans ELEVE', 'Dans une 3e table'], ans: 1, hint: 'Côté du maximum 1.', why: 'L’élève n’a qu’une classe : on stocke id_classe dans ELEVE.' },
        { id: 'mld_q2', n: 'Table CLASSE', kind: 'run', q: 'Crée la table `classe` avec `id_classe` (entier, clé primaire) et `salle` (texte).', hint: 'CREATE TABLE classe (id_classe INTEGER PRIMARY KEY, salle TEXT);',
          start: '-- écris ta table ici\n', sol: 'CREATE TABLE classe (id_classe INTEGER PRIMARY KEY, salle TEXT);\n',
          tests: [{ suffix: "INSERT INTO classe VALUES (1,'B12'); SELECT id_classe, salle FROM classe;", o: 'id_classe | salle\n1 | B12' }, { suffix: "INSERT INTO classe VALUES (7,'C03'),(8,'A01'); SELECT salle FROM classe ORDER BY id_classe;", o: 'salle\nC03\nA01' }] },
        { id: 'mld_q3', n: 'Table ELEVE', kind: 'run', q: 'La table `classe` existe déjà. Crée `eleve` : `id_eleve` (clé primaire), `nom` (texte), `id_classe` (entier, clé étrangère vers classe).', hint: 'FOREIGN KEY (id_classe) REFERENCES classe(id_classe)',
          start: 'CREATE TABLE classe (id_classe INTEGER PRIMARY KEY, salle TEXT);\n-- crée eleve ici\n',
          sol: 'CREATE TABLE classe (id_classe INTEGER PRIMARY KEY, salle TEXT);\nCREATE TABLE eleve (id_eleve INTEGER PRIMARY KEY, nom TEXT, id_classe INTEGER, FOREIGN KEY (id_classe) REFERENCES classe(id_classe));\n',
          tests: [{ suffix: "INSERT INTO classe VALUES (10,'B12'); INSERT INTO eleve VALUES (1,'Lina',10); SELECT e.nom, c.salle FROM eleve e JOIN classe c ON e.id_classe=c.id_classe;", o: 'nom | salle\nLina | B12' }, { suffix: "INSERT INTO classe VALUES (1,'A'),(2,'B'); INSERT INTO eleve VALUES (1,'Tom',2),(2,'Zoé',1); SELECT e.nom, c.salle FROM eleve e JOIN classe c ON e.id_classe=c.id_classe ORDER BY e.id_eleve;", o: 'nom | salle\nTom | B\nZoé | A' }] }
      ] },

    { id: 'nn', n: 'Association plusieurs-à-plusieurs', ic: '🕸️',
      intro: 'Une association n–n devient une table associative.',
      story: [
        { say: 'Quand les deux côtés ont « n », une seule clé étrangère ne suffit pas. On crée une table au milieu !' },
        { h: 'Image : les copains et les jeux' },
        { p: 'Chaque enfant joue à plusieurs jeux. Chaque jeu a plusieurs joueurs. Impossible de noter ça dans une seule case.' },
        { fig: Fig.scene([{ e: '🧒', t: 'Lina' }, { e: '🎲', t: 'jeu de dés' }, { e: '⚽', t: 'foot' }], { cap: 'Lina joue à deux jeux, et le foot a plusieurs joueurs.' }) },
        { h: 'La table associative' },
        { p: 'On crée une **table associative** : une ligne = un lien. Elle contient les deux clés étrangères. Ensemble, elles forment la clé primaire.' },
        { ex: 'EMPRUNT', p: 'Chaque ligne dit : tel adhérent a emprunté tel livre, à telle date.', fig: Fig.table('EMPRUNT', ['id_adh', 'id_livre', 'date'], [[1, 5, '02/12'], [1, 6, '02/12'], [2, 5, '03/12']], { pk: [0, 1], fk: [0, 1], cap: 'L’attribut de l’association (date) va dans cette table.' }) },
        { tip: 'Pour un MCD à 2 entités n–n, le MLD a 3 tables : les 2 entités + la table associative.' },
        { warn: 'Ne mets pas plusieurs valeurs dans une même case (« 5, 6 ») : une case = une valeur.' },
        { recap: ['Association n–n → une nouvelle table.', 'Elle contient les 2 clés étrangères.', 'Les attributs de l’association y sont rangés.'] }
      ],
      ex: [
        { id: 'nn_q1', n: 'Combien de tables ?', kind: 'qcm', q: 'ELEVE n–n ACTIVITE. Combien de tables dans le MLD ?', choices: ['2', '3', '4'], ans: 1, hint: 'Les deux entités plus une.', why: '2 tables d’entités + 1 table associative = 3.' },
        { id: 'nn_q2', n: 'Table INSCRIPTION', kind: 'run', q: 'Crée `inscription` avec `id_eleve` et `id_activite` (entiers), dont la paire est la clé primaire.', hint: 'PRIMARY KEY (id_eleve, id_activite)',
          start: '-- écris ta table ici\n', sol: 'CREATE TABLE inscription (id_eleve INTEGER, id_activite INTEGER, PRIMARY KEY (id_eleve, id_activite));\n',
          tests: [{ suffix: "INSERT INTO inscription VALUES (1,5),(1,6),(2,5); SELECT COUNT(*) AS n FROM inscription;", o: 'n\n3' }, { suffix: "INSERT INTO inscription VALUES (1,5); INSERT OR IGNORE INTO inscription VALUES (1,5); SELECT COUNT(*) AS n FROM inscription;", o: 'n\n1' }] }
      ] },

    { id: 'mpd', n: 'Le MPD et les types', ic: '💾',
      intro: 'Le MPD choisit les vrais types de données pour un logiciel précis.',
      story: [
        { say: 'Dernière étape : on choisit le logiciel et on écrit les vraies tables !' },
        { p: 'Le **MPD** (Modèle Physique de Données) est le MLD adapté à un logiciel précis (SQLite, MySQL…). On choisit les **types** et on écrit le code SQL.' },
        { fig: Fig.flow(['🗺️ MCD', '📊 MLD', '💾 MPD'], { cap: 'Idée → tables → code qui marche.' }) },
        { h: 'Les types courants' },
        { fig: Fig.table('Types', ['Donnée', 'Type SQL'], [['un nombre entier', 'INTEGER'], ['un nombre à virgule', 'REAL'], ['du texte', 'TEXT / VARCHAR'], ['une date', 'DATE']], { cap: 'Les noms varient un peu selon le logiciel.' }) },
        { ex: 'Du MLD au code', p: 'ELEVE(**id_eleve**, nom, #id_classe) devient :', code: 'CREATE TABLE eleve (\n  id_eleve INTEGER PRIMARY KEY,\n  nom TEXT NOT NULL,\n  id_classe INTEGER,\n  FOREIGN KEY (id_classe) REFERENCES classe(id_classe)\n);', run: false },
        { tip: '`NOT NULL` oblige à remplir la colonne. Utile pour un nom, jamais pour une info facultative.' },
        { warn: 'Ne stocke jamais un numéro de téléphone en INTEGER : le 0 du début disparaîtrait. Utilise du texte.' },
        { recap: ['MPD = MLD + choix du logiciel et des types.', 'On écrit les CREATE TABLE.', 'NOT NULL, PRIMARY KEY et FOREIGN KEY protègent les données.'] }
      ],
      ex: [
        { id: 'mpd_q1', n: 'Quel modèle ?', kind: 'qcm', q: 'Quel modèle parle déjà du logiciel (SQLite, MySQL) ?', choices: ['MCD', 'MLD', 'MPD'], ans: 2, hint: 'P comme Physique.', why: 'Le MPD est le plus proche de la machine.' },
        { id: 'mpd_q2', n: 'Le bon type', kind: 'qcm', q: 'Quel type pour un numéro de téléphone « 06 12 34 56 78 » ?', choices: ['INTEGER', 'TEXT', 'REAL'], ans: 1, hint: 'Le 0 du début doit rester.', why: 'En nombre, le 0 initial disparaît. On utilise du texte.' },
        { id: 'mpd_q3', n: 'Table obligatoire', kind: 'run', q: 'Crée `livre` : `id_livre` (clé primaire), `titre` (texte, obligatoire) et `pages` (entier).', hint: 'titre TEXT NOT NULL',
          start: '-- écris ta table ici\n', sol: 'CREATE TABLE livre (id_livre INTEGER PRIMARY KEY, titre TEXT NOT NULL, pages INTEGER);\n',
          tests: [{ suffix: "INSERT INTO livre VALUES (1,'Dune',412); SELECT titre, pages FROM livre;", o: 'titre | pages\nDune | 412' }, { suffix: "INSERT OR IGNORE INTO livre (id_livre, titre) VALUES (2, NULL); SELECT COUNT(*) AS n FROM livre;", o: 'n\n0' }] }
      ] },

    { id: 'norm', n: 'Bien ranger : la normalisation', ic: '🧹',
      intro: 'Éviter les doublons avec les formes normales 1FN, 2FN, 3FN.',
      story: [
        { say: 'Une bonne base ne répète jamais la même info. Ranger sans doublons, c’est normaliser !' },
        { h: 'Image : le sac d’école' },
        { p: 'Si tu écris ton adresse sur chaque cahier, quand tu déménages tu dois tout changer. Mieux vaut l’écrire UNE fois sur une fiche.' },
        { fig: Fig.compare({ t: 'Avant', l: ['Adresse partout', 'Erreurs possibles'] }, { t: 'Après', l: ['Adresse 1 fois', 'Un seul endroit'] }, { cap: 'Une info = un seul endroit.' }) },
        { h: '1FN : une case = une valeur' },
        { p: 'Première forme normale : chaque case contient **une seule** valeur, pas une liste.' },
        { fig: Fig.compare({ t: 'Mauvais', l: ['Lina | foot, judo'] }, { t: '1FN', l: ['Lina | foot', 'Lina | judo'] }, { cap: 'Une valeur par case.' }) },
        { h: '2FN et 3FN' },
        { p: '**2FN** : chaque attribut dépend de TOUTE la clé (pas d’un morceau). **3FN** : un attribut ne dépend que de la clé, pas d’un autre attribut.' },
        { ex: 'Un défaut 3FN', p: 'Si ELEVE contient la salle de la classe, la salle dépend de la classe, pas de l’élève. On la déplace dans CLASSE.', fig: Fig.compare({ t: 'ELEVE (mauvais)', l: ['id_eleve', 'nom', 'id_classe', 'salle'] }, { t: 'Séparé', l: ['ELEVE(id, nom, #classe)', 'CLASSE(id, salle)'] }) },
        { tip: 'Phrase magique : chaque attribut dépend « de la clé, de toute la clé, et rien que de la clé ».' },
        { recap: ['1FN : une valeur par case.', '2FN : dépend de toute la clé.', '3FN : dépend de la clé seulement, pas d’un autre attribut.'] }
      ],
      ex: [
        { id: 'norm_q1', n: 'Reconnaître 1FN', kind: 'qcm', q: 'Quelle case viole la 1FN ?', choices: ['"Lina"', '"foot, judo"', '"12"'], ans: 1, hint: 'Cherche la liste.', why: 'Deux valeurs dans une case : il faut une ligne par valeur.' },
        { id: 'norm_q2', n: 'Reconnaître 3FN', kind: 'qcm', q: 'Dans ELEVE(id, nom, id_classe, salle_classe), quel défaut ?', choices: ['salle_classe dépend de id_classe', 'nom est en double', 'id n’est pas unique'], ans: 0, hint: 'La salle dépend de la classe.', why: 'Un attribut dépend d’un autre attribut : on le déplace dans CLASSE.' },
        { id: 'norm_q3', n: 'La phrase magique', kind: 'qcm', q: 'Chaque attribut dépend de « la clé, toute la clé, et rien que la clé ». Ça résume :', choices: ['1FN seulement', '2FN et 3FN', 'le MCT'], ans: 1, hint: 'Toute la clé… rien que la clé.', why: '« Toute la clé » = 2FN, « rien que la clé » = 3FN.' }
      ] }

    ,{ id: 'dico', n: 'Le dictionnaire de données', ic: '📚', intro: 'Un tableau qui décrit chaque information : nom, type, taille, règle.',
      story: [
        { say: 'Avant de dessiner, on fait la liste de TOUT ce qu’on veut ranger. C’est le dictionnaire de données !' },
        { h: 'Image : la liste de courses' },
        { p: 'Avant d’aller au magasin, tu écris la liste : « lait, 2 litres », « pain, 1 »… Le **dictionnaire de données** est la liste de toutes les informations d’un projet.' },
        { fig: Fig.table('Dictionnaire (extrait)', ['code', 'signification', 'type', 'taille'], [['nom_adh', 'nom de l’adhérent', 'texte', '30'], ['date_nais', 'date de naissance', 'date', '–'], ['titre', 'titre du livre', 'texte', '60'], ['nb_pages', 'nombre de pages', 'entier', '–']], { cap: 'Chaque ligne = une information.' }) },
        { h: 'Comment bien nommer ?' },
        { p: 'Un code court, sans espace ni accent, qui dit ce que c’est : `nom_adh` plutôt que `x`. On note aussi son **type** : texte, entier, date…' },
        { fig: Fig.compare({ t: 'Bien', l: ['nom_adh', 'date_emprunt', 'prix_ht'] }, { t: 'À éviter', l: ['x', 'La Date !', 'le prix (€)'] }, { cap: 'Clair, court, sans accents ni espaces.' }) },
        { h: 'À quoi ça sert ?' },
        { p: 'On s’en sert pour **trouver les entités** : on regroupe les informations qui parlent de la même chose (nom_adh, date_nais → ADHERENT) et on repère celles qui sont calculables (à ne pas stocker).' },
        { fig: Fig.scene([{ e: '📝', t: 'liste des infos' }, { e: '🗂️', t: 'regrouper par sujet' }, { e: '🧱', t: 'entités du MCD' }], { cap: 'Du dictionnaire au MCD.' }) },
        { tip: 'Une information qu’on peut calculer (l’âge à partir de la date de naissance) ne se stocke pas.' },
        { warn: 'Ne mets pas deux informations dans une seule (« adresse complète ») : sépare rue, code postal, ville.' },
        { recap: ['Dictionnaire = liste de toutes les informations.', 'Code, signification, type, taille.', 'On regroupe par sujet pour trouver les entités.'] }],
      ex: [
        { id: 'dico_q1', n: 'À stocker ou pas ?', kind: 'qcm', q: 'Laquelle de ces informations ne doit PAS être stockée (elle se calcule) ?', choices: ['date de naissance', 'âge', 'nom'], ans: 1, hint: 'Elle change chaque année.', why: 'L’âge se calcule à partir de la date de naissance.' },
        { id: 'dico_q2', n: 'Bien nommer', kind: 'qcm', q: 'Quel est le meilleur code pour « la date d’emprunt » ?', choices: ['Date d’emprunt', 'date_emprunt', 'd'], ans: 1, hint: 'Court, clair, sans espace.', why: 'date_emprunt : clair, sans espace ni accent.' },
        { id: 'dico_q3', n: 'Quel type ?', kind: 'qcm', q: 'Quel type pour « nombre de pages » ?', choices: ['texte', 'entier', 'date'], ans: 1, hint: 'On peut compter dessus.', why: 'Un nombre de pages est un entier.' }] },

    { id: 'etude', n: 'Étude de cas : la médiathèque', ic: '🏛️', intro: 'On construit toute la base de la médiathèque, du dessin aux tables.',
      story: [
        { say: 'On met tout ensemble ! Une vraie petite base de données, étape par étape.' },
        { h: 'Étape 1 : le MCD' },
        { p: 'Un adhérent emprunte des livres. Un livre est emprunté par plusieurs adhérents au cours du temps. La date est portée par l’emprunt.' },
        { fig: Fig.mcd({ ents: [{ n: 'ADHERENT', a: ['id_adh', 'nom'], at: [0, 0] }, { n: 'LIVRE', a: ['id_livre', 'titre'], at: [2, 0] }], rels: [{ from: 0, to: 1, n: 'EMPRUNTER', cf: '0,n', ct: '0,n', a: ['date_emprunt'] }] }) },
        { h: 'Étape 2 : le MLD' },
        { p: 'Deux entités → deux tables. L’association n–n → une table associative avec les deux clés étrangères.' },
        { fig: Fig.table('EMPRUNT', ['id_adh', 'id_livre', 'date_emprunt'], [[1, 1, '02/12'], [1, 2, '03/12'], [2, 1, '04/12']], { pk: [0, 1], fk: [0, 1], cap: 'La table associative.' }) },
        { p: 'On écrit le MLD : ADHERENT(**id_adh**, nom) · LIVRE(**id_livre**, titre) · EMPRUNT(**#id_adh, #id_livre**, date_emprunt).' },
        { h: 'Étape 3 : le MPD en SQL' },
        { code: 'CREATE TABLE adherent (id_adh INTEGER PRIMARY KEY, nom TEXT);\nCREATE TABLE livre (id_livre INTEGER PRIMARY KEY, titre TEXT);\nCREATE TABLE emprunt (\n  id_adh INTEGER,\n  id_livre INTEGER,\n  date_emprunt TEXT,\n  PRIMARY KEY (id_adh, id_livre),\n  FOREIGN KEY (id_adh) REFERENCES adherent(id_adh),\n  FOREIGN KEY (id_livre) REFERENCES livre(id_livre)\n);\nINSERT INTO adherent VALUES (1, \'Lina\');\nSELECT nom FROM adherent;', out: 'nom\nLina' },
        { tip: 'Crée d’abord les tables « du côté 1 » (adherent, livre), puis la table associative.' },
        { warn: 'Si tu crées emprunt avant adherent, la clé étrangère pointerait vers une table inexistante.' },
        { recap: ['MCD → MLD → MPD (SQL).', 'n–n devient une table associative.', 'Ordre de création : les tables référencées d’abord.'] }],
      ex: [
        { id: 'etude_q1', n: 'Combien de tables ?', kind: 'qcm', q: 'Pour ADHERENT n–n LIVRE avec un attribut date, combien de tables dans le MLD ?', choices: ['2', '3', '4'], ans: 1, hint: 'Les deux entités plus le lien.', why: '2 entités + 1 table associative = 3.' },
        { id: 'etude_creer', n: 'Table EMPRUNT', q: 'Les tables `adherent` et `livre` existent déjà. Crée `emprunt` : `id_adh`, `id_livre` (entiers), `date_emprunt` (texte), clé primaire = les deux premières colonnes.', hint: 'PRIMARY KEY (id_adh, id_livre)',
          start: 'CREATE TABLE adherent (id_adh INTEGER PRIMARY KEY, nom TEXT);\nCREATE TABLE livre (id_livre INTEGER PRIMARY KEY, titre TEXT);\n-- crée emprunt ici\n',
          sol: 'CREATE TABLE adherent (id_adh INTEGER PRIMARY KEY, nom TEXT);\nCREATE TABLE livre (id_livre INTEGER PRIMARY KEY, titre TEXT);\nCREATE TABLE emprunt (id_adh INTEGER, id_livre INTEGER, date_emprunt TEXT, PRIMARY KEY (id_adh, id_livre), FOREIGN KEY (id_adh) REFERENCES adherent(id_adh), FOREIGN KEY (id_livre) REFERENCES livre(id_livre));\n',
          tests: [{ suffix: "INSERT INTO emprunt VALUES (1,1,'02/12'),(1,2,'03/12'); SELECT COUNT(*) AS n FROM emprunt;", o: 'n\n2' }, { suffix: "INSERT INTO emprunt VALUES (1,1,'02/12'); INSERT OR IGNORE INTO emprunt VALUES (1,1,'05/12'); SELECT date_emprunt FROM emprunt;", o: 'date_emprunt\n02/12' }] }] },

    { id: 'requetes', n: 'Interroger la base', ic: '🔍', intro: 'JOIN sur trois tables pour répondre à de vraies questions.',
      story: [
        { say: 'La base existe. Maintenant, posons-lui des questions en suivant les clés !' },
        { h: 'Image : suivre les fils' },
        { p: 'Pour savoir quels livres Lina a empruntés, on part de ADHERENT, on suit le fil vers EMPRUNT, puis le fil vers LIVRE.' },
        { fig: Fig.flow(['ADHERENT 🧒', '➡ EMPRUNT 🔗', '➡ LIVRE 📖'], { cap: 'Deux JOIN : un par fil.' }) },
        { ex: 'Les livres de Lina', code: _MED + "SELECT l.titre FROM adherent a JOIN emprunt e ON e.id_adh = a.id_adh JOIN livre l ON l.id_livre = e.id_livre WHERE a.nom = 'Lina' ORDER BY l.titre;", out: 'titre\nDune\nEmma' },
        { fig: Fig.table('adherent', ['id_adh', 'nom'], [[1, 'Lina'], [2, 'Tom'], [3, 'Sara']], { pk: 0 }) },
        { p: 'On lit la requête comme une histoire : « de l’adhérent a, rejoins ses emprunts e, rejoins les livres l, garde ceux de Lina ».' },
        { h: 'Compter avec LEFT JOIN' },
        { p: 'Pour inclure Sara qui n’a rien emprunté, on utilise `LEFT JOIN`, puis `COUNT` sur la colonne de droite.' },
        { code: _MED + 'SELECT a.nom, COUNT(e.id_livre) AS nb FROM adherent a LEFT JOIN emprunt e ON e.id_adh = a.id_adh GROUP BY a.nom ORDER BY a.nom;', out: 'nom | nb\nLina | 2\nSara | 0\nTom | 1' },
        { tip: 'Donne des surnoms courts aux tables (a, e, l) pour que la requête reste lisible.' },
        { warn: 'N’oublie aucun `ON` : un JOIN sans condition mélange toutes les lignes entre elles.' },
        { recap: ['On suit les clés étrangères avec JOIN … ON.', 'Plusieurs JOIN à la suite sont possibles.', 'LEFT JOIN + COUNT garde ceux qui ont 0.'] }],
      ex: [
        { id: 'requetes_q1', n: 'Quel JOIN ?', kind: 'qcm', q: 'Pour lister les adhérents même sans emprunt, on utilise :', choices: ['JOIN', 'LEFT JOIN depuis adherent', 'WHERE'], ans: 1, hint: 'Garder la table de gauche entière.', why: 'LEFT JOIN depuis adherent garde tous les adhérents.' },
        _QB('requetes_dune', 'Qui a emprunté Dune ?', "Affiche le `nom` des adhérents qui ont emprunté le livre 'Dune' (ordre alphabétique).", 'Trois tables : adherent, emprunt, livre.', "SELECT a.nom FROM adherent a JOIN emprunt e ON e.id_adh = a.id_adh JOIN livre l ON l.id_livre = e.id_livre WHERE l.titre = 'Dune' ORDER BY a.nom;", 'nom\nLina\nTom'),
        _QB('requetes_tom', 'Les livres de Tom', "Affiche le `titre` des livres empruntés par Tom.", 'Même chemin, autre filtre.', "SELECT l.titre FROM adherent a JOIN emprunt e ON e.id_adh = a.id_adh JOIN livre l ON l.id_livre = e.id_livre WHERE a.nom = 'Tom';", 'titre\nDune'),
        _QB('requetes_nb', 'Nombre d’emprunts', 'Pour chaque adhérent (même sans emprunt), affiche `nom` et `nb` (nombre d’emprunts), trié par nom.', 'LEFT JOIN puis COUNT(e.id_livre)', 'SELECT a.nom, COUNT(e.id_livre) AS nb FROM adherent a LEFT JOIN emprunt e ON e.id_adh = a.id_adh GROUP BY a.nom ORDER BY a.nom;', 'nom | nb\nLina | 2\nSara | 0\nTom | 1')] },

    { id: 'cardi2', n: 'Trouver les cardinalités', ic: '🧠', intro: 'On traduit des phrases en cardinalités.',
      story: [
        { say: 'Dernier entraînement : lire une phrase et en tirer les cardinalités !' },
        { h: 'Image : traduire' },
        { p: 'Une règle de gestion dit : « Un client passe plusieurs commandes. Une commande appartient à un seul client ». Il faut la traduire en (min,max).' },
        { fig: Fig.mcd({ ents: [{ n: 'CLIENT', a: ['id_client', 'nom'], at: [0, 0] }, { n: 'COMMANDE', a: ['id_cmd', 'date'], at: [2, 0] }], rels: [{ from: 0, to: 1, n: 'PASSER', cf: '0,n', ct: '1,1' }] }) },
        { p: 'Deux questions : « Un client passe combien de commandes ? » → de 0 à plusieurs : (0,n). « Une commande est passée par combien de clients ? » → exactement un : (1,1).' },
        { h: 'La méthode' },
        { fig: Fig.flow(['1. Choisis une entité', '2. Demande : « combien de fois participe-t-elle ? »', '3. Note min et max', '4. Fais pareil de l’autre côté'], { v: true }) },
        { ex: 'Un autre cas', p: 'Un élève suit plusieurs cours et un cours est suivi par plusieurs élèves, et un cours a au moins un élève.', fig: Fig.compare({ t: 'ELEVE', l: ['(0,n)', 'suit 0 à n cours'] }, { t: 'COURS', l: ['(1,n)', 'au moins un élève'] }) },
        { tip: 'Si le texte dit « au moins un », le min vaut 1. Si « peut ne pas », le min vaut 0.' },
        { warn: 'Le max vaut n dès qu’il peut y en avoir plusieurs, même « rarement ».' },
        { recap: ['Une question par côté.', 'min : 0 ou 1 ; max : 1 ou n.', 'Les deux max valent n → table associative.'] }],
      ex: [
        { id: 'cardi2_q1', n: 'Client et commande', kind: 'qcm', q: '« Une commande est passée par un seul client, obligatoirement. » Cardinalité côté COMMANDE ?', choices: ['(0,1)', '(1,1)', '(1,n)'], ans: 1, hint: 'Exactement un.', why: 'Obligatoire et unique : (1,1).' },
        { id: 'cardi2_q2', n: 'Un père, des enfants', kind: 'qcm', q: '« Un parent peut avoir 0 à plusieurs enfants. » Cardinalité côté PARENT ?', choices: ['(0,n)', '(1,n)', '(1,1)'], ans: 0, hint: 'Il peut en avoir zéro.', why: 'Minimum 0, maximum plusieurs : (0,n).' },
        { id: 'cardi2_q3', n: 'Cas n–n', kind: 'qcm', q: 'Un médecin soigne plusieurs patients, et un patient peut voir plusieurs médecins. Quelle conséquence dans le MLD ?', choices: ['Une clé étrangère dans PATIENT', 'Une table associative', 'Rien de spécial'], ans: 1, hint: 'Les deux max valent n.', why: 'Association n–n : table associative.' }] }

  ] });
