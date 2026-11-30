/* Pont entre les modules de la bibliothèque (qui attendent pret() de leur socle) et le socle de la maquette :
   GSAP et ScrollTrigger sont déjà chargés par la page, le rafraîchissement regroupé est celui du socle. */
import { rafraichir, boucle } from '../socle/index.js?v=1';

const s = {
  get gsap() { return window.gsap || null; },
  get ScrollTrigger() { return window.ScrollTrigger || null; },
  get SplitText() { return window.SplitText || null; },
  Flip: null, OGL: null, lenis: null,
  get calme() { return false; },
  get souris() { return matchMedia('(hover: hover) and (pointer: fine)').matches; },
  get telephone() { return innerWidth < 700; },
  webgl() { return false; },
  rafraichir() { try { rafraichir(); } catch {} },
  boucle(el, fn) { const b = boucle(el, (dt, t) => fn(t * 1000, dt * 1000)); return { arreter() { b && b.arreter && b.arreter(); } }; },
  mesurer() {},
};

export async function pret() { return s; }
