/* Accueil : « Cap sur l'horizon ». Ouverture hublot (photo de Carole) et soleil, boussole des besoins,
   approche Occident / Orient, techniques qui glissent, une minute pour respirer, la séance en trois temps,
   tarifs à rouleaux, Carole, atelier collectif, appel final sur l'horizon du soir. */
import { html, brut, typo } from '../../outils/gabarit.mjs';
import { titre, tarifs, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'carole-seance-1200.webp', styles: ['js/modules/tarifs-a-rouleaux/module.css'] };

/* Rose de la boussole : graduations et repères des cinq besoins. */
function rose(besoins) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i * 5 * Math.PI) / 180, long = i % 6 === 0, r1 = long ? 156 : 162, r2 = 170;
    return `<line x1="${(200 + Math.sin(a) * r1).toFixed(1)}" y1="${(200 - Math.cos(a) * r1).toFixed(1)}" x2="${(200 + Math.sin(a) * r2).toFixed(1)}" y2="${(200 - Math.cos(a) * r2).toFixed(1)}"${long ? ' class="long"' : ''}/>`;
  }).join('');
  const points = besoins.map((b) => { const a = (b.angle * Math.PI) / 180; return `<circle class="rose-point" data-point="${b.id}" cx="${(200 + Math.sin(a) * 122).toFixed(1)}" cy="${(200 - Math.cos(a) * 122).toFixed(1)}" r="7"/>`; }).join('');
  return brut(`<svg class="rose" viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="186" class="rose-anneau"/><circle cx="200" cy="200" r="122" class="rose-cercle"/><circle cx="200" cy="200" r="60" class="rose-cercle rose-cercle--fin"/>
    <g class="rose-ticks">${ticks}</g>
    <path class="rose-etoile" d="M200 92 L214 186 L308 200 L214 214 L200 308 L186 214 L92 200 L186 186 Z"/>
    ${points}
  </svg>`);
}

export default (c) => {
  const T = (k) => c.t(`accueil.${k}`);
  const besoins = c.donnees.besoins;
  const atelier = c.donnees.atelier;
  return html`
<section class="ouv-accueil ecran" id="debut">
  <div class="ouv-accueil-texte">
    <p class="surtitre ouv-apparait">${T('hero.surtitre')}</p>
    <h1 class="ouv-titre"><span class="ligne-masque"><span class="ouv-ligne">${T('hero.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne"><em>${T('hero.titre2')}</em></span></span><span class="ligne-masque"><span class="ouv-ligne">${T('hero.titre3')}</span></span></h1>
    <p class="ouv-intro ouv-apparait masque-ecran-tres-bas">${T('hero.texte')}</p>
    <p class="actions ouv-apparait">
      ${c.lien('seances-et-tarifs', { ancre: 'rendez-vous', classe: 'bouton', texte: T('hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour masque-ecran-bas" href="#cap" data-sans-transition>${T('hero.secondaire')}</a>
    </p>
    <p class="ouv-info ouv-apparait" data-info-cle><strong>${T('hero.info')}</strong></p>
    <p class="ouv-lieu ouv-apparait masque-ecran-tres-bas">${T('hero.lieu')}</p>
  </div>
  <div class="hublot-cadre">
    <svg class="horizon" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true" data-effet="horizon" data-superpose><path data-horizon d="M0 60 H1600" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>
    ${c.media({ nom: 'carole-seance', alt: c.donnees.images['carole-seance'].alt, cadrage: c.donnees.images['carole-seance'].cadrage, cadrageMobile: '45% 30%', priorite: true, classe: 'hublot', sizes: '(max-width: 760px) 90vw, 36vw', attrs: 'data-effet="hublot"' })}
    <span class="soleil" data-iris-centre="disque" data-boucle-css aria-hidden="true"></span>
  </div>
</section>

<section class="cap bande bande--ciel" id="cap">
  <div class="conteneur cap-grille">
    <div class="cap-tete section-tete">${titre(c, { surtitre: T('cap.surtitre'), texte: c.s('accueil.cap.titre') })}<p data-anime>${T('cap.texte')}</p></div>
    <div class="boussole" data-effet="boussole">
      <div class="boussole-rose" data-boussole-rose>
        ${rose(besoins)}
        ${besoins.map((b) => html`<span class="rose-libelle" style="--a:${b.angle}deg" aria-hidden="true"><span>${b.court}</span></span>`)}
      </div>
      <svg class="boussole-aiguille" viewBox="0 0 40 300" aria-hidden="true" data-aiguille><path class="aiguille-nord" d="M20 0 L32 150 H8 Z"/><path class="aiguille-sud" d="M8 150 H32 L20 300 Z"/><circle cx="20" cy="150" r="9"/></svg>
    </div>
    <div class="cap-choix">
      <div class="cap-liste" role="radiogroup" aria-label="${c.s('accueil.cap.groupe')}">
        ${besoins.map((b, i) => html`<button type="button" class="cap-bouton" role="radio" aria-checked="${i === 0 ? 'true' : 'false'}" tabindex="${i === 0 ? '0' : '-1'}" data-besoin="${b.id}" data-angle="${b.angle}">${b.titre}</button>`)}
      </div>
      <div class="cap-cartes">
        ${besoins.map((b, i) => html`<article class="cap-carte${i === 0 ? ' est-active' : ''}" data-carte="${b.id}" id="cap-${b.id}">
          <h3>${b.titre}</h3>
          <p>${b.texte}</p>
          <p class="cap-techniques"><span>${T('cap.techniques')}</span> ${b.techniques.join(' · ')}</p>
          <p class="cap-format" data-prix>${b.format}</p>
          ${c.lien(b.page, { ancre: b.ancre, classe: 'lien-fleche', texte: html`${b.lien} <span aria-hidden="true">→</span>` })}
        </article>`)}
      </div>
    </div>
  </div>
</section>

<section class="approche" id="approche">
  <div class="conteneur section-tete section-tete--centre">${titre(c, { texte: c.s('accueil.approche.titre') })}<p data-anime>${T('approche.texte')}</p></div>
  <div class="approche-duo" data-effet="occident-orient">
    <div class="approche-moitie approche-moitie--occident" data-moitie="g">
      <svg class="approche-dessin" viewBox="0 0 200 320" aria-hidden="true" data-fx="trace" data-visuel>
        <path d="M100 14 C 70 70, 70 120, 92 160 C 112 196, 128 236, 100 306" fill="none" stroke="currentColor" stroke-width="2"/>
        ${brut(Array.from({ length: 12 }, (_, i) => { const y = 30 + i * 23, x = 100 + Math.sin((i / 11) * Math.PI * 2.2) * 14; return `<rect x="${(x - 20).toFixed(1)}" y="${y}" width="40" height="15" rx="6" fill="none" stroke="currentColor" stroke-width="1.6"/>`; }).join(''))}
      </svg>
      <div><h3>${T('approche.occident')}</h3><p>${T('approche.occidentTexte')}</p></div>
    </div>
    <div class="approche-moitie approche-moitie--orient" data-moitie="d">
      <svg class="approche-dessin" viewBox="0 0 200 320" aria-hidden="true" data-fx="trace" data-visuel>
        <circle cx="100" cy="160" r="118" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 6"/>
        <path d="M100 52 L 203 127 L 163 248 L 37 248 L -3 127 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <path d="M100 52 L 163 248 L -3 127 L 203 127 L 37 248 Z" fill="none" stroke="currentColor" stroke-width="1" opacity=".55"/>
        ${brut([[100, 52], [203, 127], [163, 248], [37, 248], [-3, 127]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="currentColor"/>`).join(''))}
      </svg>
      <div><h3>${T('approche.orient')}</h3><p>${T('approche.orientTexte')}</p></div>
    </div>
  </div>
</section>

<section class="techniques bande bande--nuit" id="techniques">
  <div class="conteneur techniques-tete section-tete">
    ${titre(c, { surtitre: T('techniques.surtitre'), texte: c.s('accueil.techniques.titre') })}
    <p data-anime>${T('techniques.texte')}</p>
    <p data-anime>${c.lien('carole', { ancre: 'techniques', classe: 'lien-fleche', texte: html`${T('techniques.lien')} <span aria-hidden="true">→</span>` })}</p>
  </div>
  <div class="techniques-fenetre">
    <div class="techniques-piste" data-effet="glisse" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.techniques.region')}">
      ${c.donnees.techniques.map((t, i) => html`<article class="technique" style="--i:${i}">
        ${c.media({ nom: t.image, alt: t.alt, classe: 'technique-media', sizes: '(max-width: 760px) 74vw, 26vw' })}
        <h3>${t.titre}</h3>
        <p>${t.texte}</p>
      </article>`)}
    </div>
  </div>
</section>

<section class="respirer" id="respirer" data-effet="souffle">
  ${c.media({ nom: 'grok/horizon-aube', alt: '', classe: 'respirer-fond', sizes: '100vw' })}
  <span class="respirer-voile" aria-hidden="true"></span>
  <div class="conteneur respirer-grille">
    <div class="respirer-texte section-tete">${titre(c, { surtitre: T('respirer.surtitre'), texte: c.s('accueil.respirer.titre') })}<p data-anime>${T('respirer.texte')}</p><p class="note" data-anime>${T('respirer.note')}</p></div>
    <div class="souffle" data-souffle data-textes="${JSON.stringify(Object.fromEntries(['inspirez', 'expirez', 'pret', 'fini', 'cycle', 'commencer', 'reprendre', 'pause'].map((k) => [k, typo(c.s('accueil.respirer.' + k))])))}">
      <div class="souffle-ciel" aria-hidden="true">
        <span class="souffle-soleil" data-souffle-soleil></span>
        <span class="souffle-horizon"></span>
      </div>
      <p class="souffle-consigne" data-souffle-consigne aria-live="polite">${T('respirer.pret')}</p>
      <p class="souffle-compte" data-souffle-compte>${c.s('accueil.respirer.cycle').replace('{n}', '0')}</p>
      <div class="souffle-barre" aria-hidden="true"><span data-souffle-barre></span></div>
      <button type="button" class="bouton" data-souffle-bouton>${T('respirer.commencer')}</button>
    </div>
  </div>
</section>

<section class="seance conteneur" id="seance">
  <div class="seance-tete section-tete">${titre(c, { surtitre: T('seance.surtitre'), texte: c.s('accueil.seance.titre') })}</div>
  <div class="seance-grille">
    <div class="seance-etapes-bloc">
      <svg class="seance-trait" viewBox="0 0 20 600" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M10 0 V600" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
      <ol class="seance-etapes" data-anime="cascade">
        ${[1, 2, 3].map((n) => html`<li><span class="seance-num" aria-hidden="true">${n}</span><div><h3>${T(`seance.e${n}`)}</h3><p>${T(`seance.e${n}Texte`)}</p></div></li>`)}
      </ol>
      <p class="seance-note" data-anime>${T('seance.note')}</p>
    </div>
    ${c.media({ nom: 'cabinet', alt: c.s('accueil.seance.alt'), cadrage: '60% 60%', classe: 'seance-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

${tarifs(c, { liste: c.donnees.tarifs, surtitre: T('tarifs.surtitre'), titreTexte: c.s('accueil.tarifs.titre'),
  apres: html`<p class="tarifs-pied" data-anime><span>${T('tarifs.enfants')}</span> <span>${c.t('commun.tva')}</span></p>
    <p class="actions" data-anime>${c.lien('seances-et-tarifs', { classe: 'bouton bouton--contour', texte: T('tarifs.tous') })}${c.lien('seances-et-tarifs', { ancre: 'carte-cadeau', classe: 'lien-fleche', texte: html`${T('tarifs.cadeau')} <span aria-hidden="true">→</span>` })}</p>` })}

<section class="carole conteneur" id="carole">
  ${c.media({ nom: 'carole-portrait', alt: c.donnees.images['carole-portrait'].alt, cadrage: '50% 30%', classe: 'carole-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
  <div class="carole-texte">
    ${titre(c, { surtitre: T('carole.surtitre'), texte: c.s('accueil.carole.titre') })}
    <p data-anime>${T('carole.texte')}</p>
    <ul class="logos" data-anime="cascade">
      <li><img src="/assets/images/logo-ffmbe-240.webp" alt="FFMBE, Fédération Française de Massages Bien-être" width="240" height="63" loading="lazy"></li>
      <li><img src="/assets/images/logo-spr-240.webp" alt="SPR, Syndicat Professionnel des Réflexologues" width="240" height="67" loading="lazy"></li>
      <li><img src="/assets/images/logo-aps-240.webp" alt="APS, Association des Professionnels de Santé de Vélizy-Villacoublay" width="240" height="38" loading="lazy"></li>
    </ul>
    <blockquote class="temoignage" data-anime>
      <p>${c.t('accueil.carole.temoignageCite')}</p>
      <footer>${T('carole.temoin')} · <span>${T('carole.temoignageSuite')}</span></footer>
    </blockquote>
    <p data-anime>${c.lien('carole', { classe: 'lien-fleche', texte: html`${T('carole.lien')} <span aria-hidden="true">→</span>` })}</p>
  </div>
</section>

<section class="atelier bande bande--ciel" id="atelier">
  <div class="conteneur atelier-grille">
    ${c.media({ nom: 'grok/atelier', alt: c.s('accueil.atelier.alt'), classe: 'atelier-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe"' })}
    <div class="atelier-texte">
      <p class="surtitre" data-anime>${T('atelier.surtitre')}</p>
      <h2 class="titre" data-anime="lignes">${atelier.titre}</h2>
      <p class="atelier-sous" data-anime>${atelier.sousTitre}</p>
      <p class="atelier-date" data-anime><span class="atelier-jour">${atelier.dateTexte}</span> <span class="atelier-compte" data-compte-a-rebours="${atelier.date}" data-textes="${JSON.stringify(Object.fromEntries(['dans', 'demain', 'aujourdhui'].map((k) => [k, typo(c.s('accueil.atelier.' + k))])))}"></span></p>
      <ul class="atelier-programme" data-anime="cascade">${atelier.programme.map((p) => html`<li>${p}</li>`)}</ul>
      <p data-anime>${T('atelier.lieu')} · ${T('atelier.horaire')}</p>
      <p class="actions" data-anime>${c.lien('seances-et-tarifs', { ancre: 'atelier', classe: 'bouton', texte: T('atelier.action') })}</p>
    </div>
  </div>
</section>

${appelFinal(c, { citation: { texte: c.s('accueil.fin.citation'), auteur: c.s('accueil.fin.auteur') }, texte: c.s('accueil.fin.texte'), action: T('fin.action') })}
`;
};
