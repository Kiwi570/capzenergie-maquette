/* Contact (courte) : ouverture « outil d'abord » avec le cadran des horaires (module de la bibliothèque),
   plan d'accès dessiné, accès détaillé, salle d'attente, formulaire simulé prérempli par l'adresse (?sujet=). */
import { html } from '../../outils/gabarit.mjs';
import { titre, horaires } from '../gabarits/blocs.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'salle-attente-960.webp', styles: ['js/modules/horaires-ouvert-maintenant/module.css'] };

export default (c) => {
  const T = (k) => c.t(`contact.${k}`);
  const ct = c.site.contact;
  return html`
<section class="ouv-contact" id="debut">
  <div class="conteneur ouv-contact-grille">
    <div class="ouv-contact-texte">
      <p class="surtitre ouv-apparait">${T('surtitre')}</p>
      <h1 class="ouv-titre ouv-titre--moyen"><span class="ligne-masque"><span class="ouv-ligne">${T('titre')}</span></span></h1>
      <p class="ouv-intro ouv-apparait">${T('texte')}</p>
      <p class="actions ouv-apparait"><a class="bouton" href="tel:${ct.telephoneLien}" data-action-principale>${T('action')} · ${ct.telephone}</a></p>
      <p class="ouv-info ouv-apparait" data-info-cle><strong>${T('info')}</strong></p>
      <p class="ouv-apparait contact-email"><span class="mini-titre">${c.t('commun.emailLibelle')}</span> <span class="email">${ct.email}</span></p>
    </div>
    ${horaires(c, { titreTexte: c.s('contact.horairesTitre'), note: c.s('contact.horairesNote'), classe: 'ouv-contact-horaires ouv-apparait', iris: true })}
  </div>
</section>

<section class="acces bande bande--ciel" id="acces">
  <div class="conteneur acces-grille">
    <div class="acces-plan">
      <svg viewBox="0 0 520 420" role="img" aria-labelledby="plan-titre" data-fx="trace" data-visuel>
        <title id="plan-titre">${T('plan')}</title>
        <path class="plan-route" d="M0 300 C 140 290, 300 300, 520 280" data-fx-trait/>
        <path class="plan-tram" d="M60 0 C 90 140, 120 260, 150 420" data-fx-trait/>
        <path class="plan-chemin" d="M150 236 C 210 226, 250 214, 300 196" data-fx-trait/>
        <rect class="plan-batiment" x="300" y="120" width="120" height="90" rx="10"/>
        <rect class="plan-batiment plan-batiment--cabinet" x="300" y="160" width="62" height="50" rx="8"/>
        <rect class="plan-batiment" x="380" y="40" width="110" height="60" rx="10"/>
        <rect class="plan-parking" x="190" y="320" width="120" height="70" rx="10"/>
        <circle class="plan-station" cx="132" cy="236" r="12"/>
        <circle class="plan-repere" cx="331" cy="185" r="16" data-repere/>
        <text x="300" y="112" data-repere>${T('planOnde')}</text>
        <text x="380" y="32" data-repere>${T('planPiscine')}</text>
        <text x="306" y="236" class="plan-cabinet" data-repere>${T('planCabinet')}</text>
        <text x="200" y="410" data-repere>${T('planParking')}</text>
        <text x="100" y="268" data-repere>${T('planTram')}</text>
        <text x="380" y="276" data-repere>${T('planAvenue')}</text>
      </svg>
    </div>
    <div class="acces-texte">
      <div class="section-tete">${titre(c, { texte: c.s('contact.accesTitre') })}</div>
      <ul class="acces-liste" data-anime="cascade">
        ${['tram', 'bus', 'voiture', 'parking', 'pied'].map((k) => html`<li><span class="acces-pastille" aria-hidden="true">${{ tram: 'T6', bus: 'Bus', voiture: 'Auto', parking: 'P', pied: '→' }[k]}</span><span>${T(k)}</span></li>`)}
      </ul>
      <p class="acces-itineraire" data-anime><a class="bouton bouton--contour" href="https://www.google.com/maps/dir/?api=1&amp;destination=10+avenue+Louis+Breguet+78140+V%C3%A9lizy-Villacoublay" target="_blank" rel="noopener">${T('itineraire')}<span class="visuellement-cache"> (${c.s('commun.nouvelOnglet')})</span></a></p>
      ${c.media({ nom: 'salle-attente', alt: c.s('contact.attenteAlt'), cadrage: '50% 55%', classe: 'acces-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
    </div>
  </div>
</section>

<section class="formulaire-bloc conteneur" id="formulaire">
  <div class="section-tete">${titre(c, { texte: c.s('contact.formTitre') })}<p data-anime>${T('formTexte')}</p><p data-anime>${T('zone')}</p></div>
  <p class="raccourci-rdv" data-anime><span>${T('raccourci')}</span> ${c.lien('seances-et-tarifs', { ancre: 'rendez-vous', classe: 'lien-fleche', texte: html`${T('raccourciLien')} <span aria-hidden="true">→</span>` })}</p>
  <form data-formulaire class="formulaire" action="#" novalidate data-anime>
    <div class="formulaire-deux">
      <div class="champ"><label for="f-prenom">${T('prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
      <div class="champ"><label for="f-nom">${T('nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
    </div>
    <div class="formulaire-deux">
      <div class="champ"><label for="f-tel">${T('tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" required></div>
      <div class="champ"><label for="f-email">${T('email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
    </div>
    <div class="formulaire-deux">
      <div class="champ"><label for="f-sujet">${T('sujet')}</label>
        <select id="f-sujet" name="sujet">
          <option value="info" selected>${T('sujetInfo')}</option>
          <option value="cadeau">${T('sujetCadeau')}</option>
          <option value="entreprise">${T('sujetEntreprise')}</option>
          <option value="atelier">${T('sujetAtelier')}</option>
        </select></div>
      <div class="champ"><label for="f-entreprise">${T('entreprise')}</label><input id="f-entreprise" name="entreprise" autocomplete="organization"></div>
    </div>
    <div class="champ"><label for="f-message">${T('message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
    <p class="mention-donnees">${c.tb('contact.donnees')}</p>
    <button type="submit" class="bouton">${T('envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>
`;
};
