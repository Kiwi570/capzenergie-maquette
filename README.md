# Cap ZENergie · maquette (v1)

Maquette du futur site de **Cap ZENergie, Carole Pluche, réflexologue corporelle et énergéticienne à Vélizy-Villacoublay**, d'après le site actuel (capzenergie.fr, relevé du 30 novembre 2026).
Direction « Cap sur l'horizon » : brume, ciel et nuit, un seul accent corail ; Fraunces et Figtree. Adresse prévue : https://capzenergie-maquette.vercel.app

## Pages

| Page | Ouverture | Contenu |
|---|---|---|
| Accueil `/` | Hublot (photo de Carole en séance), soleil sur l'horizon | Boussole des besoins, deux savoirs, techniques, une minute pour respirer, séance en trois temps, tarifs, Carole, atelier, appel final |
| Accompagnements `/accompagnements` | Grand titre et éventail de quatre cartes | Stress et émotions, douleurs, sportifs (avant / après l'effort), enfants (tarifs enfants) |
| Entreprises `/entreprises` | Plein cadre, panneau nuit | Paliers du stress, deux formats, organisation, financement, devis en trois étapes |
| Carole `/carole` | Portrait et nom en très grand | Citation de Lao Tseu, parcours, techniques, formations, valeurs, engagements |
| Séances et tarifs `/seances-et-tarifs` | « 90 € » en très grand | Tarifs, enfants, prise de rendez-vous, carte cadeau, atelier, questions fréquentes |
| Contact `/contact` | Cadran des horaires | Plan d'accès, accès détaillé, formulaire |
| 404 | Barrière ouverte | Retour à l'accueil |

Pages du site actuel non reprises en v1 (disponibles en v2) : le blog (articles, rituels de saison), une page par besoin (aujourd'hui regroupées dans Accompagnements), le code de déontologie.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; données : `donnees/*.json` (besoins, techniques, tarifs, horaires, atelier, accompagnements, parcours, formations, FAQ, cartes cadeaux).
- Pages : `source/pages/*.mjs`, gabarits communs : `source/gabarits/`. Style : `assets/css/site.css`. Effets : `assets/js/site.js`.
- Modules repris de la bibliothèque : tarifs à rouleaux, horaires « ouvert maintenant », formulaire par étapes, carte cadeau qui se compose (`assets/js/modules/`).
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les `.html` à la main). Auditer : `node _audit/audit.mjs`.
- Changer la version à chaque livraison : champ `version` de `donnees/site.json`.

## À fournir par le client (à compléter)

- **Mentions légales** : éditeur (Carole Pluche, Cap ZENergie, SIREN 839 422 193), adresse, directeur de publication, hébergeur (Vercel Inc., adresse à vérifier au moment de la mise en ligne).
- **Politique de confidentialité** (formulaires, réservation, carte cadeau).
- **Code de déontologie** : le texte de la page actuelle (son lien est inversé avec celui des mentions légales sur le site actuel).
- **Témoignage de Stéphane** : le texte complet (seule sa première phrase est reprise, suivie de « … »). D'autres avis réels si Carole en a.
- **Horaires des jours fériés et des congés** : le cadran et le statut « Le cabinet reçoit… » suivent la semaine type ; ils ne connaissent ni les jours fériés ni les vacances (une ligne invite à appeler avant de venir).
- **Horaire de l'atelier du 15 janvier 2027** (« horaire confirmé à l'inscription » en attendant) et confirmation du jour : le site actuel annonce à la fois le vendredi 20 h – 21 h 30 et le samedi 16 h – 18 h.
- **Tarif de la séance « express » après l'effort** (sportifs) et tarif exact « adolescent dès 11 ans » (le site dit « tarif adulte » sans préciser : 80 € ou 90 €).
- **Logo en haute définition** (SVG ou PNG de 1 000 px) : le logo actuel est un GIF de 251 px ; la maquette en utilise l'emblème, agrandi.
- **Crédits des illustrations générées** : 14 images créées avec Grok portent la mention « Illustration générée » (horizons de l'aube et du soir, respiration, énergétique, réflexes archaïques, atelier, stress, enfants ×2, entreprise ×2, hublot, après la séance, 404). Cette mention reste sur le site final.

## Retiré ou remplacé faute d'information

- Statistiques du site actuel (OpinionWay 2017, INRS, enquête européenne 2015, chiffres QVT en image) : non reprises, sources à vérifier.
- Allégations non reprises (règles de communication en santé) : « élimination des toxines », « prévention des blessures », « régénération cellulaire », effets « dès la première séance », rééquilibrage hormonal. La citation attribuée à Platon n'est pas reprise.
- Photos de banque d'images et visuels de blog avec texte : écartés. Photos d'événements montrant le visage de participants : non reprises (choix validé).
- Tarifs des pages besoins : regroupés à partir de la page Réservations et de la page Enfants.

## Incohérences relevées sur le site actuel

- Liens « Mentions légales » et « Code de déontologie » inversés (adresses `copie-de-…`).
- Atelier : vendredi 20 h – 21 h 30 ou samedi 16 h – 18 h ; article de blog « 20 octobre 20 h – 21 h 20 ».
- Tranches d'âge des enfants : « jusqu'à 5 ans / 6 à 10 ans / > 11 ans » puis « 11 ans et + ».
- « 8 ans d'expérience » sur l'accueil, formations « depuis 2016 ».
- Deux pages carte cadeau (manuelle, électronique) ; le contact pointe vers l'une, le menu vers l'autre.
- Coquille du mercredi (« 14 h 30 h ») et bandeau « site en cours de transformation ».

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), formulaires, prise de rendez-vous et carte cadeau simulés (brancher la vraie réservation), mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée » sur les images créées par IA, la phrase « La réflexologie et les soins énergétiques ne remplacent pas un traitement ni un diagnostic médical ».
