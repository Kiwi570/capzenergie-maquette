# Journal des versions · Cap ZENergie

## v2 · 30 novembre 2026

Version issue de l'audit de l'expérience et du design (document « Cap ZENergie · audit de l'expérience et du design (v1) »), puis de deux regards de directeur artistique sur l'accueil.

**Premier écran**
- L'aube en pleine page remplace le fond clair. Un grand soleil se lève et se couche derrière les collines au rythme de la cohérence cardiaque (5 s / 5 s). Le ciel se réchauffe quand il monte et s'assombrit quand il descend, et la photo de Carole dans le hublot avance et recule avec lui. « Inspirez / Expirez » s'affiche en grand au-dessus du soleil.
- Tiré vers le haut (ou touché, ou au clavier), le soleil guide six respirations sur place, avec un compteur. La section « Une minute pour respirer » est retirée de l'accueil.
- Bouton « Prendre rendez-vous » plus grand ; il ouvre directement le choix du créneau, avec la 1re séance déjà choisie.

**Accueil**
- La boussole se tourne à la main ou au doigt et se cale sur le besoin le plus proche. Sur téléphone, les besoins défilent en une rangée au-dessus d'elle.
- « Ce qui se passe sous les mains » réunit les deux savoirs :
  - à gauche, la photo des pouces de Carole sous un pied, où sept zones réflexes s'allument au passage du doigt ou d'elles-mêmes ;
  - à droite, une grande roue des cinq éléments qui tourne d'elle-même, se saisit avec de l'élan et donne la saison et l'émotion de chaque élément ;
  - les autres techniques sont résumées en trois colonnes.
- La séance en trois temps tient sur une ligne. Les tarifs mettent la 1re séance en grand et les autres formules en lignes. Les tarifs enfants sont visibles.
- Un bandeau « Noël approche : offrez une séance » apparaît du 15 novembre au 24 décembre (heure de Paris).
- Les adhésions sont écrites en une ligne au lieu de trois logos. Le portrait de Carole est dans un hublot.
- L'accueil passe de 10,9 à 9,3 écrans sur ordinateur et de 14,3 à 12,1 sur téléphone.

**Pages intérieures**
- **Accompagnements** :
  - une courbe du souffle dans le volet stress ;
  - « Où sont les tensions ? » avec une silhouette dans le volet douleurs ;
  - un curseur d'âge (durée et prix) dans le volet enfants ;
  - nouvelles illustrations ;
  - une fin de page claire, avec la salle d'attente.
- **Entreprises** :
  - la courbe du stress en quatre paliers se trace au défilement ;
  - un baromètre d'équipe (trois questions, une aiguille) oriente vers un format et prépare la demande de devis ;
  - l'en-tête et la barre du téléphone proposent « Demander un devis » au lieu de « Prendre rendez-vous ».
- **Carole** :
  - citation de Platon (« Les maux du corps sont les mots de l'âme ») au lieu de la citation de Lao Tseu, déjà à la fin de l'accueil ;
  - formations numérotées ;
  - valeurs sur une seule ligne ;
  - fin de page claire.
- **Séances et tarifs** :
  - les questions fréquentes viennent avant le rendez-vous ;
  - curseur d'âge pour les enfants ;
  - le premier jour d'ouverture est proposé d'emblée ;
  - message de fin plus clair ;
  - fin de page claire.
- **Contact** :
  - le sujet « Rendez-vous » est retiré du formulaire, au profit d'un raccourci vers la prise de rendez-vous ;
  - bouton « Ouvrir l'itinéraire ».

**Images et harmonie**
- Une seule lumière : toutes les photos du site sont étalonnées (`outils/etalonner.py`), avec moins de rouge et de prune et des ombres relevées. Le portrait sur la plage est refroidi.
- Le cabinet est recadré sur la table et la fenêtre pour l'ouverture de Séances et tarifs, sans le mur prune. Sur l'accueil, l'illustration de la table de soin accompagne « Une séance, trois temps ». La salle d'attente illustre le rendez-vous.
- Trois nouvelles illustrations Grok (soins énergétiques, réflexes archaïques, stress) remplacent des fenêtres embrumées.
- Un seul langage de cartes (fond clair, filet fin, sans ombre portée). Le hublot est réservé aux photos de personnes. Les étiquettes des modules font au moins 13 px.

**Technique**
- La fiche d'entreprise lue par Google (données structurées) porte désormais le vrai nom, le téléphone, l'adresse, les horaires et la description. En v1, elle était restée au modèle sur les sept pages.
- Version des fichiers : ?v=2. Audit complet : aucun échec ; Safari reste à vérifier sur le Mac.

## v1 · 30 novembre 2026

Première version de la maquette, direction « Cap sur l'horizon ».

- **Sept pages** : accueil, accompagnements, entreprises, Carole, séances et tarifs, contact, 404. Chaque page a sa propre ouverture : hublot et soleil, éventail de cartes, plein cadre, portrait, prix en très grand, cadran des horaires, barrière ouverte.
- **Intro** : une ligne d'horizon agitée se calme, le soleil se lève puis glisse jusqu'au soleil de la page et l'écran s'ouvre en cercle depuis lui. Transitions entre pages par un voile de nuit au bord en vague, avec le soleil et le nom de la page.
- **Outils utiles** : boussole des besoins (stress, douleurs, sport, enfants, entreprise), exercice de cohérence cardiaque de 5 s / 5 s, tarifs à rouleaux, prise de rendez-vous simulée sur les vrais horaires du cabinet, carte cadeau qui se compose, devis entreprise en trois étapes, compte à rebours de l'atelier du 15 janvier 2027, cadran « le cabinet reçoit » à l'heure de Paris.
- **Images** : vraies photos de Carole en séance, du cabinet et des événements sportifs ; 14 illustrations générées avec Grok, marquées comme telles.
- **Contenu** : uniquement des informations du site actuel ; la mention santé « ne remplace pas un traitement ni un diagnostic médical » est visible ; ce qui manque est listé dans le README.
