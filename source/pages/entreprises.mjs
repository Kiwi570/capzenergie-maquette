/* Entreprises : ouverture plein cadre (bureau calme) avec panneau nuit, les quatre paliers du stress,
   deux formats, l'organisation, le financement et une demande de devis en étapes (module de la bibliothèque). */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, pastilles, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'entreprises', fichier: 'entreprises', imagePartage: 'amma-960.webp', styles: ['js/modules/formulaire-par-etapes/module.css'],
  actionEntete: { page: 'entreprises', ancre: 'devis', texte: 'entreprises.action', court: 'entreprises.actionCourte' } };

/* La courbe du stress : quatre paliers qui montent, tracés au défilement. */
const PALIERS = [[125, 232], [375, 172], [625, 112], [875, 52]];
const COURBE = 'M0 252 C60 252 70 232 125 232 C190 232 220 232 250 222 C290 206 320 172 375 172 C440 172 470 172 500 162 C540 146 570 112 625 112 C690 112 720 112 750 102 C790 86 820 52 875 52 C930 52 960 46 1000 40';

const ICONES = [
  '<path d="M6 34 L24 8 L42 34 Z"/><path d="M14 34 V44 H34 V34"/>',
  '<circle cx="24" cy="24" r="17"/><path d="M24 13 V24 L32 29"/>',
  '<path d="M10 42 V20 L24 10 L38 20 V42"/><path d="M18 42 V30 H30 V42"/>',
  '<path d="M8 30 H40 V36 H8 Z"/><path d="M14 30 V20 H34 V30"/><path d="M12 36 V44 M36 36 V44"/>',
];

export default (c) => {
  const T = (k) => c.t(`entreprises.${k}`);
  const D = (k) => c.t(`devis.${k}`);
  const e = c.donnees.entreprise;
  return html`
<section class="ouv-plein bande--nuit" id="debut">
  ${c.media({ nom: 'grok/entreprise', alt: c.s('entreprises.alt'), cadrage: c.donnees.images['grok/entreprise'].cadrage, priorite: true, classe: 'ouv-plein-fond', sizes: '100vw', attrs: 'data-effet="plein-cadre"' })}
  <div class="conteneur ouv-plein-grille">
    <div class="ouv-plein-panneau" data-iris-centre>
      <p class="surtitre ouv-apparait">${T('surtitre')}</p>
      <h1 class="ouv-titre ouv-titre--moyen">${lignes([c.s('entreprises.titre1'), c.s('entreprises.titre2'), c.s('entreprises.titre3')])}</h1>
      <p class="ouv-intro ouv-apparait masque-ecran-tres-bas">${T('texte')}</p>
      <p class="actions ouv-apparait"><a class="bouton" href="#devis" data-sans-transition data-action-principale>${T('action')}</a></p>
      <p class="ouv-info ouv-apparait" data-info-cle><strong>${T('info')}</strong></p>
    </div>
  </div>
</section>

<section class="paliers conteneur" id="stress">
  <div class="section-tete">${titre(c, { surtitre: T('niveauxSurtitre'), texte: c.s('entreprises.niveauxTitre') })}<p data-anime>${T('niveauxTexte')}</p></div>
  <div class="courbe" data-effet="courbe">
    <svg class="courbe-svg" viewBox="0 0 1000 280" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="courbe-degrade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#9FB8C9"/><stop offset=".55" stop-color="#F08A6E"/><stop offset="1" stop-color="#B8432A"/></linearGradient>
      <linearGradient id="courbe-aire" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F08A6E" stop-opacity=".28"/><stop offset="1" stop-color="#F08A6E" stop-opacity="0"/></linearGradient></defs>
      <path class="courbe-aire" d="${COURBE} L1000 280 L0 280 Z"/>
      ${brut([1, 2, 3].map((k) => `<line class="courbe-repere" x1="${k * 250}" x2="${k * 250}" y1="0" y2="280"/>`).join(''))}
      <path class="courbe-ligne" d="${COURBE}" data-courbe-ligne/>
    </svg>
    ${PALIERS.map(([x, y], i) => html`<span class="courbe-point" style="left:${x / 10}%;top:${(y / 280) * 100}%" data-courbe-point aria-hidden="true">${i + 1}</span>`)}
  </div>
  <ol class="paliers-liste">
    ${e.niveaux.map((n, i) => html`<li><h3>${n.nom}</h3><p>${n.texte}</p></li>`)}
  </ol>
  <div class="paliers-origines" data-anime><h3 class="mini-titre">${T('origines')}</h3>${pastilles(e.origines)}</div>
</section>

<section class="formats bande bande--ciel" id="formats">
  <div class="conteneur">
    <div class="section-tete">${titre(c, { texte: c.s('entreprises.formatsTitre') })}</div>
    <div class="formats-grille" data-anime="cascade">
      <article class="format-carte">
        ${c.media({ nom: 'amma', alt: c.s('entreprises.ammaAlt'), cadrage: c.donnees.images.amma.cadrage, classe: 'format-media', sizes: '(max-width: 760px) 100vw, 45vw' })}
        <div class="format-texte"><h3>${T('seancesTitre')}</h3><p class="format-duree" data-prix>${T('seancesDuree')}</p>${pastilles(e.seances, 'pastilles--contour')}</div>
      </article>
      <article class="format-carte">
        ${c.media({ nom: 'grok/entreprise-atelier', alt: c.s('entreprises.ateliersAlt'), classe: 'format-media', sizes: '(max-width: 760px) 100vw, 45vw' })}
        <div class="format-texte"><h3>${T('ateliersTitre')}</h3><p class="format-duree" data-prix>${T('ateliersDuree')}</p><p>${T('ateliersTexte')}</p>${pastilles(e.ateliers, 'pastilles--contour')}</div>
      </article>
    </div>
  </div>
</section>

<section class="organisation conteneur" id="organisation">
  <div class="section-tete">${titre(c, { texte: c.s('entreprises.organisationTitre') })}</div>
  <ul class="organisation-liste">
    ${e.organisation.map((o, i) => html`<li><svg class="icone" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" data-fx="trace" data-visuel>${brut(ICONES[i])}</svg><h3>${o.titre}</h3><p>${o.texte}</p></li>`)}
  </ul>
  <div class="financement" data-anime>
    <h3 class="mini-titre">${T('financementTitre')}</h3>
    <ul class="financement-liste">${e.financement.map((f) => html`<li>${f}</li>`)}</ul>
    <p>${T('financementTexte')}</p>
  </div>
</section>

<section class="barometre conteneur" id="barometre">
  <div class="barometre-grille">
    <div class="barometre-tete">
      ${titre(c, { surtitre: T('baroSurtitre'), texte: c.s('entreprises.baroTitre') })}
      <p data-anime>${T('baroTexte')}</p>
      <div class="baro-cadran" data-effet="barometre" aria-hidden="true">
        <svg viewBox="0 0 320 180">
          <path class="baro-arc" d="M30 160 A130 130 0 0 1 290 160"/>
          <path class="baro-secteur" data-secteur="0" d="M30 160 A130 130 0 0 1 94.9 47.4"/>
          <path class="baro-secteur" data-secteur="1" d="M94.9 47.4 A130 130 0 0 1 225.1 47.4"/>
          <path class="baro-secteur" data-secteur="2" d="M225.1 47.4 A130 130 0 0 1 290 160"/>
          <g class="baro-aiguille" data-baro-aiguille><path d="M160 160 L156 64 L160 52 L164 64 Z"/><circle cx="160" cy="160" r="10"/></g>
        </svg>
        <p class="baro-etiquettes"><span>${D('f1')}</span><span>${D('f3')}</span><span>${D('f2')}</span></p>
      </div>
    </div>
    <form class="barometre-form" data-barometre>
      <fieldset><legend>${T('baroQ1')}</legend>
        <div class="baro-puces">${[1, 2, 3].map((n) => html`<label class="baro-puce"><input type="radio" name="b-objectif" value="${n}"${n === 1 ? brut(' checked') : ''}><span>${T('baroO' + n)}</span></label>`)}</div></fieldset>
      <fieldset><legend>${T('baroQ2')}</legend>
        <div class="baro-puces">${[1, 2, 3, 4].map((n) => html`<label class="baro-puce"><input type="radio" name="b-moment" value="${n}"${n === 1 ? brut(' checked') : ''}><span>${D('m' + n)}</span></label>`)}</div></fieldset>
      <fieldset><legend>${T('baroQ3')}</legend>
        <div class="baro-puces">${['10', '30', '50'].map((n, i) => html`<label class="baro-puce"><input type="radio" name="b-effectif" value="${n}"${i === 0 ? brut(' checked') : ''}><span>${T('baroE' + (i + 1))}</span></label>`)}</div></fieldset>
      <p class="baro-resultat" aria-live="polite"><span>${T('baroResultat')}</span> <b data-baro-format>${D('f1')}</b> <span data-baro-moment>${c.s('devis.m1')}</span></p>
      <p class="actions"><a class="bouton" href="#devis" data-sans-transition data-baro-aller>${T('baroAction')}</a></p>
    </form>
  </div>
</section>

<section class="devis bande bande--nuit" id="devis">
  <div class="conteneur devis-grille">
    <div class="devis-tete section-tete">${titre(c, { surtitre: T('devisSurtitre'), texte: c.s('entreprises.devisTitre') })}<p data-anime>${T('devisTexte')}</p>
      <p data-anime><a class="lien-fleche lien-clair" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p></div>
    <div class="fpe" data-module="formulaire-par-etapes">
      <div class="fpe__carton">
        <form class="fpe__form" novalidate>
          <fieldset class="fpe__etape" data-etape="${c.s('devis.etape1')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${D('q1')}</h3></legend>
            <div class="fpe__groupe fpe__cartes" data-libelle="${c.s('devis.format')}">
              ${[1, 2, 3].map((n) => html`<label class="fpe__carte"><input type="radio" name="format" value="${c.s('devis.f' + n)}"${n === 1 ? brut(' required') : ''}><span class="fpe__icone" aria-hidden="true">${n}</span><span class="fpe__carte-titre">${D('f' + n)}</span><span class="fpe__carte-texte">${D('f' + n + 't')}</span></label>`)}
            </div>
            <div class="fpe__groupe fpe__puces" data-libelle="${c.s('devis.moment')}" role="group" aria-label="${c.s('devis.moment')}">
              <p class="fpe__libelle">${D('moment')}</p>
              ${[1, 2, 3, 4].map((n) => html`<label class="fpe__puce"><input type="radio" name="moment" value="${c.s('devis.m' + n)}"${n === 1 ? brut(' required') : ''}><span>${D('m' + n)}</span></label>`)}
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('devis.etape2')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${D('q2')}</h3></legend>
            <div class="fpe__champ"><label for="d-entreprise">${D('entreprise')}</label><input id="d-entreprise" name="entreprise" autocomplete="organization" required></div>
            <div class="fpe__champ"><label for="d-nom">${D('nom')}</label><input id="d-nom" name="nom" autocomplete="name" required></div>
            <div class="fpe__champ"><label for="d-email">${D('email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
            <div class="fpe__champ"><label for="d-tel">${D('tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel" required></div>
            <div class="fpe__champ"><label for="d-effectif">${D('effectif')}</label><input id="d-effectif" name="effectif" inputmode="numeric"></div>
            <label class="fpe__case"><input type="checkbox" name="accord" required data-hors-recap><span>${c.tb('devis.accord')}</span></label>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('devis.etape3')}" data-recap>
            <legend class="fpe__legende"><h3 class="fpe__titre">${D('q3')}</h3></legend>
            <div class="fpe__recap"></div>
          </fieldset>
          <div class="fpe__nav"><button type="button" class="bouton bouton--contour" data-precedent>${D('retour')}</button><button type="button" class="bouton" data-suivant>${D('continuer')}</button><button type="submit" class="bouton">${D('envoyer')}</button></div>
        </form>
        <div class="fpe__fin" hidden><h3>${D('merci')}</h3><p data-resume></p><p>${D('merciTexte')}</p><button type="button" class="bouton bouton--contour" data-recommencer>${D('nouvelle')}</button></div>
      </div>
    </div>
  </div>
</section>
`;
};
