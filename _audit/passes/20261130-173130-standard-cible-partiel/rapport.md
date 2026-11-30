# Rapport d’audit

Projet : `capzenergie-maquette` · 30/11/2026 18:35:33 · 4 min · 2 page(s) · audit standard ciblé sur /,/accompagnements (étapes : fichiers, mesures, parcours)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261130-173130-standard-cible-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens profonds (16), liens vers la page en cours (2), changements de hauteur (2)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-161613-standard | standard | toutes | toutes | 4 | 24 | 1 | échecs |
| 20261130-165542-standard | standard | toutes | toutes | 11 | 23 | 7 | échecs |
| 20261130-170824-standard | standard | toutes | toutes | 17 | 25 | 1 | échecs |
| **20261130-173130-standard-cible-partiel** (celle-ci) | standard | /,/accompagnements | fichiers, mesures, parcours | 1 | 8 | 0 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.boussole:nth-of-type(2) > div.boussole-rose > span.rose-libelle:nth-of-type(3) > span « SPORT » — avec div.boussole:nth-of-type(2) > div.boussole-rose > span.rose-libelle:nth-of-type(4) > span « ENFANTS » _(844×390 normal)_

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `entreprises.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `seances-et-tarifs.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (4)

- **section sans visuel** — `/` — section#tarifs « TARIFS Des séances claires POUR COMMENCER 1re séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/` — section#atelier « ATELIER COLLECTIF Voyage au cœur de Soi Ancrage, s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **section sans visuel** — `/` — section#tarifs « TARIFS Des séances claires 1re séance d'accompagne » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/accompagnements` — section#sante « Ces séances accompagnent, elles ne remplacent ni u » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/accompagnements` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-accompagnements-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 1 étape(s) notée(s), 38 min de travail pour 30 min de budget, 0 min d’attente de l’utilisateur.
- Journal : « audit de l'expérience et du design (document) » 38 min pour 30 prévues.
- Audit standard : étapes lourdes sur /, /accompagnements.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
