/* Blocs communs à plusieurs pages : mêmes composants partout (titres, boutons, cartes, appel final). */
import { html, brut } from '../../outils/gabarit.mjs';
import { preparer, rendreBloc } from '../../assets/js/modules/horaires-ouvert-maintenant/horaires-calcul.js';

/* Titre de section : surtitre, h2 découpé en lignes, mot en italique corail (*mot* dans le texte). */
export function titre(c, { surtitre, texte, niveau = 'h2', id, classe = '' }) {
  const t = String(texte).split(/(\*[^*]+\*)/g).map((p) => (p.startsWith('*') ? html`<em>${p.slice(1, -1)}</em>` : html`${p}`));
  const balise = niveau === 'h1' ? 'h1' : niveau === 'h3' ? 'h3' : 'h2';
  return html`${surtitre ? html`<p class="surtitre" data-anime>${surtitre}</p>` : ''}${brut(`<${balise}${id ? ` id="${id}"` : ''} class="titre ${classe}" data-anime="lignes">`)}${t}${brut(`</${balise}>`)}`;
}

/* Liste de pastilles (situations, techniques). */
export const pastilles = (liste, classe = '') => html`<ul class="pastilles ${classe}">${liste.map((x) => html`<li>${x}</li>`)}</ul>`;

/* Tarifs à rouleaux (module de la bibliothèque) : cartes de prix qui roulent comme un compteur. */
export function tarifs(c, { liste, id = 'tarifs', titreId = 'trf-titre', surtitre, titreTexte, avant = '', apres = '', classe = '' }) {
  return html`<section class="trf tarifs bande bande--ciel ${classe}" data-module="tarifs-a-rouleaux" aria-labelledby="${titreId}" id="${id}">
  <div class="conteneur">
    <div class="trf__tete section-tete">${titre(c, { surtitre, texte: titreTexte, id: titreId })}${avant}</div>
    <ul class="trf__grille" data-anime="cascade">${liste.map((f) => html`<li class="trf__formule" data-formule="${f.nom}"${f.conseillee ? brut(' data-conseillee') : ''}>
      <h3 class="trf__nom">${f.nom}</h3>
      <p class="trf__prix" data-prix-bloc><span class="trf__montant" data-prix='{"base":"${f.prix}"}'>${f.prix}</span> <span class="trf__unite">€</span></p>
      <p class="trf__duree">${f.duree}</p>
      <p class="trf__texte">${f.texte}</p>
      ${c.lien('seances-et-tarifs', { ancre: 'rendez-vous', params: `formule=${f.formule}`, classe: 'bouton bouton--contour trf__choisir', texte: c.t('seances.choisir'), attrs: `aria-label="${c.s('seances.choisir')} : ${f.nom}"` })}
    </li>`)}</ul>
    ${apres}
  </div>
</section>`;
}

/* Horaires du cabinet (module de la bibliothèque) : JSON dans la page et semaine type en texte, lisible sans JavaScript. */
export function horaires(c, { titreTexte, note, classe = '', iris = false, sansCadran = false }) {
  const brutH = c.donnees.horaires;
  const d = preparer(JSON.parse(JSON.stringify(brutH)));
  return html`<div class="horaires ${classe}" data-module="horaires-ouvert-maintenant">
  <div class="horaires__grille">
    ${sansCadran ? '' : brut(`<div class="horaires__cadran" aria-hidden="true" data-effet="cadran"${iris ? ' data-iris-centre="disque"' : ''}></div>`)}
    <div class="horaires__texte">
      ${titreTexte ? html`<h2 class="horaires__titre">${titreTexte}</h2>` : ''}
      <p class="horaires__statut" data-horaires-statut><span class="horaires__pastille" aria-hidden="true"></span><span>${c.t('commun.horaires')}</span></p>
      <noscript><style>.horaires__cadran{display:none!important}.horaires__grille{grid-template-columns:minmax(0,1fr)!important}</style></noscript>
      ${brut(`<script type="application/json" data-horaires>${JSON.stringify(brutH).replace(/<\//g, '<\\/')}</script>`)}
      ${brut(`<div class="horaires__texte-adresse" data-horaires-texte>${d.adresses.map((a) => rendreBloc(a, false)).join('')}</div>`)}
      ${note ? html`<p class="horaires__note">${note}</p>` : ''}
    </div>
  </div>
</div>`;
}

/* Fin de page légère (pages intérieures) : texte et actions à gauche, une photo en hublot à droite, sur le ciel. */
export function finClaire(c, { titreTexte, texte, action, image, alt = '', ancre = 'rendez-vous', page = 'seances-et-tarifs', params = '', id = 'fin', secondaire = null, personne = false }) {
  return html`<section class="fin-claire bande bande--ciel" id="${id}">
  <div class="conteneur fin-claire-grille">
    <div class="fin-claire-texte">
      <h2 class="titre" data-anime="lignes">${titreTexte}</h2>
      <p class="appel-texte" data-anime>${texte}</p>
      <p class="actions" data-anime>
        ${c.lien(page, { ancre, params, classe: 'bouton', texte: action, attrs: 'data-survol="magnetique"' })}
        ${secondaire || html`<a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>`}
      </p>
      <p class="fin-claire-infos" data-anime><span>${c.site.contact.adresse}</span><span data-statut-jour data-h="${JSON.stringify(c.donnees.horaires)}"></span></p>
    </div>
    ${c.media({ nom: image, alt, classe: `fin-claire-media ${personne ? 'hublot-forme' : 'fin-claire-media--cadre'}`, sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  </div>
</section>`;
}

/* Curseur d'âge des enfants : la durée et le prix suivent l'âge choisi ; la liste reste lisible sans JavaScript. */
export function curseurAge(c, { id = 'age' } = {}) {
  const liste = c.donnees['tarifs-enfants'];
  const bornes = { bebe: [0, 5], enfant: [6, 10], ado: [11, 17] };
  return html`<div class="age" data-age data-effet="age" data-tranches="${JSON.stringify(liste.map((t) => ({ id: t.id, de: bornes[t.id][0], a: bornes[t.id][1], duree: t.duree, prix: t.prix ? `${t.prix} €` : c.s('seances.tarifAdulte') })))}">
  <div class="age-reglage">
    <label class="age-libelle" for="${id}">${c.t('seances.ageLibelle')} <output class="age-valeur" for="${id}" data-age-valeur>7 ${c.t('seances.ans')}</output></label>
    <input type="range" id="${id}" min="0" max="17" step="1" value="7" data-age-curseur>
    <p class="age-resultat" aria-live="polite"><span data-age-duree>45 min</span> · <b data-age-prix>55 €</b></p>
  </div>
  <ul class="tarifs-lignes">${liste.map((t) => html`<li data-tranche="${t.id}"><span>${t.nom}</span><span>${t.duree}</span><strong data-prix>${t.prix ? `${t.prix} €` : c.s('seances.tarifAdulte')}</strong></li>`)}</ul>
</div>`;
}

/* Appel final de page, sur la nuit, avec l'horizon du soir. */
export function appelFinal(c, { titreTexte, texte, action, ancre = 'rendez-vous', page = 'seances-et-tarifs', params = '', id = 'fin', citation = false }) {
  return html`<section class="appel bande bande--nuit" id="${id}">
  ${c.media({ nom: 'grok/horizon-nuit', alt: '', classe: 'appel-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <span class="appel-soleil" data-effet="coucher" aria-hidden="true"></span>
  <div class="conteneur appel-contenu">
    ${citation ? html`<blockquote class="appel-citation"><p data-anime="mots">${`« ${citation.texte} »`}</p><footer data-anime>${citation.auteur}</footer></blockquote>`
      : html`<h2 class="titre" data-anime="lignes">${titreTexte}</h2>`}
    <p class="appel-texte" data-anime>${texte}</p>
    <p class="actions" data-anime>
      ${c.lien(page, { ancre, params, classe: 'bouton', texte: action, attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>
    </p>
    <p class="appel-infos" data-anime><span>${c.site.contact.adresse}</span><span data-statut-jour data-h="${JSON.stringify(c.donnees.horaires)}"></span></p>
  </div>
</section>`;
}

/* Texte avec un mot en italique corail : *mot*. */
export const em = (s) => html`${String(s).split(/(\*[^*]+\*)/g).map((p) => (p.startsWith('*') ? html`<em>${p.slice(1, -1)}</em>` : html`${p}`))}`;

/* Lignes de titre d'ouverture (masque + ligne animée par le projet). */
export const lignes = (liste) => html`${liste.map((l) => html`<span class="ligne-masque"><span class="ouv-ligne">${em(l)}</span></span>`)}`;
