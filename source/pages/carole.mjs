/* Carole : ouverture portrait (photo face à la mer) et citation de Platon en très grand, parcours en frise
   avec le hublot, techniques, formations, valeurs en mots géants, engagements et adhésions. */
import { html } from '../../outils/gabarit.mjs';
import { titre, finClaire, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'carole', fichier: 'carole', imagePartage: 'carole-portrait-1200.webp' };

export default (c) => {
  const T = (k) => c.t(`carole.${k}`);
  const img = c.donnees.images;
  const v = c.donnees.valeurs;
  return html`
<section class="ouv-portrait" id="debut">
  <div class="conteneur ouv-portrait-grille">
    ${c.media({ nom: 'carole-portrait', alt: img['carole-portrait'].alt, cadrage: '50% 30%', priorite: true, classe: 'ouv-portrait-media', sizes: '(max-width: 760px) 60vw, 38vw', attrs: 'data-iris-centre data-effet="portrait"' })}
    <div class="ouv-portrait-texte">
      <p class="surtitre ouv-apparait">${T('surtitre')}</p>
      <h1 class="ouv-titre ouv-titre--nom">${lignes([c.s('carole.titre1'), c.s('carole.titre2')])}</h1>
      <p class="ouv-role ouv-apparait">${T('role')}</p>
      <p class="ouv-intro ouv-apparait masque-ecran-bas">${T('texte')}</p>
      <p class="actions ouv-apparait">${c.lien('seances-et-tarifs', { ancre: 'rendez-vous', classe: 'bouton', texte: T('action'), attrs: 'data-action-principale' })}</p>
      <p class="ouv-info ouv-apparait" data-info-cle><strong>${T('info')}</strong></p>
    </div>
  </div>
</section>

<section class="citation bande bande--nuit" id="citation">
  <blockquote class="conteneur citation-bloc" data-effet="citation">
    <p class="citation-texte" data-citation>${c.t('carole.citationCite')}</p>
    <footer data-anime>${T('auteur')}</footer>
  </blockquote>
</section>

<section class="parcours conteneur" id="parcours">
  <div class="parcours-visuel">
    ${c.media({ nom: 'grok/hublot', alt: c.s('carole.hublotAlt'), classe: 'parcours-media hublot-forme', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-fx="parallaxe"' })}
  </div>
  <div class="parcours-texte">
    <div class="section-tete">${titre(c, { texte: c.s('carole.parcoursTitre') })}</div>
    <div class="frise">
      <svg class="frise-trait" viewBox="0 0 20 600" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M10 0 V600" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
      <ol class="frise-liste" data-anime="cascade">
        ${c.donnees.parcours.map((p) => html`<li><span class="frise-annee">${p.annee}</span><h3>${p.titre}</h3><p>${p.texte}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="carole-techniques bande bande--ciel" id="techniques">
  <div class="conteneur">
    <div class="section-tete">${titre(c, { texte: c.s('carole.techniquesTitre') })}<p data-anime>${T('techniquesTexte')}</p></div>
    <div class="techniques-grille" data-anime="cascade">
      ${c.donnees.techniques.map((t) => html`<article class="technique technique--clair">
        ${c.media({ nom: t.image, alt: t.alt, classe: 'technique-media', sizes: '(max-width: 760px) 90vw, 30vw' })}
        <h3>${t.titre}</h3><p>${t.texte}</p>
      </article>`)}
      <article class="technique technique--texte">
        <h3>${T('chinoise')}</h3><p>${T('chinoiseTexte')}</p>
      </article>
    </div>
  </div>
</section>

<div class="valeurs" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel>
  <p data-fx-rangee>${[...v, ...v].map((x, i) => (i % 2 ? html`<em>${x}</em> · ` : html`${x} · `))}</p>
</div>

<section class="formations conteneur" id="formations">
  <div class="formations-grille">
    <div>
      <div class="section-tete">${titre(c, { texte: c.s('carole.formationsTitre') })}</div>
      <ol class="formations-liste" data-anime="cascade">${c.donnees.formations.map((f, i) => html`<li><span class="formations-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${f}</li>`)}</ol>
      <h3 class="mini-titre">${T('valeursTitre')}</h3>
      <p class="valeurs-liste">${v.join(', ')}.</p>
    </div>
    <div class="engagements">
      <h3 class="mini-titre">${T('engagementsTitre')}</h3>
      <p>${T('engagementsTexte')}</p>
      <ul class="engagements-liste">
        <li><img src="/assets/images/logo-ffmbe-240.webp" alt="" width="240" height="63" loading="lazy"><span>${T('ffmbe')}</span></li>
        <li><img src="/assets/images/logo-spr-240.webp" alt="" width="240" height="67" loading="lazy"><span>${T('spr')}</span></li>
        <li><img src="/assets/images/logo-aps-240.webp" alt="" width="240" height="38" loading="lazy"><span>${T('aps')}</span></li>
      </ul>
      ${c.media({ nom: 'salon', alt: c.s('carole.salonAlt'), cadrage: '72% 50%', classe: 'engagements-media', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-fx="zoom"' })}
    </div>
  </div>
</section>

${finClaire(c, { titreTexte: c.s('carole.finTitre'), texte: c.s('carole.finTexte'), action: c.t('commun.actionEntete'), params: 'formule=premiere', image: 'carole-seance', alt: c.donnees.images['carole-seance'].alt, personne: true })}
`;
};
