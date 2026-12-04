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
  ] });
