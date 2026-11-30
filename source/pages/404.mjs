/* Page 404 aux couleurs du client : la barrière ouverte, « Vous avez dévié de votre cap ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv-404 ecran" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'ouv-404-fond', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur ouv-404-texte" data-iris-centre>
    <p class="surtitre ouv-apparait">${c.t('introuvable.surtitre')}</p>
    <h1 class="ouv-titre ouv-titre--moyen"><span class="ligne-masque"><span class="ouv-ligne">${c.t('introuvable.titre')}</span></span></h1>
    <p class="ouv-apparait">${c.t('introuvable.texte')}</p>
    <p class="actions ouv-apparait">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    <p class="ouv-info ouv-apparait" data-info-cle><strong>${c.site.contact.telephone}</strong> · ${c.site.contact.adresseCourte}</p>
  </div>
</section>
`;
