import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinta de texto (`[data-cinta]`, con el texto repetido dos veces): avanza
 * sola y se acelera según la velocidad del scroll. Fuera de pantalla se
 * pausa. Con `prefers-reduced-motion` queda quieta.
 */
export function animarCinta(root: ParentNode = document): () => void {
  const cintas = root.querySelectorAll<HTMLElement>('[data-cinta]');
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    cintas.forEach((cinta) => {
      const vuelta = gsap.to(cinta, {
        xPercent: -50,
        duration: 36,
        ease: 'none',
        repeat: -1,
      });
      let impulso: gsap.core.Timeline | null = null;
      ScrollTrigger.create({
        trigger: cinta,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? vuelta.play() : vuelta.pause()),
        onUpdate: (self) => {
          const velocidad = Math.min(Math.abs(self.getVelocity()) / 250, 8);
          impulso?.kill();
          impulso = gsap
            .timeline()
            .to(vuelta, { timeScale: 1 + velocidad, duration: 0.15 })
            .to(vuelta, { timeScale: 1, duration: 1.2, ease: 'power2.out' });
        },
      });
    });
  });

  return () => mm.revert();
}
