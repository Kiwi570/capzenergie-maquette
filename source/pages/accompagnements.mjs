/* Accompagnements : ouverture « éventail » (grand titre, puis quatre cartes photo qui se déploient),
   sous-navigation qui suit la lecture, un volet par besoin avec bouton « Réserver pour… » prérempli. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, pastilles, appelFinal, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'accompagnements', fichier: 'accompagnements', imagePartage: 'massage-dos-1440.webp' };

export default (c) => {
  const T = (k) => c.t(`accompagnements.${k}`);
  const volets = c.donnees.accompagnements;
  const img = (n) => c.donnees.images[n];
  return html`
<section class="ouv-eventail" id="debut">
  <div class="conteneur ouv-eventail-tete">
    <p class="surtitre ouv-apparait">${T('surtitre')}</p>
    <h1 class="ouv-titre ouv-titre--centre">${lignes([c.s('accompagnements.titre1'), c.s('accompagnements.titre2')])}</h1>
    <p class="ouv-intro ouv-apparait masque-ecran-bas">${T('texte')}</p>
    <p class="actions ouv-apparait">${c.lien('seances-et-tarifs', { ancre: 'rendez-vous', classe: 'bouton', texte: T('action'), attrs: 'data-action-principale' })}<span class="ouv-info" data-info-cle><strong>${T('info')}</strong></span></p>
  </div>
  <div class="eventail" data-effet="eventail" data-iris-centre>
    ${volets.map((v, i) => html`<a class="eventail-carte" href="#${v.id}" data-sans-transition style="--i:${i}">
      ${c.media({ nom: v.carte, alt: '', cadrage: img(v.carte)?.cadrage || '50% 50%', priorite: i < 2, classe: 'eventail-media', sizes: '(max-width: 760px) 46vw, 22vw' })}
      <span class="eventail-legende"><span class="eventail-num">${v.numero}</span><span>${v.titre}</span></span>
    </a>`)}
  </div>
</section>

<nav class="sous-nav" aria-label="${c.s('accompagnements.sousNav')}" data-sous-nav>
  <ul class="conteneur">${volets.map((v) => html`<li><a href="#${v.id}" data-sans-transition>${v.titre}</a></li>`)}</ul>
</nav>

${volets.map((v, i) => html`<section class="volet${i % 2 ? ' volet--inverse bande bande--ciel' : ''}" id="${v.id}" data-volet>
  <div class="conteneur volet-grille">
    <div class="volet-texte">
      <p class="volet-num" data-anime aria-hidden="true">${v.numero}</p>
      ${titre(c, { texte: v.titre })}
      <p class="volet-accroche" data-anime>${v.accroche}</p>
      <p data-anime>${v.texte}</p>
      ${v.avant ? html`<div class="avant-apres" data-avant-apres data-anime>
        <p class="avant-apres-titre">${T('avantApres')}</p>
        <div class="avant-apres-boutons" role="tablist" aria-label="${c.s('accompagnements.avantApres')}">
          <button type="button" role="tab" id="aa-avant" aria-selected="true" aria-controls="aa-avant-p">${T('avant')}</button>
          <button type="button" role="tab" id="aa-apres" aria-selected="false" aria-controls="aa-apres-p" tabindex="-1">${T('apres')}</button>
        </div>
        <p role="tabpanel" id="aa-avant-p" aria-labelledby="aa-avant">${v.avant}</p>
        <p role="tabpanel" id="aa-apres-p" aria-labelledby="aa-apres">${v.apres}</p>
      </div>` : ''}
      <div class="volet-listes">
        <div data-anime><h3 class="mini-titre">${T('situations')}</h3>${pastilles(v.situations)}</div>
        <div data-anime><h3 class="mini-titre">${T('techniques')}</h3>${pastilles(v.techniques, 'pastilles--contour')}</div>
      </div>
      ${v.id === 'enfants' ? html`<ul class="tarifs-lignes" data-anime="cascade">${c.donnees['tarifs-enfants'].map((t) => html`<li><span>${t.nom}</span><span>${t.duree}</span><strong data-prix>${t.prix ? `${t.prix} €` : c.s('seances.tarifAdulte')}</strong></li>`)}</ul>`
        : html`<p class="volet-format" data-anime><span class="mini-titre">${T('format')}</span> <span data-prix>${v.format}</span></p>`}
      ${v.evenements ? html`<div data-anime><h3 class="mini-titre">${T('evenements')}</h3><ul class="liste-simple">${v.evenements.map((e) => html`<li>${e}</li>`)}</ul></div>` : ''}
      <p class="actions" data-anime>${c.lien('seances-et-tarifs', { ancre: 'rendez-vous', params: `formule=${v.formule}`, classe: 'bouton', texte: c.t('accompagnements.reserver', { nom: v.titre.toLowerCase() }) })}</p>
    </div>
    <div class="volet-visuels">
      ${c.media({ nom: v.image, alt: v.imageAlt, cadrage: img(v.image)?.cadrage || '50% 50%', classe: 'volet-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-anime="rideau"' })}
      ${v.id === 'sportifs' ? c.media({ nom: 'sportif-plein-air', alt: img('sportif-plein-air').alt, cadrage: img('sportif-plein-air').cadrage, classe: 'volet-media volet-media--petit', sizes: '(max-width: 760px) 70vw, 22vw', attrs: 'data-fx="vitesse"' }) : ''}
    </div>
  </div>
</section>`)}

<section class="rappel-sante conteneur" id="sante">
  <p data-anime="mots">${T('sante')}</p>
</section>

${appelFinal(c, { titreTexte: c.s('accompagnements.finTitre'), texte: c.s('accompagnements.finTexte'), action: T('finAction') })}
`;
};
