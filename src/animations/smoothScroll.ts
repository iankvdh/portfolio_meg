import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

function tick(time: number) {
  // El ticker de GSAP da segundos; Lenis espera milisegundos.
  lenis?.raf(time * 1000);
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Scroll suave con Lenis, sincronizado con ScrollTrigger (receta de la
 * documentación de Lenis). Con `prefers-reduced-motion` queda el scroll nativo.
 */
export function startSmoothScroll(): void {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis();
  lenis.on('scroll', () => ScrollTrigger.update());
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
}

/** Frena el scroll (por ejemplo, con el menú abierto) sin destruir Lenis. */
export function pauseSmoothScroll(paused: boolean): void {
  if (lenis) {
    if (paused) lenis.stop();
    else lenis.start();
  }
  // Sin Lenis (reduced motion), el scroll nativo se frena con CSS.
  document.documentElement.classList.toggle('scroll-bloqueado', paused);
}

export function stopSmoothScroll(): void {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
}

/**
 * Lleva el scroll hasta un elemento: con Lenis si está activo y, si no, con
 * el scroll nativo (que respeta el `scroll-margin-top` de las secciones).
 */
export function scrollAElemento(el: HTMLElement): void {
  if (lenis) {
    const margen = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    lenis.scrollTo(el, { offset: -margen });
    return;
  }
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}
