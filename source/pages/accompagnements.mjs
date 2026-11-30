/* Accompagnements : ouverture « éventail » (grand titre, puis quatre cartes photo qui se déploient),
   sous-navigation qui suit la lecture, un volet par besoin avec bouton « Réserver pour… » prérempli. */
import { html, brut, typo } from '../../outils/gabarit.mjs';
import { titre, pastilles, finClaire, curseurAge, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'accompagnements', fichier: 'accompagnements', imagePartage: 'massage-dos-1440.webp' };

/* Stress : la courbe du souffle, un point qui monte 5 s et descend 5 s (cohérence cardiaque). */
const courbeSouffle = (c) => html`<div class="courbe-souffle" data-effet="courbe-souffle" data-courbe-souffle>
  <svg viewBox="0 0 600 120" aria-hidden="true"><path class="cs-ligne" d="M0 100 C 37.5 100 37.5 20 75 20 C 112.5 20 112.5 100 150 100 C 187.5 100 187.5 20 225 20 C 262.5 20 262.5 100 300 100 C 337.5 100 337.5 20 375 20 C 412.5 20 412.5 100 450 100 C 487.5 100 487.5 20 525 20 C 562.5 20 562.5 100 600 100"/><circle class="cs-point" r="9" cx="0" cy="100"/></svg>
  <p class="cs-legende"><span data-cs-mot data-expirez="${c.s('accueil.respirer.expirez')}">${c.t('accueil.respirer.inspirez')}</span> · ${c.t('accompagnements.courbe')} ${c.lien('accueil', { classe: 'lien-fleche', texte: html`${c.t('accompagnements.courbeLien')} <span aria-hidden="true">→</span>` })}</p>
</div>`;

/* Douleurs : où sont les tensions ? Une silhouette dont les zones s'éclairent avec les situations. */
const ZONES_CORPS = [
  { id: 'tete', d: 'M100 14 C113 14 122 25 122 40 C122 55 113 66 100 66 C87 66 78 55 78 40 C78 25 87 14 100 14 Z' },
  { id: 'dos', d: 'M64 92 C64 82 74 78 86 76 L114 76 C126 78 136 82 136 92 L130 150 C128 166 126 176 124 182 L76 182 C74 176 72 166 70 150 Z' },
  { id: 'bras', d: 'M61 90 C51 96 47 120 45 150 C43 178 39 204 37 226 C37 233 46 235 48 228 C52 206 56 182 60 158 L66 118 Z M139 90 C149 96 153 120 155 150 C157 178 161 204 163 226 C163 233 154 235 152 228 C148 206 144 182 140 158 L134 118 Z' },
  { id: 'jambes', d: 'M77 186 C73 240 75 300 79 350 C79 366 81 378 83 386 L96 386 C97 360 98 300 99 238 L101 238 C102 300 103 360 104 386 L117 386 C119 378 121 366 121 350 C125 300 127 240 123 186 Z' },
];
const corps = (c) => html`<div class="corps" data-effet="corps" data-corps>
  <svg class="corps-svg" viewBox="0 0 200 400" aria-hidden="true">
    ${brut(ZONES_CORPS.map((z) => `<path class="corps-zone" data-corps-zone="${z.id}" d="${z.d}"/>`).join(''))}
    <path class="corps-cou" d="M93 66 L93 77 M107 66 L107 77"/>
  </svg>
  <div class="corps-texte">
    <p class="mini-titre">${c.t('accompagnements.corpsTitre')}</p>
    <div class="corps-choix" role="group" aria-label="${c.s('accompagnements.corpsTitre')}">
      ${c.donnees.corps.map((z, i) => html`<button type="button" class="pied-bouton" aria-pressed="${i === 0 ? 'true' : 'false'}" data-corps-bouton="${z.id}" data-texte="${typo(z.texte)}">${z.nom}</button>`)}
    </div>
    <p class="corps-legende" aria-live="polite" data-corps-texte>${c.donnees.corps[0].texte}</p>
  </div>
</div>`;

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
      ${v.id === 'stress-emotions' ? courbeSouffle(c) : ''}
      ${v.id === 'douleurs' ? corps(c) : ''}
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
      ${v.id === 'enfants' ? curseurAge(c, { id: 'age-volet' })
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

${finClaire(c, { titreTexte: c.s('accompagnements.finTitre'), texte: c.s('accompagnements.finTexte'), action: T('finAction'), params: 'formule=premiere', image: 'salle-attente', alt: c.donnees.images['salle-attente'].alt })}
`;
};
