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

export function stopSmoothScroll(): void {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
}
