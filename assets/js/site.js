/* Cap ZENergie · effets propres au client (le socle gère l'ouverture, le voile, l'en-tête, les boucles,
   les mesures et la bibliothèque d'effets). Chaque effet propre porte data-effet="nom-du-plan" :
   horizon, hublot, soleil, boussole, pied, cinq-elements, souffle, coucher, eventail, plein-cadre, courbe,
   portrait, citation, prix-geant, cadran. Modules de la bibliothèque : tarifs à rouleaux, horaires,
   formulaire par étapes, carte cadeau. */
import { demarrer, boucle, versObjet, rafraichir, aller } from './socle/index.js?v=2';
import { preparer as preparerHoraires, maintenant, statut, jour, ajouter, heure } from './modules/horaires-ouvert-maintenant/horaires-calcul.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordi = () => matchMedia('(min-width: 761px)').matches;
const json = (el, attr) => { try { return JSON.parse(el.getAttribute(attr)); } catch { return null; } };

/* ---------- Horizon : tracé ondulé (intro agitée, puis respiration lente sur l'accueil) ---------- */
function chemin(A, ph, w, h) {
  let d = `M0 ${h / 2}`;
  for (let x = 0; x <= w; x += w / 80) {
    const env = Math.sin((Math.PI * x) / w);
    const y = h / 2 + A * env * (Math.sin(x * (12 / w) * Math.PI + ph) * 0.7 + Math.sin(x * (4 / w) * Math.PI + ph * 1.7) * 0.3);
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

function horizonPage() {
  const svg = $('.horizon'), path = $('[data-horizon]');
  if (!svg || !path) return;
  boucle(svg, (dt, t) => path.setAttribute('d', chemin(9 + Math.sin(t * 0.5) * 4, t * 0.7, 1600, 120)));
}

/* ---------- Effets liés au défilement (préparés avant l'ouverture) ---------- */
function defilements() {
  if (!gsap || !ST) return;
  /* Hublot : la photo glisse doucement, le soleil monte quand on quitte l'ouverture. */
  const hublot = $('.hublot img');
  if (hublot) gsap.fromTo(hublot, { yPercent: 0 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.ouv-accueil', start: 'top top', end: 'bottom top', scrub: true } });
  const scene = $$('[data-soleil-scene], [data-soleil-halo]');
  if (scene.length) gsap.fromTo(scene, { y: 0 }, { y: -90, ease: 'none', scrollTrigger: { trigger: '.ouv-accueil', start: 'top top', end: 'bottom top', scrub: true } });

  /* Boussole : la rose tourne pour s'aligner à mesure qu'elle arrive. */
  const rose = $('[data-boussole-rose]');
  if (rose) gsap.fromTo(rose, { rotation: -50 }, { rotation: 0, ease: 'none', scrollTrigger: { trigger: '.boussole', start: 'top bottom', end: 'center 55%', scrub: 0.6 } });

  /* Deux savoirs : sur ordinateur, les moitiés s'ouvrent depuis la ligne de partage ; sur téléphone, elles montent. */
  const moities = $$('[data-moitie]');
  if (moities.length) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      moities.forEach((m) => {
        const g = m.dataset.moitie === 'g';
        gsap.fromTo(m, { clipPath: g ? 'inset(0% 0% 0% 30%)' : 'inset(0% 30% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
          scrollTrigger: { trigger: '.savoirs-duo', start: 'top 95%', end: 'top 45%', scrub: true } });
      });
    });
    mm.add('(max-width: 900px)', () => {
      moities.forEach((m) => gsap.fromTo(m, { y: 40 }, { y: 0, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'top 60%', scrub: true } }));
    });
  }

  /* Appel final : le soleil se couche sur l'horizon. */
  $$('.appel').forEach((a) => {
    const s = $('.appel-soleil', a);
    if (s) gsap.fromTo(s, { y: -50, scale: 1.08 }, { y: 12, scale: 0.94, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  });

  /* Accompagnements : les cartes de l'éventail s'écartent en hauteur au défilement. */
  $$('.eventail-carte').forEach((c, i) => gsap.fromTo(c, { yPercent: 0 }, { yPercent: [-6, 4, -4, 6][i % 4], ease: 'none', scrollTrigger: { trigger: '.ouv-eventail', start: 'top top', end: 'bottom top', scrub: true } }));

  /* Entreprises : la photo du bureau glisse derrière le panneau. */
  const plein = $('.ouv-plein-fond img');
  if (plein) gsap.fromTo(plein, { yPercent: 0 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.ouv-plein', start: 'top top', end: 'bottom top', scrub: true } });
  /* Paliers du stress : chaque barre monte l'une après l'autre. */
  const barres = $$('.palier-barre span');
  if (barres.length) gsap.fromTo(barres, { scaleY: 0.08 }, { scaleY: 1, ease: 'none', stagger: 0.25, scrollTrigger: { trigger: '.paliers-liste', start: 'top 90%', end: 'bottom 55%', scrub: true } });

  /* Carole : le portrait glisse dans son cadre, la citation s'allume mot à mot. */
  const portrait = $('.ouv-portrait-media img');
  if (portrait) gsap.fromTo(portrait, { yPercent: 0 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.ouv-portrait', start: 'top top', end: 'bottom top', scrub: true } });
  const citation = $('[data-citation]');
  if (citation) {
    const mots = citation.textContent.trim().split(/(\s+)/);
    citation.innerHTML = mots.map((m) => (/^\s+$/.test(m) ? m : `<span class="mot">${m}</span>`)).join('');
    const spans = $$('.mot', citation);
    ST.create({ trigger: citation, start: 'top 85%', end: 'bottom 45%', scrub: true,
      onUpdate: (st) => { const n = Math.round(st.progress * spans.length); spans.forEach((s, i) => s.classList.toggle('allume', i < n)); } });
  }

  /* Séances : le grand prix se resserre quand on descend. */
  const prix = $('.prix-geant');
  if (prix) gsap.fromTo(prix, { scale: 1 }, { scale: 0.82, transformOrigin: '0% 100%', ease: 'none', scrollTrigger: { trigger: '.ouv-prix', start: 'top top', end: 'bottom top', scrub: true } });

  /* Contact : le cadran tourne légèrement en quittant l'ouverture. */
  const cadran = $('.horaires__cadran');
  if (cadran) gsap.fromTo(cadran, { rotation: 0 }, { rotation: 16, ease: 'none', scrollTrigger: { trigger: '.ouv-contact', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- Boussole des besoins ---------- */
function boussole() {
  const liste = $('.cap-liste');
  if (!liste) return;
  const boutons = $$('[data-besoin]', liste), aiguille = $('[data-aiguille]');
  let angle = 0;
  const choisir = (b, focus = false) => {
    boutons.forEach((x) => { const oui = x === b; x.setAttribute('aria-checked', String(oui)); x.tabIndex = oui ? 0 : -1; });
    $$('.cap-carte').forEach((c) => c.classList.toggle('est-active', c.dataset.carte === b.dataset.besoin));
    $$('.rose-point').forEach((p) => p.classList.toggle('est-actif', p.dataset.point === b.dataset.besoin));
    let cible = +b.dataset.angle;
    while (cible - angle > 180) cible -= 360;
    while (cible - angle < -180) cible += 360;
    angle = cible;
    if (aiguille && gsap) gsap.to(aiguille, { rotation: angle, duration: 1.4, ease: 'elastic.out(1, 0.45)', overwrite: true });
    if (focus) b.focus();
    rafraichir();
  };
  /* L'aiguille se saisit : elle suit le doigt ou la souris, puis se cale sur le besoin le plus proche. */
  const cadre = $('.boussole');
  if (cadre && aiguille && gsap) {
    const angleDe = (e) => { const r = cadre.getBoundingClientRect(); return (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI; };
    const proche = (a) => boutons.reduce((m, b) => { const d = Math.abs((((+b.dataset.angle - a) % 360) + 540) % 360 - 180); return d < m.d ? { b, d } : m; }, { b: boutons[0], d: 999 }).b;
    let tenu = false, bouge = false, depart = null;
    const suivre = (e) => { let a = angleDe(e); while (a - angle > 180) a -= 360; while (a - angle < -180) a += 360; angle = a; gsap.set(aiguille, { rotation: angle }); };
    cadre.addEventListener('pointerdown', (e) => { if (e.button > 0) return; tenu = true; bouge = false; depart = [e.clientX, e.clientY]; cadre.classList.add('est-tenue'); gsap.killTweensOf(aiguille); try { cadre.setPointerCapture(e.pointerId); } catch {} });
    cadre.addEventListener('pointermove', (e) => { if (!tenu) return; if (!bouge && Math.hypot(e.clientX - depart[0], e.clientY - depart[1]) > 5) bouge = true; if (bouge) suivre(e); });
    const lacher = (e) => { if (!tenu) return; tenu = false; cadre.classList.remove('est-tenue'); if (!bouge && e.type === 'pointerup') suivre(e); choisir(proche(angle)); };
    cadre.addEventListener('pointerup', lacher);
    cadre.addEventListener('pointercancel', lacher);
  }
  boutons.forEach((b, i) => {
    b.addEventListener('click', () => choisir(b));
    b.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      choisir(boutons[(i + d + boutons.length) % boutons.length], true);
    });
  });
  $$('.rose-point').forEach((p) => p.classList.toggle('est-actif', p.dataset.point === boutons[0].dataset.besoin));
  /* L'aiguille cherche le nord la première fois que la boussole arrive à l'écran. */
  if (aiguille && gsap && ST) {
    gsap.set(aiguille, { rotation: -140 });
    ST.create({ trigger: '.boussole', start: 'top 70%', once: true, onEnter: () => gsap.to(aiguille, { rotation: angle, duration: 1.8, ease: 'elastic.out(1, 0.4)' }) });
  }
}

/* ---------- Une minute pour respirer (cohérence cardiaque 5 s / 5 s, six fois) ---------- */
function souffle() {
  const el = $('[data-souffle]');
  if (!el || !gsap) return;
  const T = json(el, 'data-textes') || {};
  const soleil = $('[data-souffle-soleil]', el), consigne = $('[data-souffle-consigne]', el), compte = $('[data-souffle-compte]', el);
  const barre = $('[data-souffle-barre]', el), bouton = $('[data-souffle-bouton]', el);
  const ciel = $('.souffle-ciel', el);
  const haut = () => -(ciel ? ciel.clientHeight * 0.6 : 140);
  const n = 6;
  const tl = gsap.timeline({ paused: true, onComplete: () => { consigne.textContent = T.fini; bouton.textContent = T.commencer; repos.play(); } });
  /* Au repos, le soleil respire doucement (seulement à l'écran). */
  const repos = gsap.to(soleil, { scale: 1.08, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });
  if (ST) ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive && !tl.isActive() ? repos.play() : repos.pause()) });
  for (let i = 0; i < n; i++) {
    tl.call(() => { consigne.textContent = T.inspirez; compte.textContent = T.cycle.replace('{n}', i + 1); })
      .to(soleil, { y: haut, duration: 5, ease: 'sine.inOut' })
      .call(() => { consigne.textContent = T.expirez; })
      .to(soleil, { y: 0, duration: 5, ease: 'sine.inOut' });
  }
  tl.fromTo(barre, { scaleX: 0 }, { scaleX: 1, duration: n * 10, ease: 'none' }, 0);
  bouton.addEventListener('click', () => {
    if (tl.isActive()) { tl.pause(); bouton.textContent = T.reprendre; consigne.textContent = T.pret; return; }
    repos.pause(); gsap.set(soleil, { scale: 1 });
    if (tl.progress() === 1 || tl.progress() === 0) tl.restart(); else tl.resume();
    bouton.textContent = T.pause;
  });
  /* Le soleil du premier écran, levé à la main, lance la minute. */
  document.addEventListener('souffle:lancer', () => {
    if (tl.isActive()) return;
    repos.pause(); gsap.set(soleil, { scale: 1 });
    tl.restart(); bouton.textContent = T.pause;
  });
}

/* ---------- Le premier écran : le soleil se lève et se couche derrière les collines au rythme du souffle (5 s / 5 s).
   Tout le ciel se réchauffe quand il monte. Tiré vers le haut (ou touché), il guide six respirations sur place. ---------- */
function soleilAccueil() {
  const btn = $('[data-soleil]'), aube = $('[data-aube]');
  if (!btn || !aube || !gsap) return null;
  const mobile = $('[data-soleil-mobile]'), mot = $('[data-soleil-mot]'), aide = $('[data-aube-aide]'), compte = $('[data-aube-compte]');
  const photo = $('.hublot picture');
  const T = json(btn, 'data-textes') || {};
  const taille = () => btn.getBoundingClientRect().height || 280;
  const bas = () => taille() * 0.2, haut = () => -taille() * 0.78;
  const dire = (t) => { if (!t || mot.textContent === t) return; mot.textContent = t; gsap.fromTo(mot, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.8, overwrite: true }); };
  let exercice = 0, pret = false, visible = true;
  const finCycle = () => {
    if (!exercice) return;
    if (exercice >= 6) { exercice = 0; compte.textContent = T.fini || ''; btn.setAttribute('aria-pressed', 'false'); setTimeout(() => { if (!exercice) { compte.textContent = ''; aide.hidden = false; } }, 5000); return; }
    exercice += 1; compte.textContent = (T.cycle || '').replace('{n}', exercice);
  };
  /* Le cycle commence soleil levé (l'intro le dépose là), puis « Expirez » : il se couche ; « Inspirez » : il remonte. */
  const souffle = gsap.timeline({ repeat: -1, paused: true });
  souffle.call(() => dire(T.expirez), null, 0)
    .to(btn, { y: bas, duration: 5, ease: 'sine.inOut' }, 0)
    .to(aube, { '--chaud': 0, duration: 5, ease: 'sine.inOut' }, 0)
    .to(photo, { scale: 1, duration: 5, ease: 'sine.inOut' }, 0)
    .call(() => dire(T.inspirez), null, 5)
    .to(btn, { y: haut, duration: 5, ease: 'sine.inOut' }, 5)
    .to(aube, { '--chaud': 1, duration: 5, ease: 'sine.inOut' }, 5)
    .to(photo, { scale: 1.1, duration: 5, ease: 'sine.inOut' }, 5)
    .call(finCycle, null, 10);
  gsap.set(btn, { y: haut() }); gsap.set(aube, { '--chaud': 1 }); gsap.set(photo, { scale: 1.1 });
  const maj = () => (pret && visible ? souffle.play() : souffle.pause());
  if (ST) ST.create({ trigger: aube, start: 'top bottom', end: 'bottom top', onToggle: (st) => { visible = st.isActive; maj(); } });
  const lancer = () => {
    if (exercice) { exercice = 0; compte.textContent = ''; aide.hidden = false; btn.setAttribute('aria-pressed', 'false'); return; }
    exercice = 1; aide.hidden = true; compte.textContent = (T.cycle || '').replace('{n}', 1); btn.setAttribute('aria-pressed', 'true');
    /* La première respiration commence à l'expiration, soleil levé. */
    gsap.to(btn, { y: haut(), duration: 0.6, ease: 'power2.out', onComplete: () => { souffle.restart(); maj(); } });
  };
  /* Tirer : le soleil suit la main vers le haut ; au-delà du seuil, les six respirations commencent. */
  let depart = null, bouge = false, retour = null;
  btn.addEventListener('pointerdown', (e) => { if (e.button > 0) return; depart = [e.clientX, e.clientY]; bouge = false; retour?.kill(); try { btn.setPointerCapture(e.pointerId); } catch {} });
  btn.addEventListener('pointermove', (e) => {
    if (!depart) return;
    const dx = e.clientX - depart[0], dy = e.clientY - depart[1];
    if (!bouge && Math.hypot(dx, dy) > 6) bouge = true;
    if (bouge) gsap.set(mobile, { x: Math.max(-40, Math.min(40, dx * 0.3)), y: Math.max(-innerHeight * 0.35, Math.min(30, dy)) });
  });
  const lacher = () => {
    if (!depart) return;
    depart = null;
    if (!bouge) return;
    const leve = gsap.getProperty(mobile, 'y') < -Math.max(50, taille() * 0.25);
    retour = gsap.to(mobile, { x: 0, y: 0, duration: leve ? 0.9 : 1.2, ease: leve ? 'power3.out' : 'elastic.out(1, 0.42)' });
    if (leve && !exercice) lancer();
  };
  btn.addEventListener('pointerup', lacher);
  btn.addEventListener('pointercancel', lacher);
  btn.addEventListener('click', (e) => { if (bouge) { bouge = false; e.preventDefault(); return; } lancer(); });
  return { demarrer() { if (pret) return; pret = true; maj(); } };
}

/* ---------- Le pied : sur la photo de Carole, la zone la plus proche du doigt ou de la souris s'allume ;
   tant qu'on n'y touche pas, les zones s'allument l'une après l'autre. Flèches du clavier sur la photo. ---------- */
function piedReflexe() {
  const el = $('[data-zones]');
  if (!el) return;
  const zones = json(el, 'data-zones') || [];
  const nom = $('[data-pied-nom]'), texte = $('[data-pied-texte]'), lumieres = $$('[data-zone]', el);
  let i = Math.max(0, zones.findIndex((z) => z.id === 'plexus')), pause = 0, visible = false;
  const montrer = (id, humain) => {
    const z = zones.find((x) => x.id === id);
    if (!z) return;
    lumieres.forEach((p) => p.classList.toggle('est-actif', p.dataset.zone === id));
    if (nom.textContent !== z.nom) {
      nom.textContent = z.nom; texte.textContent = z.texte;
      if (gsap) gsap.fromTo([nom, texte], { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, overwrite: true });
    }
    i = zones.indexOf(z);
    if (humain) pause = performance.now() + 9000;
  };
  const proche = (e) => {
    let m = null, dm = Infinity;
    lumieres.forEach((p) => { const r = p.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); if (d < dm) { dm = d; m = p; } });
    return m;
  };
  el.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) { const p = proche(e); if (p) montrer(p.dataset.zone, true); } });
  el.addEventListener('pointerdown', (e) => { const p = proche(e); if (p) montrer(p.dataset.zone, true); });
  el.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault(); montrer(zones[(i + d + zones.length) % zones.length].id, true);
  });
  montrer(zones[i].id, false);
  if (ST) ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => { visible = st.isActive; } });
  setInterval(() => { if (visible && performance.now() > pause) montrer(zones[(i + 1) % zones.length].id, false); }, 2000);
}

/* ---------- La roue des cinq éléments : elle tourne d'elle-même, se saisit avec de l'élan, et s'arrête sur un élément ---------- */
function roueElements() {
  const el = $('[data-elements]');
  if (!el || !gsap) return;
  const elements = json(el, 'data-elements') || [];
  const tour = $('[data-roue-tour]', el), noeuds = $$('.roue-noeud', el), textes = $$('.roue-noeud text', el);
  const nom = $('[data-roue-nom]'), saison = $('[data-roue-saison]'), emotion = $('[data-roue-emotion]'), qualite = $('[data-roue-qualite]');
  const C = '210 210';
  let rot = 0, k = 0, pause = 0, visible = false;
  const poser = (r, duree, ease = 'power3.inOut') => {
    const v = { duration: duree, ease, overwrite: true };
    if (duree) { gsap.to(tour, { rotation: r, svgOrigin: C, ...v }); textes.forEach((t) => gsap.to(t, { rotation: -r, svgOrigin: `${t.dataset.cx} ${t.dataset.cy}`, ...v })); }
    else { gsap.set(tour, { rotation: r, svgOrigin: C }); textes.forEach((t) => gsap.set(t, { rotation: -r, svgOrigin: `${t.dataset.cx} ${t.dataset.cy}` })); }
  };
  const montrer = (n, humain, duree = 1.3, ease) => {
    k = ((n % 5) + 5) % 5;
    const e = elements[k];
    let cible = -k * 72;
    while (cible - rot > 180) cible -= 360;
    while (cible - rot < -180) cible += 360;
    rot = cible; poser(rot, duree, ease);
    noeuds.forEach((g, j) => g.classList.toggle('est-actif', j === k));
    if (nom.textContent !== e.nom) {
      nom.textContent = e.nom; saison.textContent = e.saison; emotion.textContent = e.emotion; qualite.textContent = e.qualite;
      gsap.fromTo([nom, qualite], { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, overwrite: true });
    }
    if (humain) pause = performance.now() + 10000;
  };
  poser(0, 0);
  el.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); montrer(k + d, true); });
  /* Saisir la roue : elle suit la main, garde son élan au lâcher, puis se cale sur l'élément le plus proche du repère. */
  const angleDe = (e) => { const r = el.getBoundingClientRect(); return (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI; };
  let tenu = false, bouge = false, a0 = 0, r0 = 0, depart = null, vitesse = 0, dernier = null;
  el.addEventListener('pointerdown', (e) => { if (e.button > 0) return; tenu = true; bouge = false; depart = [e.clientX, e.clientY]; a0 = angleDe(e); r0 = rot; vitesse = 0; dernier = [performance.now(), rot]; el.classList.add('est-tenue'); try { el.setPointerCapture(e.pointerId); } catch {} });
  el.addEventListener('pointermove', (e) => {
    if (!tenu) return;
    if (!bouge && Math.hypot(e.clientX - depart[0], e.clientY - depart[1]) > 5) bouge = true;
    if (!bouge) return;
    let d = angleDe(e) - a0; while (d > 180) d -= 360; while (d < -180) d += 360;
    rot = r0 + d; poser(rot, 0);
    const t = performance.now(); if (t - dernier[0] > 16) { vitesse = (rot - dernier[1]) / (t - dernier[0]); dernier = [t, rot]; }
  });
  const lacher = (e) => {
    if (!tenu) return;
    tenu = false; el.classList.remove('est-tenue');
    if (!bouge) { const g = e.type === 'pointerup' && document.elementFromPoint(e.clientX, e.clientY)?.closest('.roue-noeud'); if (g) montrer(+g.dataset.k, true); return; }
    const elan = Math.max(-300, Math.min(300, vitesse * 350));
    montrer(Math.round(-(rot + elan) / 72), true, 0.9 + Math.abs(elan) / 300, 'power2.out');
  };
  el.addEventListener('pointerup', lacher);
  el.addEventListener('pointercancel', lacher);
  if (ST) ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => { visible = st.isActive; } });
  if (ST) ST.create({ trigger: el, start: 'top 75%', once: true, onEnter: () => setTimeout(() => { if (performance.now() > pause) montrer(1, false, 1.6); }, 400) });
  setInterval(() => { if (visible && !tenu && performance.now() > pause) montrer(k + 1, false); }, 3600);
}

/* ---------- Curseur d'âge des enfants : durée et prix suivent l'âge ---------- */
function curseursAge() {
  $$('[data-age]').forEach((el) => {
    const tranches = json(el, 'data-tranches') || [], curseur = $('[data-age-curseur]', el);
    const valeur = $('[data-age-valeur]', el), duree = $('[data-age-duree]', el), prix = $('[data-age-prix]', el);
    const maj = () => {
      const a = +curseur.value, t = tranches.find((x) => a >= x.de && a <= x.a) || tranches[0];
      valeur.textContent = a < 1 ? 'moins d\u2019un an' : `${a} an${a > 1 ? 's' : ''}`;
      duree.textContent = t.duree; prix.textContent = t.prix;
      $$('[data-tranche]', el).forEach((li) => li.classList.toggle('est-choisi', li.dataset.tranche === t.id));
    };
    curseur.addEventListener('input', maj);
    maj();
    /* Le curseur glisse une fois de lui-même quand il arrive à l'écran, pour montrer qu'il se manipule. */
    if (gsap && ST) {
      const o = { v: 2 };
      ST.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => gsap.to(o, { v: 7, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { curseur.value = Math.round(o.v); maj(); } }) });
    }
  });
}

/* ---------- Volet stress : le point suit la courbe du souffle, 5 s à la montée, 5 s à la descente ---------- */
function courbeSouffle() {
  const el = $('[data-courbe-souffle]');
  if (!el || !gsap) return;
  const ligne = $('.cs-ligne', el), point = $('.cs-point', el), mot = $('[data-cs-mot]', el);
  const L = ligne.getTotalLength(), mots = [mot.textContent, mot.dataset.expirez || 'Expirez'];
  const o = { p: 0 };
  const tw = gsap.to(o, { p: 1, duration: 40, ease: 'none', repeat: -1, paused: true, onUpdate: () => {
    const q = ligne.getPointAtLength(o.p * L); point.setAttribute('cx', q.x.toFixed(1)); point.setAttribute('cy', q.y.toFixed(1));
    const m = mots[Math.floor(o.p * 8) % 2]; if (mot.textContent !== m) mot.textContent = m;
  } });
  if (ST) ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? tw.play() : tw.pause()) });
}

/* ---------- Volet douleurs : la silhouette s'éclaire avec la situation choisie ---------- */
function corpsTensions() {
  const el = $('[data-corps]');
  if (!el) return;
  const zones = $$('[data-corps-zone]', el), boutons = $$('[data-corps-bouton]', el), texte = $('[data-corps-texte]', el);
  const textes = Object.fromEntries(boutons.map((b, i) => [b.dataset.corpsBouton, i]));
  let i = 0, pause = 0, visible = false;
  const montrer = (id, humain) => {
    zones.forEach((z) => z.classList.toggle('est-actif', z.dataset.corpsZone === id));
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.corpsBouton === id)));
    const b = boutons.find((x) => x.dataset.corpsBouton === id);
    if (b && texte.textContent !== b.dataset.texte) { texte.textContent = b.dataset.texte; if (gsap) gsap.fromTo(texte, { opacity: 0 }, { opacity: 1, duration: 0.4 }); }
    i = textes[id] ?? 0;
    if (humain) pause = performance.now() + 9000;
  };
  boutons.forEach((b) => b.addEventListener('click', () => montrer(b.dataset.corpsBouton, true)));
  zones.forEach((z) => z.addEventListener('click', () => montrer(z.dataset.corpsZone, true)));
  montrer(boutons[0].dataset.corpsBouton, false);
  if (ST) ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => { visible = st.isActive; } });
  setInterval(() => { if (visible && performance.now() > pause) montrer(boutons[(i + 1) % boutons.length].dataset.corpsBouton, false); }, 2600);
}

/* ---------- Entreprises : la courbe se trace au défilement, le baromètre oriente le devis ---------- */
function courbeStress() {
  const ligne = $('[data-courbe-ligne]');
  if (!ligne || !gsap || !ST) return;
  const L = ligne.getTotalLength();
  gsap.set(ligne, { strokeDasharray: L, strokeDashoffset: L });
  const points = $$('[data-courbe-point]');
  gsap.set(points, { scale: 0, opacity: 0 });
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.courbe', start: 'top 85%', end: 'bottom 45%', scrub: 0.5 } });
  tl.to(ligne, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
  points.forEach((p, k) => tl.to(p, { scale: 1, opacity: 1, duration: 0.12, ease: 'back.out(2)' }, 0.12 + k * 0.24));
}

function barometre() {
  const form = $('[data-barometre]');
  if (!form) return;
  const aiguille = $('[data-baro-aiguille]'), secteurs = $$('.baro-secteur'), format = $('[data-baro-format]'), moment = $('[data-baro-moment]');
  const formats = $$('.devis [name="format"]').map((r) => r.value), moments = $$('.devis [name="moment"]').map((r) => r.value);
  const choix = () => ({ o: +(form.querySelector('[name="b-objectif"]:checked')?.value || 1), m: +(form.querySelector('[name="b-moment"]:checked')?.value || 1), e: form.querySelector('[name="b-effectif"]:checked')?.value || '' });
  const secteurDe = (o) => (o === 1 ? 0 : o === 2 ? 2 : 1);
  const formatDe = (o) => (o === 1 ? 0 : o === 2 ? 1 : 2);
  const maj = (anim = true) => {
    const c = choix(), s = secteurDe(c.o);
    secteurs.forEach((x) => x.classList.toggle('est-actif', +x.dataset.secteur === s));
    if (formats[formatDe(c.o)]) format.textContent = formats[formatDe(c.o)];
    if (moments[c.m - 1]) moment.textContent = moments[c.m - 1];
    if (aiguille && gsap) gsap.to(aiguille, { rotation: (s - 1) * 60, svgOrigin: '160 160', duration: anim ? 1.3 : 0, ease: 'elastic.out(1, 0.45)', overwrite: true });
  };
  form.addEventListener('change', () => maj());
  if (aiguille && gsap) gsap.set(aiguille, { rotation: -80, svgOrigin: '160 160' });
  if (ST && gsap) ST.create({ trigger: form, start: 'top 75%', once: true, onEnter: () => maj() }); else maj(false);
  $('[data-baro-aller]')?.addEventListener('click', () => {
    const c = choix();
    const f = $$('.devis [name="format"]')[formatDe(c.o)], m = $$('.devis [name="moment"]')[c.m - 1], e = $('.devis [name="effectif"]');
    if (f) f.checked = true; if (m) m.checked = true; if (e && !e.value) e.value = c.e === '50' ? '30 et plus' : c.e === '30' ? '10 à 30' : 'Moins de 10';
    [f, m].forEach((x) => x?.dispatchEvent(new Event('change', { bubbles: true })));
  });
}

/* ---------- Bande saisonnière (offrir une séance) : visible entre deux dates, heure de Paris ---------- */
function bandeSaison() {
  $$('[data-saison]').forEach((b) => {
    const [d, f] = (b.dataset.saison || '').split(':');
    if (!d || !f) return;
    const jourMois = maintenant('Europe/Paris').iso.slice(5, 10);
    if (jourMois >= d && jourMois <= f) b.hidden = false;
  });
}

/* ---------- Compte à rebours de l'atelier (date du lieu) ---------- */
function compteARebours() {
  $$('[data-compte-a-rebours]').forEach((el) => {
    const T = json(el, 'data-textes') || {};
    const auj = maintenant('Europe/Paris').iso;
    const [a, m, j] = auj.split('-').map(Number), [b, n, k] = el.dataset.compteARebours.split('-').map(Number);
    const jours = Math.round((Date.UTC(b, n - 1, k) - Date.UTC(a, m - 1, j)) / 86400000);
    el.textContent = jours > 1 ? T.dans.replace('{n}', jours) : jours === 1 ? T.demain : jours === 0 ? T.aujourdhui : '';
  });
}

/* ---------- Statut du jour (appel final) : formulé en positif ---------- */
function statutJour() {
  $$('[data-statut-jour]').forEach((el) => {
    const d = json(el, 'data-h'); if (!d) return;
    const h = preparerHoraires(d), a = h.adresses[0], n = maintenant(a.fuseau), s = statut(a, n, h.seuil);
    if (s.etat !== 'ferme') { el.textContent = `Le cabinet reçoit aujourd'hui jusqu'à ${heure(s.fin)}`; return; }
    if (!s.prochaine) return;
    const k = Math.round((Date.parse(s.prochaine.iso) - Date.parse(n.iso)) / 86400000);
    const nom = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', timeZone: 'UTC' }).format(new Date(s.prochaine.iso + 'T12:00:00Z'));
    el.textContent = k === 0 ? `Le cabinet reçoit dès ${heure(s.prochaine.min)} aujourd'hui` : k === 1 ? `Prochaine journée au cabinet\u00a0: demain dès ${heure(s.prochaine.min)}` : `Prochaine journée au cabinet\u00a0: ${nom} dès ${heure(s.prochaine.min)}`;
  });
}

/* ---------- Avant ou après l'effort (onglets) ---------- */
function avantApres() {
  $$('[data-avant-apres]').forEach((bloc) => {
    const tabs = $$('[role="tab"]', bloc), panneaux = $$('[role="tabpanel"]', bloc);
    const voir = (t) => { tabs.forEach((x) => { const oui = x === t; x.setAttribute('aria-selected', String(oui)); x.tabIndex = oui ? 0 : -1; });
      panneaux.forEach((p) => { p.hidden = p.id !== t.getAttribute('aria-controls'); }); rafraichir(); };
    tabs.forEach((t, i) => { t.addEventListener('click', () => voir(t));
      t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const u = tabs[(i + d + tabs.length) % tabs.length]; voir(u); u.focus(); }); });
    voir(tabs[0]);
  });
}

/* ---------- Sous-navigation des accompagnements : section en cours d'après les positions gardées ---------- */
function sousNav() {
  const nav = $('[data-sous-nav]');
  if (!nav || !ST) return;
  const liens = $$('a', nav), volets = $$('[data-volet]');
  let starts = [];
  const mesurer = () => { starts = volets.map((v) => v.getBoundingClientRect().top + scrollY); };
  const maj = () => {
    const y = scrollY + innerHeight * 0.35;
    let i = -1; starts.forEach((s, k) => { if (y >= s) i = k; });
    liens.forEach((l, k) => (k === i ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
  };
  ST.create({ trigger: document.body, start: 0, end: 'max', onUpdate: maj, onRefresh: () => { mesurer(); maj(); } });
  mesurer(); maj();
}

/* ---------- Prise de rendez-vous : jours d'ouverture et heures de début, depuis les horaires du cabinet ---------- */
function rendezVous() {
  const root = $('[data-rendez-vous]');
  if (!root) return;
  const d = json(root, 'data-horaires-rdv'), T = json(root, 'data-textes') || {};
  if (!d) return;
  const h = preparerHoraires(d), a = h.adresses[0], n = maintenant(a.fuseau);
  const jours = $('[data-rdv-jours]', root), heures = $('[data-rdv-heures]', root);
  const fmtJ = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', timeZone: 'UTC' }), fmtD = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const liste = [];
  for (let k = 0; k < 40 && liste.length < 10; k++) {
    const iso = ajouter(n.iso, k), cr = jour(a, iso).creneaux;
    if (!cr.length) continue;
    if (k === 0 && cr.every((c) => c[1] - 120 < n.min)) continue;
    liste.push({ iso, cr, k });
  }
  jours.innerHTML = `<p class="rdv-aide">${T.jours || ''}</p>` + liste.map((j, i) => {
    const dt = new Date(j.iso + 'T12:00:00Z');
    return `<label class="fpe__puce"><input type="radio" name="jour" value="${fmtJ.format(dt)} ${fmtD.format(dt)}" data-iso="${j.iso}"${i === 0 ? ' required' : ''}><span>${fmtJ.format(dt)}<small>${fmtD.format(dt)}</small></span></label>`;
  }).join('');
  const minutes = () => +(root.querySelector('[name="seance"]:checked')?.dataset.minutes || 75);
  const remplirHeures = () => {
    const j = liste.find((x) => x.iso === root.querySelector('[name="jour"]:checked')?.dataset.iso);
    if (!j) { heures.innerHTML = `<p class="rdv-aide">${T.aucun || ''}</p>`; return; }
    const duree = minutes(), debuts = [];
    j.cr.forEach(([o, f]) => { for (let m = o; m + duree <= f; m += 30) if (j.k > 0 || m > n.min + 120) debuts.push(m); });
    heures.innerHTML = `<p class="rdv-aide">${T.heures || ''}</p>` + debuts.map((m, i) => `<label class="fpe__puce"><input type="radio" name="heure" value="${heure(m)}"${i === 0 ? ' required' : ''}><span>${heure(m)}</span></label>`).join('');
    rafraichir();
  };
  root.addEventListener('change', (e) => { if (e.target.name === 'jour' || e.target.name === 'seance') remplirHeures(); });
  /* Le premier jour d'ouverture est proposé d'emblée, avec ses heures. */
  const premierJour = jours.querySelector('[name="jour"]');
  if (premierJour) { premierJour.checked = true; remplirHeures(); }
  /* Séance choisie depuis un autre bouton (?formule=…) : on arrive directement sur le choix du créneau. */
  const voulue = new URLSearchParams(location.search).get('formule');
  const r = voulue && root.querySelector(`[name="seance"][data-formule="${CSS.escape(voulue)}"]`);
  if (r) { r.checked = true; remplirHeures(); }
  return import('./modules/formulaire-par-etapes/module.js?v=2').then(({ init }) => init(root)).then((api) => { if (r && api) api.aller(1); });
}

/* ---------- Modules de la bibliothèque ---------- */
function modules() {
  const charge = [];
  if ($('[data-module="tarifs-a-rouleaux"]')) charge.push(import('./modules/tarifs-a-rouleaux/module.js?v=2').then(({ init }) => $$('[data-module="tarifs-a-rouleaux"]').forEach((el) => init(el, { conseillee: 'Pour commencer', choisie: 'Choisie' }))));
  if ($('[data-module="horaires-ouvert-maintenant"]')) charge.push(import('./modules/horaires-ouvert-maintenant/module.js?v=2').then(({ init }) => $$('[data-module="horaires-ouvert-maintenant"]').forEach((el) => init(el))));
  const devis = $('[data-module="formulaire-par-etapes"]:not([data-rendez-vous])');
  if (devis) charge.push(import('./modules/formulaire-par-etapes/module.js?v=2').then(({ init }) => init(devis)));
  const rdv = rendezVous(); if (rdv) charge.push(rdv);
  if ($('[data-module="carte-cadeau-qui-se-compose"]')) charge.push(import('./modules/carte-cadeau-qui-se-compose/module.js?v=2').then(({ init }) => init($('[data-module="carte-cadeau-qui-se-compose"]'), { cachet: 'CZ' })));
  document.addEventListener('formulaire:envoye', (e) => { const fin = e.target.querySelector('.fpe__fin'); if (fin) setTimeout(() => fin.scrollIntoView({ block: 'center', behavior: 'smooth' }), 120); });
  /* Tampon « Choisie » des tarifs : décor voulu par-dessus la carte. */
  Promise.allSettled(charge).then(() => {
    $$('.trf__tampon').forEach((t) => t.setAttribute('data-superpose', ''));
    rafraichir();
    /* Les modules changent la hauteur de la page : un lien vers une section y arrive après eux. */
    if (location.hash && charge.length) {
      let cible = null; try { cible = document.querySelector(decodeURIComponent(location.hash)); } catch {}
      if (cible) setTimeout(() => { rafraichir(); requestAnimationFrame(() => aller(cible, { instant: true })); }, 120);
    }
  });
  $$('details').forEach((d) => d.addEventListener('toggle', () => rafraichir()));
}

/* ---------- Ouverture : l'intro (horizon agité qui se calme, soleil qui se lève) et l'arrivée de chaque page ---------- */
function arriveePage(tl, t0) {
  const ajouter = (cible, de, vers, t) => { if ($(cible)) tl.fromTo(cible, de, vers, t); };
  ajouter('.ouv-ligne', { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: 0.95, stagger: 0.1, ease: 'power3.out' }, t0);
  ajouter('.ouv-apparait', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' }, t0 + 0.15);
  ajouter('.hublot img, .ouv-portrait-media img, .ouv-plein-fond img', { scale: 1.14 }, { scale: 1, duration: 1.3, ease: 'power3.out' }, t0 - 0.3);
  ajouter('.eventail-carte', { opacity: 0, y: 60, x: (i) => (1.5 - i) * 80, rotation: (i) => (i - 1.5) * 7 }, { opacity: 1, y: 0, x: 0, rotation: 0, duration: 1.1, stagger: 0.07, ease: 'power3.out' }, t0 + 0.05);
}

let soleilHero = null;

demarrer({
  preparer() {
    bandeSaison();
    horizonPage();
    defilements();
    soleilHero = soleilAccueil();
    boussole();
    piedReflexe();
    roueElements();
    souffle();
    curseursAge();
    courbeSouffle();
    corpsTensions();
    courbeStress();
    barometre();
    avantApres();
    sousNav();
    compteARebours();
    statutJour();
    modules();
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    /* L'objet de l'intro (le soleil) glisse jusqu'au soleil de la page, puis le panneau s'ouvre en cercle. Mesuré d'abord. */
    versObjet(tl, { a: 1.0, duree: 0.5, ouverture: 0.8 });
    const path = $('.ouverture-horizon path'), soleil = $('.ouverture-soleil');
    if (path) {
      const p = { A: 54, ph: 0 };
      path.setAttribute('d', chemin(p.A, p.ph, 1200, 200));
      tl.to(p, { A: 0, ph: 7, duration: 1.0, ease: 'power2.out', onUpdate: () => path.setAttribute('d', chemin(p.A, p.ph, 1200, 200)) }, 0);
    }
    if (soleil) tl.fromTo(soleil, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, immediateRender: true }, 0.1);
    tl.to('.ouverture-nom, .ouverture-ligne, .ouverture-horizon', { opacity: 0, duration: 0.3 }, 0.95);
    arriveePage(tl, 1.5);
    tl.call(() => soleilHero?.demarrer(), null, 2.1);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-ligne', { yPercent: 0, y: 0 });
    gsap.set('.ouv-apparait', { opacity: 1, y: 0 });
    gsap.set('.hublot img, .ouv-portrait-media img, .ouv-plein-fond img', { scale: 1 });
    gsap.set('.eventail-carte', { opacity: 1, y: 0, x: 0, rotation: 0 });
    soleilHero?.demarrer();
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ delay: 0.15 });
    arriveePage(tl, 0.3);
    tl.call(() => soleilHero?.demarrer(), null, 0.9);
  },
});
