# Rapport d’audit

Projet : `capzenergie-maquette` · 30/11/2026 15:09:02 · 21 min · 7 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/accompagnements,/entreprises,/carole,/seances-et-tarifs,/contact,/404

## Résumé

- Statut : **33 échec(s)**
- Passe : `20261130-134816-rapide-cible` · version ?v=1
- Échecs : **33**
- À regarder : **84**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (42), films d’ouverture (12), films de transition (12), bords de l’écran (6), intro accélérable et passable (7), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (6), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (14), souris immobile (4), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 6 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (6)

- **image de partage** — `accompagnements.html` — fichier introuvable : /assets/partage/accompagnements-fr.jpg
- **image de partage** — `carole.html` — fichier introuvable : /assets/partage/carole-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `entreprises.html` — fichier introuvable : /assets/partage/entreprises-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `seances-et-tarifs.html` — fichier introuvable : /assets/partage/seances-et-tarifs-fr.jpg

### débordement horizontal (1)

- **débordement horizontal** — `/` — page large de 491 px pour un écran de 489 px _(390×844 normal, 390×844 sansWebgl)_

### textes qui se chevauchent (9)

- **textes qui se chevauchent** — `/` — section#debut > div.ouv-accueil-texte:nth-of-type(1) > p.ouv-info.ouv-apparait:nth-of-type(4) > strong « 1re séance · 1 h 30 · 90 € » — avec section#debut > div.ouv-accueil-texte:nth-of-type(1) > p.ouv-info.ouv-apparait:nth-of-type(4) > span.masque-ecran-tres-bas « · Au cabinet, en entreprise ou à distance » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnements` — section#stress-emotions > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > p.volet-num:nth-of-type(1) « 01 » — avec section#stress-emotions > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > h2.titre « Stress et émotions » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnements` — section#douleurs > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > p.volet-num:nth-of-type(1) « 02 » — avec section#douleurs > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > h2.titre « Douleurs et tensions » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnements` — section#sportifs > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > p.volet-num:nth-of-type(1) « 03 » — avec section#sportifs > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > h2.titre « Sportifs » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnements` — section#enfants > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > p.volet-num:nth-of-type(1) « 04 » — avec section#enfants > div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > h2.titre « Enfants et adolescents » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnements` — div.eventail:nth-of-type(2) > a.eventail-carte:nth-of-type(1) > figure.media.eventail-media > figcaption.mention-ia « Illustration générée » — avec div.eventail:nth-of-type(2) > a.eventail-carte:nth-of-type(1) > span.eventail-legende > span.eventail-num:nth-of-type(1) « 01 » _(844×390 normal)_
- **textes qui se chevauchent** — `/accompagnements` — div.eventail:nth-of-type(2) > a.eventail-carte:nth-of-type(4) > figure.media.eventail-media > figcaption.mention-ia « Illustration générée » — avec div.eventail:nth-of-type(2) > a.eventail-carte:nth-of-type(4) > span.eventail-legende > span.eventail-num:nth-of-type(1) « 04 » _(844×390 normal)_
- **textes qui se chevauchent** — `/seances-et-tarifs` — div.ouv-prix-texte > h1.ouv-titre.ouv-titre--prix > span.ligne-masque.ligne-masque--prix:nth-of-type(1) > span.ouv-ligne.prix-geant « 90 » — avec div.ouv-prix-texte > h1.ouv-titre.ouv-titre--prix > span.ligne-masque:nth-of-type(2) > span.ouv-ligne « € la première séance, » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs)_
- **textes qui se chevauchent** — `/seances-et-tarifs` — section#debut > div.conteneur.ouv-prix-grille > div.ouv-prix-texte > p.surtitre.ouv-apparait:nth-of-type(1) « SÉANCES ET TARIFS » — avec div.ouv-prix-texte > h1.ouv-titre.ouv-titre--prix > span.ligne-masque.ligne-masque--prix:nth-of-type(1) > span.ouv-ligne.prix-geant « 90 » _(1366×768 normal)_

### élément recouvert (6)

- **élément recouvert** — `/` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(3) > h3.trf__nom « Forfait 3 séances » — par div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(3) > span.trf__tampon « CHOISIE » _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(4) > h3.trf__nom « Forfait 5 séances » — par div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(4) > span.trf__tampon « CHOISIE » _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(2) > h3.trf__nom « Séance de suivi sur mesure » — par div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(2) > span.trf__tampon « CHOISIE » _(390×844 normal)_
- **élément recouvert** — `/seances-et-tarifs` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(2) > h3.trf__nom « Séance de suivi sur mesure » — par div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(2) > span.trf__tampon « CHOISIE » _(390×844 normal)_
- **élément recouvert** — `/seances-et-tarifs` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(3) > h3.trf__nom « Forfait 3 séances » — par div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(3) > span.trf__tampon « CHOISIE » _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/seances-et-tarifs` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(4) > h3.trf__nom « Forfait 5 séances » — par div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(4) > span.trf__tampon « CHOISIE » _(390×844 normal, 1366×768 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.ouv-404-texte > p.ouv-info.ouv-apparait:nth-of-type(4) « 06 07 75 93 23 · 10 av. Louis Breguet, Vélizy » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/entreprises` — section#debut > div.conteneur.ouv-plein-grille > div.ouv-plein-panneau > p.ouv-info.ouv-apparait:nth-of-type(4) « Prise en charge possible par le CSE » _(320×568 sansJs)_

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/accompagnements` — div.volet-visuels:nth-of-type(2) > figure.media.volet-media > picture > img « Carole Pluche en séance, la personne allongée sous » — carole-cabinet (3/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/accompagnements` — div.volet-visuels:nth-of-type(2) > figure.media.volet-media > picture > img « Mains qui glissent le long du dos, en gros plan » — mains-dos (3/5, faible, 47 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/accompagnements` — section#debut > div.conteneur.ouv-eventail-tete:nth-of-type(1) > h1.ouv-titre.ouv-titre--centre « Un accompagnement pour chaque cap » — haut 132 px, bas 249 px, zone 73–490 px _(320×568 sansJs)_

### texte coupé (1)

- **texte coupé** — `/accompagnements` — div.conteneur.ouv-eventail-tete:nth-of-type(1) > h1.ouv-titre.ouv-titre--centre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Un accompagnement » — coupé par section#debut « ACCOMPAGNEMENTS Un accompagnement pour chaque cap  » _(320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/entreprises` — div.conteneur.ouv-plein-grille > div.ouv-plein-panneau > p.actions.ouv-apparait:nth-of-type(3) > a.bouton « Demander un devis » _(320×568 sansJs)_

### texte sous 12 px (1)

- **texte sous 12 px** — `/seances-et-tarifs` — div.ccq__carte > div.ccq__carte-haut:nth-of-type(1) > span.ccq__noms:nth-of-type(2) > span.ccq__maison:nth-of-type(2) « Cap ZENergie » — 11.7 px _(320×568 sansJs)_

### lien profond (1)

- **lien profond** — `/ → /seances-et-tarifs#carte-cadeau` — section pas en haut de l'écran (207 px) _(1366×768 lien profond)_

### positions non recalculées après un changement de hauteur (1)

- **positions non recalculées après un changement de hauteur** — `/seances-et-tarifs` — Combien de séances faut-il ? — décalage de 19 px _(1366×768)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/accompagnements` — section#sante.rappel-sante.conteneur — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou effet du projet marqué data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `entreprises.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `seances-et-tarifs.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (2)

- **clearProps « all »** — assets/js/modules/carte-cadeau-qui-se-compose/module.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')
- **clearProps « all »** — assets/js/modules/formulaire-par-etapes/module.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (51)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-accueil-texte:nth-of-type(1) > p.surtitre.ouv-apparait:nth-of-type(1) « RÉFLEXOLOGIE CORPORELLE ET SOINS ÉNERGÉTIQUES · VÉ » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cap > div.conteneur.cap-grille > div.cap-tete.section-tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « EN QUOI PUIS-JE VOUS AIDER ? » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#techniques > div.conteneur.techniques-tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « DES TECHNIQUES QUI SE COMBINENT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.techniques-piste > article.technique:nth-of-type(2) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.techniques-piste > article.technique:nth-of-type(3) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.techniques-piste > article.technique:nth-of-type(4) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#respirer > figure.media.respirer-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#respirer > div.conteneur.respirer-grille > div.respirer-texte.section-tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « ESSAYER MAINTENANT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#seance > div.seance-tete.section-tete:nth-of-type(1) > p.surtitre « COMMENT ÇA SE PASSE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(1) > p.trf__pastille:nth-of-type(1) « POUR COMMENCER » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#carole > div.carole-texte > p.surtitre:nth-of-type(1) « QUI SUIS-JE ? » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#atelier > div.conteneur.atelier-grille > figure.media.atelier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#atelier > div.conteneur.atelier-grille > div.atelier-texte > p.surtitre:nth-of-type(1) « ATELIER COLLECTIF » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-404-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#debut > div.conteneur.ouv-eventail-tete:nth-of-type(1) > p.surtitre.ouv-apparait:nth-of-type(1) « ACCOMPAGNEMENTS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div.eventail:nth-of-type(2) > a.eventail-carte:nth-of-type(1) > figure.media.eventail-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div.eventail:nth-of-type(2) > a.eventail-carte:nth-of-type(4) > figure.media.eventail-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div.volet-texte:nth-of-type(1) > div.volet-listes > div:nth-of-type(1) > h3.mini-titre « QUAND CONSULTER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > p.volet-format:nth-of-type(4) > span.mini-titre:nth-of-type(1) « SÉANCES ET TARIFS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div.volet-texte:nth-of-type(1) > div.volet-listes:nth-of-type(2) > div:nth-of-type(1) > h3.mini-titre « QUAND CONSULTER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div.conteneur.volet-grille > div.volet-texte:nth-of-type(1) > div:nth-of-type(3) > h3.mini-titre « SUR LE TERRAIN » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div.conteneur.volet-grille > div.volet-visuels:nth-of-type(2) > figure.media.volet-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#fin > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carole` — section#debut > div.conteneur.ouv-portrait-grille > div.ouv-portrait-texte > p.surtitre.ouv-apparait:nth-of-type(1) « QUI SUIS-JE ? » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- … et 26 autres (rapport.json)

### section sans visuel (12)

- **section sans visuel** — `/` — section#tarifs « TARIFS Des séances claires POUR COMMENCER 1re séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **section sans visuel** — `/` — section#tarifs « TARIFS Des séances claires 1re séance d'accompagne » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/accompagnements` — section#sante « Ces séances accompagnent, elles ne remplacent ni u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/carole` — section#citation « « Un voyage de mille lieues commence toujours par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#formulaire « Écrire à Carole Une information, un rendez-vous, u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#debut « CONTACT ET ACCÈS Venir au cabinet 10 avenue Louis  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#stress « LES QUATRE NIVEAUX DU STRESS Le stress monte par p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#organisation « Comment ça s'organise Sur place Au bureau ou lors  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#devis « DEVIS Parlons de votre équipe Trois étapes, une mi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/seances-et-tarifs` — section#tarifs « ADULTES Des séances claires POUR COMMENCER 1re séa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **section sans visuel** — `/seances-et-tarifs` — section#rendez-vous « RENDEZ-VOUS Choisir un créneau Les créneaux suiven » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/seances-et-tarifs` — section#tarifs « ADULTES Des séances claires 1re séance d'accompagn » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_

### typographie française (7)

- **typographie française** — `/` — article#cap-stress-emotions > p.cap-techniques:nth-of-type(2) > span « Techniques : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/` — section#carole > div.carole-texte > blockquote.temoignage > p « « J'ai eu l'occasion de profiter à plusieurs repri » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/` — section#fin > div.conteneur.appel-contenu > blockquote.appel-citation > p « « Un voyage de mille lieues commence toujours par  » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/` — section#fin > div.conteneur.appel-contenu > p.appel-infos:nth-of-type(3) > span:nth-of-type(2) « Prochaine journée au cabinet : demain dès 14 h 30 » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/accompagnements` — section#fin > div.conteneur.appel-contenu > p.appel-infos:nth-of-type(3) > span:nth-of-type(2) « Prochaine journée au cabinet : demain dès 14 h 30 » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/carole` — section#fin > div.conteneur.appel-contenu > p.appel-infos:nth-of-type(3) > span:nth-of-type(2) « Prochaine journée au cabinet : demain dès 14 h 30 » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/seances-et-tarifs` — section#fin > div.conteneur.appel-contenu > p.appel-infos:nth-of-type(3) > span:nth-of-type(2) « Prochaine journée au cabinet : demain dès 14 h 30 » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/accompagnements` — à 78 ms (différence 21 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (6.4 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/accompagnements` — écran différent à la même position après rechargement (13.9 %), voir comparaisons/rechargement-accompagnements-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/contact` — div.acces-plan — plan : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — div.techniques-piste — glisse : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **parcours:menu** : locator.click: Timeout 30000ms exceeded.
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 44 min de travail pour 75 min de budget, 30 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /accompagnements, /carole, /contact, /entreprises, /seances-et-tarifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2891 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2901 ms depuis le premier octet
- Ouverture /carole (1366×768) : 2895 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2869 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /entreprises (1366×768) : 2900 ms depuis le premier octet
- film de l'ouverture /entreprises 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /seances-et-tarifs (1366×768) : 2841 ms depuis le premier octet
- Ouverture / (390×844) : 2897 ms depuis le premier octet
- Ouverture /accompagnements (390×844) : 2903 ms depuis le premier octet
- film de l'ouverture /accompagnements 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /carole (390×844) : 2897 ms depuis le premier octet
- Ouverture /contact (390×844) : 2887 ms depuis le premier octet
- Ouverture /entreprises (390×844) : 2903 ms depuis le premier octet
- Ouverture /seances-et-tarifs (390×844) : 2832 ms depuis le premier octet
- film de l'ouverture /seances-et-tarifs 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 477 images d’intro, 20 de voile et 152 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /carole : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /seances-et-tarifs : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 448, tâche la plus longue 0 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 336, tâche la plus longue 0 ms
- Fluidité /carole 1366×768 (molette) : 0 % d'images lentes sur 280, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 172, tâche la plus longue 0 ms
- Fluidité /entreprises 1366×768 (molette) : 0 % d'images lentes sur 266, tâche la plus longue 0 ms
- Fluidité /seances-et-tarifs 1366×768 (molette) : 0 % d'images lentes sur 331, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1427, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /carole 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /entreprises 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /seances-et-tarifs 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Vitesse / : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /carole : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /seances-et-tarifs : 0.52 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours,mouvement
```
