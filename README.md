# Cap ZENergie · maquette (v2)

Maquette du futur site de **Cap ZENergie, Carole Pluche, réflexologue corporelle et énergéticienne à Vélizy-Villacoublay**, d'après le site actuel (capzenergie.fr, relevé du 30 novembre 2026).
Direction « Cap sur l'horizon » : brume, ciel et nuit, un seul accent corail ; Fraunces et Figtree. Adresse prévue : https://capzenergie-maquette.vercel.app

## Pages

| Page | Ouverture | Contenu |
|---|---|---|
| Accueil `/` | L'aube en pleine page : un grand soleil se lève et se couche derrière les collines au rythme du souffle ; tiré vers le haut, il guide six respirations. Hublot de Carole à droite | Boussole à tourner, deux savoirs sous les mains (photo du pied aux zones lumineuses, roue des cinq éléments), séance en trois temps, tarifs, Carole, atelier, appel final |
| Accompagnements `/accompagnements` | Grand titre et éventail de quatre cartes | Stress (courbe du souffle), douleurs (où sont les tensions), sportifs (avant / après l'effort), enfants (curseur d'âge), fin claire |
| Entreprises `/entreprises` | Plein cadre, panneau nuit | Courbe du stress en quatre paliers, deux formats, organisation, financement, baromètre d'équipe, devis en trois étapes |
| Carole `/carole` | Portrait et nom en très grand | Citation de Platon, parcours, techniques, formations numérotées, valeurs, engagements, fin claire |
| Séances et tarifs `/seances-et-tarifs` | « 90 € » en très grand | Tarifs, enfants (curseur d'âge), questions fréquentes, prise de rendez-vous, carte cadeau, atelier, fin claire |
| Contact `/contact` | Cadran des horaires | Plan d'accès, accès détaillé, itinéraire, formulaire (le rendez-vous passe par la page Séances et tarifs) |
| 404 | Barrière ouverte | Retour à l'accueil |

Pages du site actuel non reprises en v1 (disponibles en v2) : le blog (articles, rituels de saison), une page par besoin (aujourd'hui regroupées dans Accompagnements), le code de déontologie.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; données : `donnees/*.json` (besoins, techniques, tarifs, horaires, atelier, accompagnements, parcours, formations, FAQ, cartes cadeaux).
- Pages : `source/pages/*.mjs`, gabarits communs : `source/gabarits/`. Style : `assets/css/site.css`. Effets : `assets/js/site.js`.
- Modules repris de la bibliothèque : tarifs à rouleaux, horaires « ouvert maintenant », formulaire par étapes, carte cadeau qui se compose (`assets/js/modules/`).
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les `.html` à la main). Auditer : `node _audit/audit.mjs`.
- Changer la version à chaque livraison : champ `version` de `donnees/site.json`.
- Premier écran : le ciel sans son petit soleil et le sol détouré (collines et brume) sont produits par `python3 -I outils/aube.py` à partir de `recu/grok/g-horizon-aube.jpg`.
- Photos du client : après `produire.mjs`, lancer `python3 -I outils/etalonner.py` (une seule lumière sur tout le site : moins de rouge et de prune, ombres relevées). Les fichiers déjà traités sont notés dans `donnees/etalonnage.json` et ne sont jamais traités deux fois. La photo du pied (réflexologie plantaire) a en plus reçu un léger renfort de contraste et de netteté, noté dans le même fichier.

## À fournir par le client (à compléter)

- **Mentions légales** : éditeur (Carole Pluche, Cap ZENergie, SIREN 839 422 193), adresse, directeur de publication, hébergeur (Vercel Inc., adresse à vérifier au moment de la mise en ligne).
- **Politique de confidentialité** (formulaires, réservation, carte cadeau).
- **Code de déontologie** : le texte de la page actuelle (son lien est inversé avec celui des mentions légales sur le site actuel).
- **Témoignage de Stéphane** : le texte complet (seule sa première phrase est reprise, suivie de « … »). Surtout, deux ou trois autres témoignages réels, avec l'accord des personnes (prénom et initiale suffisent).
- **Trois photos sans visage reconnaissable** : l'entrée du cabinet, les mains de Carole sur un pied en gros plan, la chaise Amma en entreprise.
- **Entreprises ou événements** que Carole peut citer sur la page Entreprises.
- **Dates des formations** : la liste de la page Carole est numérotée faute d'années ; avec les dates, elle deviendrait une frise.
- **Délai de réponse** que Carole peut promettre après une demande de rendez-vous (par SMS), et l'outil de réservation en ligne qu'elle utilise déjà, pour y relier le formulaire.
- **Version unie du logo** (bleu nuit) pour l'en-tête, si Carole l'accepte : le logo multicolore est la seule couleur hors palette de l'en-tête.
- **Horaires des jours fériés et des congés** : le cadran et le statut « Le cabinet reçoit… » suivent la semaine type ; ils ne connaissent ni les jours fériés ni les vacances (une ligne invite à appeler avant de venir).
- **Horaire de l'atelier du 15 janvier 2027** (« horaire confirmé à l'inscription » en attendant) et confirmation du jour : le site actuel annonce à la fois le vendredi 20 h – 21 h 30 et le samedi 16 h – 18 h.
- **Tarif de la séance « express » après l'effort** (sportifs) et tarif exact « adolescent dès 11 ans » (le site dit « tarif adulte » sans préciser : 80 € ou 90 €).
- **Logo en haute définition** (SVG ou PNG de 1 000 px) : le logo actuel est un GIF de 251 px ; la maquette en utilise l'emblème, agrandi.
- **Crédits des illustrations générées** : les images créées avec Grok portent la mention « Illustration générée » (horizons de l'aube et du soir, respiration, énergétique, réflexes archaïques, atelier, stress, enfants ×2, entreprise ×2, hublot, après la séance, 404). Cette mention reste sur le site final.

## Retiré ou remplacé faute d'information

- Statistiques du site actuel (OpinionWay 2017, INRS, enquête européenne 2015, chiffres QVT en image) : non reprises, sources à vérifier.
- Allégations non reprises (règles de communication en santé) : « élimination des toxines », « prévention des blessures », « régénération cellulaire », effets « dès la première séance », rééquilibrage hormonal. De la citation attribuée à Platon, seule la première phrase est reprise (« Les maux du corps sont les mots de l'âme ») ; la suite parle de guérir et reste écartée. L'attribution est celle du site actuel, non vérifiée.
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
