# Rapport d’audit

Projet : `capzenergie-maquette` · 30/11/2026 16:05:34 · 3 min · 7 page(s) · audit standard (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261130-150233-standard-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **23**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (77), balayage (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-134816-rapide-cible | rapide | /,/accompagnements,/entreprises,/carole,/seances-et-tarifs,/contact,/404 | toutes | 33 | 84 | 2 | échecs |
| 20261130-141301-rapide-cible-partiel | rapide | /,/accompagnements,/entreprises,/carole,/seances-et-tarifs,/contact,/404 | fichiers, mesures, parcours, mouvement | 4 | 25 | 0 | échecs |
| 20261130-142208-rapide-cible-partiel | rapide | /accompagnements,/seances-et-tarifs,/entreprises,/carole | mesures, parcours | 0 | 12 | 0 | complet |
| 20261130-142604-standard | standard | toutes | toutes | 5 | 30 | 1 | échecs |
| 20261130-145050-standard-cible-partiel | standard | /,/carole,/contact,/entreprises | fichiers, mesures | 0 | 16 | 0 | complet |
| 20261130-145232-complet-partiel | complet | toutes | mesures, ecran | 3 | 20 | 0 | échecs |
| 20261130-150004-complet-cible-partiel | complet | /,/seances-et-tarifs | fichiers, mesures | 0 | 16 | 0 | complet |
| **20261130-150233-standard-partiel** (celle-ci) | standard | toutes | fichiers, mesures, ecran | 0 | 23 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `entreprises.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `seances-et-tarifs.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (2)

- **clearProps « all »** — assets/js/modules/carte-cadeau-qui-se-compose/module.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')
- **clearProps « all »** — assets/js/modules/formulaire-par-etapes/module.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### section sans visuel (11)

- **section sans visuel** — `/` — section#tarifs « TARIFS Des séances claires POUR COMMENCER 1re séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/` — section#tarifs « TARIFS Des séances claires 1re séance d'accompagne » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/accompagnements` — section#sante « Ces séances accompagnent, elles ne remplacent ni u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/carole` — section#citation « « Un voyage de mille lieues commence toujours par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#formulaire « Écrire à Carole Une information, un rendez-vous, u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT ET ACCÈS Venir au cabinet 10 avenue Louis  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#organisation « Comment ça s'organise Sur place Au bureau ou lors  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprises` — section#devis « DEVIS Parlons de votre équipe Trois étapes, une mi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/seances-et-tarifs` — section#tarifs « ADULTES Des séances claires POUR COMMENCER 1re séa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/seances-et-tarifs` — section#rendez-vous « RENDEZ-VOUS Choisir un créneau Les créneaux suiven » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/seances-et-tarifs` — section#tarifs « ADULTES Des séances claires 1re séance d'accompagn » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (7)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(1) > p.trf__pastille:nth-of-type(1) « POUR COMMENCER » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.horaires__grille > div.horaires__cadran:nth-of-type(1) > div.horaires__centre > span « HEURE DE PARIS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — dl.horaires__semaine > div.horaires__jour.est-aujourdhui:nth-of-type(1) > dt > span.horaires__auj « · aujourd'hui » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — div.fpe__carton > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 3 · FORMAT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/seances-et-tarifs` — div.conteneur > ul.trf__grille.fx-fini > li.trf__formule.est-vu:nth-of-type(1) > p.trf__pastille:nth-of-type(1) « POUR COMMENCER » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/seances-et-tarifs` — div.fpe__carton > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 4 · SÉANCE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/seances-et-tarifs` — div.ccq__carte > div.ccq__carte-haut:nth-of-type(1) > span.ccq__noms:nth-of-type(2) > span.ccq__type:nth-of-type(1) « CARTE CADEAU » — 12.9 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 87 min de travail pour 115 min de budget, 30 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /accompagnements, /carole, /contact, /entreprises, /seances-et-tarifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /carole : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /seances-et-tarifs : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
