/* Séances et tarifs (page de catégorie : rendez-vous) : ouverture « 90 € » en très grand, tarifs à rouleaux,
   enfants, prise de rendez-vous simulée sur les vrais horaires du cabinet, carte cadeau qui se compose,
   atelier collectif avec compte à rebours, avant et après la séance, questions fréquentes. */
import { html, brut, typo } from '../../outils/gabarit.mjs';
import { titre, tarifs, appelFinal, lignes } from '../gabarits/blocs.mjs';

export const page = {
  cle: 'seances-et-tarifs', fichier: 'seances-et-tarifs', imagePartage: 'cabinet-1440.webp',
  styles: ['js/modules/tarifs-a-rouleaux/module.css', 'js/modules/formulaire-par-etapes/module.css', 'js/modules/carte-cadeau-qui-se-compose/module.css'],
};

export default (c) => {
  const T = (k) => c.t(`seances.${k}`);
  const R = (k) => c.t(`rdv.${k}`);
  const a = c.donnees.atelier;
  const prestations = [...c.donnees.tarifs.map((t) => ({ id: t.formule, nom: t.nom, duree: t.duree, prix: `${t.prix} €`, minutes: t.id === 'premiere' ? 90 : 75 })),
    ...c.donnees['tarifs-enfants'].filter((t) => t.prix).map((t) => ({ id: t.formule, nom: t.nom, duree: t.duree, prix: `${t.prix} €`, minutes: t.id === 'bebe' ? 30 : 45 }))];
  return html`
<section class="ouv-prix" id="debut">
  <div class="conteneur ouv-prix-grille">
    <div class="ouv-prix-texte">
      <p class="surtitre ouv-apparait">${T('surtitre')}</p>
      <h1 class="ouv-titre ouv-titre--prix"><span class="ligne-masque ligne-masque--prix"><span class="ouv-ligne prix-geant" data-effet="prix-geant" data-prix>${T('prix')}</span></span>${lignes([c.s('seances.titre1'), c.s('seances.titre2')])}</h1>
      <p class="ouv-intro ouv-apparait masque-ecran-bas">${T('texte')}</p>
      <p class="actions ouv-apparait"><a class="bouton" href="#rendez-vous" data-sans-transition data-action-principale>${T('action')}</a></p>
      <p class="ouv-info ouv-apparait" data-info-cle><strong>${T('info')}</strong></p>
    </div>
    ${c.media({ nom: 'cabinet', alt: c.s('seances.alt'), cadrage: '58% 60%', priorite: true, classe: 'ouv-prix-media hublot-forme', sizes: '(max-width: 760px) 80vw, 38vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

${tarifs(c, { liste: c.donnees.tarifs, surtitre: T('adultesTitre'), titreTexte: c.s('accueil.tarifs.titre'), id: 'tarifs',
  apres: html`<div class="enfants-tarifs" id="enfants">
      <h3 class="mini-titre" data-anime>${T('enfantsTitre')}</h3>
      <ul class="tarifs-lignes" data-anime="cascade">${c.donnees['tarifs-enfants'].map((t) => html`<li><span>${t.nom}</span><span>${t.duree}</span><strong data-prix>${t.prix ? `${t.prix} €` : T('tarifAdulte')}</strong></li>`)}</ul>
      <p class="tarifs-pied" data-anime>${c.t('commun.tva')}</p>
    </div>` })}

<section class="rdv conteneur" id="rendez-vous">
  <div class="rdv-tete section-tete">${titre(c, { surtitre: T('rdvSurtitre'), texte: c.s('seances.rdvTitre') })}<p data-anime>${T('rdvTexte')}</p>
    ${c.media({ nom: 'cabinet-table', alt: c.donnees.images['cabinet-table'].alt, cadrage: '50% 60%', classe: 'rdv-media', sizes: '(max-width: 760px) 60vw, 26vw', attrs: 'data-anime="rideau"' })}
  </div>
  <div class="fpe rdv-form" data-module="formulaire-par-etapes" data-rendez-vous
    data-horaires-rdv="${JSON.stringify(c.donnees.horaires)}" data-textes="${JSON.stringify({ aucun: typo(c.s('rdv.aucun')), jours: typo(c.s('rdv.jours')), heures: typo(c.s('rdv.heures')) })}">
    <div class="fpe__carton">
      <form class="fpe__form" novalidate>
        <fieldset class="fpe__etape" data-etape="${c.s('rdv.etape1')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${R('q1')}</h3></legend>
          <div class="fpe__groupe fpe__cartes" data-libelle="${c.s('rdv.seance')}">
            ${prestations.map((p, i) => html`<label class="fpe__carte"><input type="radio" name="seance" value="${p.nom}" data-formule="${p.id}" data-minutes="${p.minutes}"${i === 0 ? brut(' required') : ''}><span class="fpe__icone" aria-hidden="true">${p.prix.replace(' €', '')}</span><span class="fpe__carte-titre">${p.nom}</span><span class="fpe__carte-texte">${p.duree} · ${p.prix}</span></label>`)}
          </div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('rdv.etape2')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${R('q2')}</h3></legend>
          <div class="fpe__groupe fpe__puces rdv-jours" data-libelle="${c.s('rdv.jour')}" role="group" aria-label="${c.s('rdv.jour')}" data-rdv-jours></div>
          <div class="fpe__groupe fpe__puces rdv-heures" data-libelle="${c.s('rdv.heure')}" role="group" aria-label="${c.s('rdv.heure')}" data-rdv-heures><p class="rdv-aide">${R('aucun')}</p></div>
          <div class="fpe__champ rdv-sansjs"><label for="r-creneau">${R('creneau')}</label><input id="r-creneau" name="creneau_texte"></div>
          <p class="rdv-aide">${R('note')}</p>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('rdv.etape3')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${R('q3')}</h3></legend>
          <div class="fpe__champ"><label for="r-prenom">${R('prenom')}</label><input id="r-prenom" name="prenom" autocomplete="given-name" required></div>
          <div class="fpe__champ"><label for="r-nom">${R('nom')}</label><input id="r-nom" name="nom" autocomplete="family-name" required></div>
          <div class="fpe__champ"><label for="r-tel">${R('tel')}</label><input id="r-tel" name="tel" type="tel" autocomplete="tel" required></div>
          <div class="fpe__champ"><label for="r-email">${R('email')}</label><input id="r-email" name="email" type="email" autocomplete="email" required></div>
          <div class="fpe__champ"><label for="r-message">${R('message')}</label><textarea id="r-message" name="message" rows="3"></textarea></div>
          <label class="fpe__case"><input type="checkbox" name="accord" required data-hors-recap><span>${c.tb('devis.accord')}</span></label>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('rdv.etape4')}" data-recap>
          <legend class="fpe__legende"><h3 class="fpe__titre">${R('q4')}</h3></legend>
          <div class="fpe__recap"></div>
        </fieldset>
        <div class="fpe__nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('devis.retour')}</button><button type="button" class="bouton" data-suivant>${c.t('devis.continuer')}</button><button type="submit" class="bouton">${R('confirmer')}</button></div>
      </form>
      <div class="fpe__fin" hidden><h3>${R('merci')}</h3><p data-resume></p><p>${R('merciTexte')}</p><button type="button" class="bouton bouton--contour" data-recommencer>${R('nouveau')}</button></div>
    </div>
  </div>
</section>

<section class="ccq bande bande--ciel" id="carte-cadeau" data-module="carte-cadeau-qui-se-compose" data-cachet="CZ" aria-labelledby="ccq-titre">
  <div class="ccq__grille conteneur">
    <div class="ccq__tete section-tete">${titre(c, { surtitre: T('cadeauSurtitre'), texte: c.s('seances.cadeauTitre'), id: 'ccq-titre' })}<p data-anime>${T('cadeauTexte')}</p></div>
    <div class="ccq__scene" aria-hidden="true">
      <div class="ccq__plateau"><div class="ccq__paquet"><div class="ccq__carte">
        <svg class="ccq__cadre" viewBox="0 0 160 100" preserveAspectRatio="none"><rect x="3.2" y="3.2" width="153.6" height="93.6" rx="5" ry="5" pathLength="1"/></svg>
        <div class="ccq__carte-haut">
          <span class="ccq__logo"><img src="/assets/images/logo-embleme.png" alt="" width="46" height="40"></span>
          <span class="ccq__noms"><span class="ccq__type">${c.t('cadeau.type')}</span><span class="ccq__maison">Cap ZENergie</span></span>
          <span class="ccq__quantite" data-ccq-quantite hidden>× 1</span>
        </div>
        <div class="ccq__carte-bas">
          <p class="ccq__montant"><span data-ccq-montant>60</span><span class="ccq__devise">€</span></p>
          <div class="ccq__dedicace"><p class="ccq__pour" data-ccq-pour></p><p class="ccq__mot" data-ccq-mot></p><p class="ccq__de" data-ccq-de></p></div>
        </div>
        <span class="ccq__reflet"></span>
      </div></div></div>
      <p class="ccq__ticket" data-ccq-ticket></p>
    </div>
    <form class="ccq__form" action="#ccq-titre" method="get" novalidate>
      <fieldset class="ccq__champ ccq__montants">
        <legend class="ccq__libelle">${c.t('cadeau.seance')}</legend>
        <div class="ccq__puces ccq__puces--seances">
          ${c.donnees.cadeaux.map((k, i) => html`<label class="ccq__puce"><input type="radio" name="montant" value="${k.prix}"${i === 0 ? brut(' checked') : ''}><span><b>${k.nom}</b> ${k.duree} · ${k.prix} €</span></label>`)}
        </div>
        <p class="ccq__erreur" id="ccq-erreur-montant" data-ccq-erreur="montant" aria-live="polite"></p>
      </fieldset>
      <fieldset class="ccq__champ">
        <legend class="ccq__libelle">${c.t('cadeau.format')}</legend>
        <div class="ccq__puces">
          <label class="ccq__puce"><input type="radio" name="support" value="electronique" checked><span>${c.t('cadeau.electronique')}</span></label>
          <label class="ccq__puce"><input type="radio" name="support" value="papier"><span>${c.t('cadeau.papier')}</span></label>
        </div>
      </fieldset>
      <div class="ccq__champ">
        <label class="ccq__libelle" for="ccq-qte">${c.t('cadeau.nombre')}</label>
        <div class="ccq__qte">
          <button type="button" data-ccq-moins aria-label="${c.s('cadeau.moins')}" aria-controls="ccq-qte">−</button>
          <input type="number" id="ccq-qte" name="quantite" value="1" min="1" max="10" step="1" inputmode="numeric">
          <button type="button" data-ccq-plus aria-label="${c.s('cadeau.plus')}" aria-controls="ccq-qte">+</button>
        </div>
      </div>
      <div class="ccq__deux">
        <div class="ccq__champ"><label class="ccq__libelle" for="ccq-pour">${c.t('cadeau.pour')}</label><input type="text" id="ccq-pour" name="pour" maxlength="30" autocomplete="off"></div>
        <div class="ccq__champ"><label class="ccq__libelle" for="ccq-de">${c.t('cadeau.de')}</label><input type="text" id="ccq-de" name="de" maxlength="30" autocomplete="given-name"></div>
      </div>
      <div class="ccq__champ">
        <label class="ccq__libelle" for="ccq-mot">${c.t('cadeau.mot')} <span class="ccq__facultatif">${c.t('cadeau.facultatif')}</span></label>
        <textarea id="ccq-mot" name="mot" rows="2" maxlength="120" aria-describedby="ccq-reste"></textarea>
        <p class="ccq__aide" id="ccq-reste"><span data-ccq-reste>120</span> ${c.t('cadeau.caracteres')}</p>
      </div>
      <p class="ccq__total"><span>${c.t('cadeau.total')}</span><output data-ccq-total for="ccq-qte">60 €</output></p>
      <p class="visuellement-cache" aria-live="polite" data-ccq-annonce></p>
      <div class="ccq__actions">
        <button type="submit" class="bouton ccq__offrir">${c.t('cadeau.offrir')}</button>
        <button type="button" class="bouton bouton--contour" data-ccq-reprendre hidden>${c.t('cadeau.autre')}</button>
      </div>
      <p class="ccq__statut" role="status" data-ccq-statut hidden></p>
      <p class="ccq__note">${T('cadeauNote')} ${c.t('commun.illustratif')}</p>
    </form>
  </div>
</section>

<section class="atelier-page conteneur" id="atelier">
  <div class="atelier-page-grille">
    <div class="atelier-page-texte">
      <p class="surtitre" data-anime>${T('atelierSurtitre')}</p>
      <h2 class="titre" data-anime="lignes">${a.titre}</h2>
      <p class="atelier-sous" data-anime>${a.sousTitre}</p>
      <p class="atelier-date" data-anime><span class="atelier-jour">${a.dateTexte}</span> <span class="atelier-compte" data-compte-a-rebours="${a.date}" data-textes="${JSON.stringify(Object.fromEntries(['dans', 'demain', 'aujourdhui'].map((k) => [k, typo(c.s('accueil.atelier.' + k))])))}"></span></p>
      <ul class="atelier-programme" data-anime="cascade">${a.programme.map((p) => html`<li>${p}</li>`)}</ul>
      <p class="atelier-prix" data-anime><strong data-prix>${a.prix} €</strong> ${c.t('rdv.parPersonne')} · ${c.t('accueil.atelier.horaire')}</p>
      <p class="actions" data-anime>${c.lien('contact', { ancre: 'formulaire', params: 'sujet=atelier', classe: 'bouton', texte: T('atelierAction') })}<a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('rdv.sms')} ${c.site.contact.telephone}</a></p>
    </div>
    <div class="atelier-prevoir">
      ${c.media({ nom: 'grok/atelier', alt: c.s('accueil.atelier.alt'), classe: 'atelier-page-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="zoom"' })}
      <h3 class="mini-titre">${T('atelierPrevoir')}</h3>
      <ul class="liste-simple">${a.prevoir.map((p) => html`<li>${p}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="faq bande bande--ciel" id="questions">
  <div class="conteneur faq-grille">
    <div>
      <div class="section-tete">${titre(c, { texte: c.s('seances.faqTitre') })}</div>
      ${c.media({ nom: 'grok/apres-seance', alt: c.s('seances.apresAlt'), classe: 'faq-media', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div class="faq-liste" data-anime="cascade">
      ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
      <p class="mediation">${T('mediation')}</p>
    </div>
  </div>
</section>

${appelFinal(c, { titreTexte: c.s('seances.finTitre'), texte: c.s('seances.finTexte'), action: c.t('contact.formTitre'), page: 'contact', ancre: 'formulaire' })}
`;
};
