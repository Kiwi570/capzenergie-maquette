/* Accueil v2 : « Cap sur l'horizon ». Premier écran : l'aube en pleine page, un grand soleil qui se lève et se couche
   au rythme du souffle (5 s / 5 s) derrière les collines ; on le tire vers le haut pour six respirations guidées.
   Puis la boussole à tourner, deux savoirs sous les mains (le pied de la photo de Carole dont les zones s'allument,
   la grande roue des cinq éléments), la séance en trois temps, tarifs, Carole, atelier, appel final. */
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

/* Le pied : la vraie photo de Carole (pouces sous la voûte), les zones réflexes s'y allument en lumière douce.
   Positions en % de la photo (talon en haut, orteils en bas à gauche). */
const ZONES_PHOTO = { bassin: [57, 37, 20], colonne: [62, 52, 15], ventre: [48, 57, 19], plexus: [43, 66, 14], poitrine: [38, 74, 18], sinus: [27, 84, 13], tete: [34, 93, 14] };
function pied(c, zones) {
  return html`<div class="pied-photo" data-effet="pied" data-grille="manipuler" tabindex="0" role="group" aria-label="${c.s('accueil.savoirs.piedGroupe')}" aria-describedby="pied-legende" data-zones="${JSON.stringify(zones.map((z) => ({ id: z.id, nom: typo(z.nom), texte: typo(z.texte) })))}">
    <div class="pied-photo-zoom">
      ${c.media({ nom: 'reflexologie-pied', alt: c.donnees.images['reflexologie-pied'].alt, cadrage: '50% 50%', classe: 'pied-photo-media', sizes: '(max-width: 760px) 80vw, 30vw' })}
      ${zones.map((z) => { const [x, y, r] = ZONES_PHOTO[z.id]; return html`<span class="pied-lumiere" data-zone="${z.id}" style="left:${x}%;top:${y}%;--r:${r}%"></span>`; })}
    </div>
  </div>`;
}

/* La roue des cinq éléments : cycle d'engendrement (cercle fléché) et de contrôle (étoile). */
function roue(elements) {
  const R = 134, C = 210, pos = elements.map((_, k) => { const a = ((k * 72 - 90) * Math.PI) / 180; return [C + Math.cos(a) * R, C + Math.sin(a) * R]; });
  const fleches = pos.map(([x1, y1], k) => {
    const a1 = ((k * 72 - 90 + 20) * Math.PI) / 180, a2 = ((k * 72 - 90 + 52) * Math.PI) / 180;
    const p1 = [C + Math.cos(a1) * R, C + Math.sin(a1) * R], p2 = [C + Math.cos(a2) * R, C + Math.sin(a2) * R];
    return `<path class="roue-fleche" d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${R} ${R} 0 0 1 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" marker-end="url(#pointe)"/>`;
  }).join('');
  const etoile = pos.map((_, k) => { const [x1, y1] = pos[k], [x2, y2] = pos[(k + 2) % 5]; return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`; }).join('');
  return brut(`<svg class="roue-svg" viewBox="2 2 416 416" aria-hidden="true">
    <defs><marker id="pointe" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" class="roue-pointe"/></marker></defs>
    <circle class="roue-repere" cx="${C}" cy="${C - R}" r="66"/>
    <g class="roue-tour" data-roue-tour>
      <circle class="roue-cercle" cx="${C}" cy="${C}" r="${R}"/>
      <g class="roue-etoile">${etoile}</g>
      ${fleches}
      ${elements.map((e, k) => `<g class="roue-noeud" data-element="${e.id}" data-k="${k}"><circle cx="${pos[k][0].toFixed(1)}" cy="${pos[k][1].toFixed(1)}" r="54"/><text x="${pos[k][0].toFixed(1)}" y="${(pos[k][1] + 8).toFixed(1)}" text-anchor="middle" data-cx="${pos[k][0].toFixed(1)}" data-cy="${pos[k][1].toFixed(1)}">${e.nom.replace(/^(Le |La |L')/, '')}</text></g>`).join('')}
    </g>
    <circle class="roue-centre" cx="${C}" cy="${C}" r="10"/>
  </svg>`);
}

export default (c) => {
  const T = (k) => c.t(`accueil.${k}`);
  const S = (k) => c.s(`accueil.${k}`);
  const besoins = c.donnees.besoins;
  const atelier = c.donnees.atelier;
  const zones = c.donnees.pied;
  const elements = c.donnees.elements;
  return html`
<section class="ouv-accueil ouv-aube ecran" id="debut" data-aube>
  <figure class="media aube-scene" data-grok>
    <picture class="aube-ciel" aria-hidden="true"><source media="(max-width: 760px) and (orientation: portrait)" srcset="/assets/images/grok/aube-ciel-mobile-640.webp 640w" sizes="100vw"><img src="/assets/images/grok/aube-ciel-1440.webp" srcset="/assets/images/grok/aube-ciel-960.webp 960w, /assets/images/grok/aube-ciel-1440.webp 1440w, /assets/images/grok/aube-ciel-1920.webp 1920w" sizes="100vw" alt="" width="1440" height="810" fetchpriority="high" decoding="async"></picture>
    <span class="aube-clair" aria-hidden="true"></span>
    <span class="aube-chaleur" data-aube-chaleur aria-hidden="true"></span>
    <span class="aube-voile" aria-hidden="true"></span>
    <div class="aube-soleil" data-soleil-scene data-superpose>
      <div class="soleil-mobile" data-soleil-mobile>
        <button type="button" class="soleil" data-soleil data-iris-centre="disque" data-effet="soleil" data-grille="manipuler" aria-label="${S('hero.soleil')}" data-textes="${JSON.stringify({ inspirez: typo(S('respirer.inspirez')), expirez: typo(S('respirer.expirez')), cycle: typo(S('respirer.cycle')), fini: typo(S('respirer.fini')), arreter: typo(S('hero.arreter')) })}"><span class="soleil-coeur" aria-hidden="true"></span></button>
      </div>
    </div>
    <picture class="aube-sol" aria-hidden="true"><source media="(max-width: 760px) and (orientation: portrait)" srcset="/assets/images/grok/aube-sol-mobile-640.webp 640w" sizes="100vw"><img src="/assets/images/grok/aube-sol-1440.webp" srcset="/assets/images/grok/aube-sol-960.webp 960w, /assets/images/grok/aube-sol-1440.webp 1440w, /assets/images/grok/aube-sol-1920.webp 1920w" sizes="100vw" alt="" width="1440" height="810" decoding="async"></picture>
    <figcaption class="mention-ia">${c.t('commun.mentionIa')}</figcaption>
  </figure>
  <div class="aube-consigne" data-superpose>
    <p class="aube-mot" data-soleil-mot aria-hidden="true">${T('respirer.expirez')}</p>
    <p class="aube-aide" data-aube-aide><span class="aube-fleche" aria-hidden="true">↑</span> ${T('hero.aide')}</p>
    <p class="aube-compte" data-aube-compte aria-live="polite"></p>
  </div>
  <div class="ouv-accueil-texte">
    <p class="surtitre ouv-apparait">${T('hero.surtitre')}</p>
    <h1 class="ouv-titre"><span class="ligne-masque"><span class="ouv-ligne">${T('hero.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne"><em>${T('hero.titre2')}</em></span></span><span class="ligne-masque"><span class="ouv-ligne">${T('hero.titre3')}</span></span></h1>
    <p class="ouv-intro ouv-apparait">${T('hero.texte')}</p>
    <p class="actions ouv-apparait">
      ${c.lien('seances-et-tarifs', { ancre: 'rendez-vous', params: 'formule=premiere', classe: 'bouton bouton--grand', texte: T('hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
    </p>
    <p class="ouv-info ouv-apparait" data-info-cle><strong>${T('hero.info')}</strong></p>
    <p class="ouv-lieu ouv-apparait masque-ecran-tres-bas">${T('hero.lieu')}</p>
  </div>
  <div class="hublot-cadre">
    ${c.media({ nom: 'carole-seance', alt: c.donnees.images['carole-seance'].alt, cadrage: c.donnees.images['carole-seance'].cadrage, cadrageMobile: '50% 40%', priorite: true, classe: 'hublot', sizes: '(max-width: 760px) 46vw, 30vw', attrs: 'data-effet="hublot"' })}
  </div>
</section>


<section class="cap bande bande--ciel" id="cap">
  <div class="conteneur cap-grille">
    <div class="cap-tete section-tete">${titre(c, { surtitre: T('cap.surtitre'), texte: S('cap.titre') })}<p data-anime>${T('cap.texte')}</p></div>
    <div class="boussole" data-effet="boussole" data-grille="manipuler">
      <div class="boussole-rose" data-boussole-rose>
        ${rose(besoins)}
        ${besoins.map((b) => html`<span class="rose-libelle" style="--a:${b.angle}deg" aria-hidden="true"><span>${b.court}</span></span>`)}
      </div>
      <svg class="boussole-aiguille" viewBox="0 0 40 300" aria-hidden="true" data-aiguille><g class="aiguille-frisson"><path class="aiguille-nord" d="M20 0 L32 150 H8 Z"/><path class="aiguille-sud" d="M8 150 H32 L20 300 Z"/><circle cx="20" cy="150" r="9"/></g></svg>
    </div>
    <div class="cap-liste" role="radiogroup" aria-label="${S('cap.groupe')}">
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
</section>

<section class="savoirs" id="savoirs">
  <div class="conteneur section-tete section-tete--centre">${titre(c, { surtitre: T('savoirs.surtitre'), texte: S('savoirs.titre') })}</div>
  <div class="savoirs-duo">
    <div class="savoir savoir--occident" data-moitie="g">
      <div class="savoir-tete"><p class="savoir-kicker">${T('savoirs.occident')}</p><h3>${T('savoirs.piedTitre')}</h3><p>${T('savoirs.piedTexte')}</p></div>
      ${pied(c, zones)}
      <div class="pied-legende" id="pied-legende" aria-live="polite"><p class="pied-legende-nom" data-pied-nom>${zones[3].nom}</p><p data-pied-texte>${zones[3].texte}</p><p class="note">${T('savoirs.piedNote')}</p></div>
    </div>
    <div class="savoir savoir--orient" data-moitie="d">
      <div class="savoir-tete"><p class="savoir-kicker">${T('savoirs.orient')}</p><h3>${T('savoirs.roueTitre')}</h3><p>${T('savoirs.roueTexte')}</p></div>
      <div class="roue" data-effet="cinq-elements" data-grille="manipuler" tabindex="0" role="group" aria-label="${S('savoirs.roueGroupe')}" aria-describedby="roue-legende" data-elements="${JSON.stringify(elements.map((e) => ({ id: e.id, nom: typo(e.nom), saison: typo(e.saison), emotion: typo(e.emotion), qualite: typo(e.qualite) })))}">
        ${roue(elements)}
      </div>
      <div class="roue-legende" id="roue-legende" aria-live="polite">
        <p class="roue-legende-nom" data-roue-nom>${elements[0].nom}</p>
        <p class="roue-legende-ligne"><span>${T('savoirs.saison')}</span> <b data-roue-saison>${elements[0].saison}</b> · <span>${T('savoirs.emotion')}</span> <b data-roue-emotion>${elements[0].emotion}</b></p>
        <p data-roue-qualite>${elements[0].qualite}</p>
      </div>
    </div>
  </div>
  <div class="conteneur savoirs-aussi">
    <p class="mini-titre" data-anime>${T('savoirs.aussi')}</p>
    <ul class="aussi-liste" data-anime="cascade">
      ${c.donnees.techniques.filter((t) => !['reflexologie', 'energetique'].includes(t.id)).map((t) => html`<li><h3>${t.titre}</h3><p>${t.texte}</p></li>`)}
    </ul>
    <p data-anime>${c.lien('carole', { ancre: 'techniques', classe: 'lien-fleche', texte: html`${T('techniques.lien')} <span aria-hidden="true">→</span>` })}</p>
  </div>
</section>

<section class="seance conteneur" id="seance">
  <div class="seance-haut">
    <div class="seance-tete section-tete">${titre(c, { surtitre: T('seance.surtitre'), texte: S('seance.titre') })}<p class="seance-note" data-anime>${T('seance.note')}</p></div>
    ${c.media({ nom: 'grok/energetique', alt: c.donnees.images['grok/energetique'].alt, cadrage: '50% 60%', classe: 'seance-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
  </div>
  <div class="seance-rangee">
    <svg class="seance-trait" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M0 10 H1000" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
    <ol class="seance-etapes" data-anime="cascade">
      ${[1, 2, 3].map((n) => html`<li><span class="seance-num" aria-hidden="true">${n}</span><h3>${T(`seance.e${n}`)}</h3><p>${T(`seance.e${n}Texte`)}</p></li>`)}
    </ol>
  </div>
</section>

${tarifs(c, { liste: c.donnees.tarifs, surtitre: T('tarifs.surtitre'), titreTexte: S('tarifs.titre'), classe: 'tarifs--accueil',
  apres: html`<div class="tarifs-pied" data-anime>
      <p class="tarifs-enfants"><span class="mini-titre">${T('tarifs.enfantsTitre')}</span>${c.donnees['tarifs-enfants'].map((e) => html`<span class="enfant-prix"><b>${e.prix ? `${e.prix} €` : T('tarifs.adoPrix')}</b> ${e.nom} · ${e.duree}</span>`)}</p>
      <p class="tarifs-tva">${c.t('commun.tva')}</p>
    </div>
    <p class="actions" data-anime>${c.lien('seances-et-tarifs', { classe: 'bouton bouton--contour', texte: T('tarifs.tous') })}${c.lien('seances-et-tarifs', { ancre: 'carte-cadeau', classe: 'lien-fleche', texte: html`${T('tarifs.cadeau')} <span aria-hidden="true">→</span>` })}</p>` })}

<aside class="bande-cadeau" data-saison="11-15:12-24" hidden>
  <div class="conteneur bande-cadeau-ligne">
    <p><b>${T('cadeau.titre')}</b> ${T('cadeau.texte')}</p>
    ${c.lien('seances-et-tarifs', { ancre: 'carte-cadeau', classe: 'lien-fleche', texte: html`${T('cadeau.action')} <span aria-hidden="true">→</span>` })}
  </div>
</aside>

<section class="carole conteneur" id="carole">
  ${c.media({ nom: 'carole-portrait', alt: c.donnees.images['carole-portrait'].alt, cadrage: '50% 30%', classe: 'carole-media hublot-cadre-photo', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
  <div class="carole-texte">
    ${titre(c, { surtitre: T('carole.surtitre'), texte: S('carole.titre') })}
    <p data-anime>${T('carole.texte')}</p>
    <p class="carole-adhesions" data-anime>${c.t('commun.adhesions')}</p>
    <blockquote class="temoignage" data-anime>
      <p>${c.t('accueil.carole.temoignageCite')}</p>
      <footer>${T('carole.temoin')} · <span>${T('carole.temoignageSuite')}</span></footer>
    </blockquote>
    <p data-anime>${c.lien('carole', { classe: 'lien-fleche', texte: html`${T('carole.lien')} <span aria-hidden="true">→</span>` })}</p>
  </div>
</section>

<section class="atelier bande bande--ciel" id="atelier">
  <div class="conteneur atelier-grille">
    <div class="atelier-texte">
      <p class="surtitre" data-anime>${T('atelier.surtitre')}</p>
      <h2 class="titre" data-anime="lignes">${atelier.titre}</h2>
      <p class="atelier-sous" data-anime>${atelier.sousTitre}</p>
      <p class="atelier-lien-souffle" data-anime>${T('atelier.suite')}</p>
    </div>
    <div class="atelier-infos">
      <p class="atelier-date" data-anime><span class="atelier-jour">${atelier.dateTexte}</span> <span class="atelier-compte" data-compte-a-rebours="${atelier.date}" data-textes="${JSON.stringify(Object.fromEntries(['dans', 'demain', 'aujourdhui'].map((k) => [k, typo(S('atelier.' + k))])))}"></span></p>
      <ul class="atelier-programme" data-anime="cascade">${atelier.programme.map((p) => html`<li>${p}</li>`)}</ul>
      <p data-anime>${T('atelier.lieu')} · ${T('atelier.horaire')}</p>
      <p class="actions" data-anime>${c.lien('seances-et-tarifs', { ancre: 'atelier', classe: 'bouton', texte: T('atelier.action') })}</p>
    </div>
  </div>
</section>

${appelFinal(c, { citation: { texte: S('fin.citation'), auteur: S('fin.auteur') }, texte: S('fin.texte'), action: T('fin.action'), params: 'formule=premiere' })}
`;
};
