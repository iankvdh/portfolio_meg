import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Galerías de cada marca (`[data-galeria]` con la fila `[data-galeria-pista]`).
 *
 * En escritorio con mouse, la galería se fija en pantalla y la fila avanza
 * en horizontal con el scroll. En celular, tablet o con
 * `prefers-reduced-motion` queda el carrusel nativo con scroll-snap.
 *
 * Conviene iniciarla antes que el resto de los ScrollTriggers: el pin agrega
 * espacio y los que se crean después ya lo tienen en cuenta.
 */
export function initGalerias(root: ParentNode = document): () => void {
  const galerias = root.querySelectorAll<HTMLElement>('[data-galeria]');
  const mm = gsap.matchMedia();

  mm.add(
    '(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)',
    () => {
      galerias.forEach((galeria) => {
        const pista = galeria.querySelector<HTMLElement>(
          '[data-galeria-pista]',
        );
        if (!pista) return;
        const distancia = () => pista.scrollWidth - galeria.clientWidth;
        if (distancia() <= 0) return;
        // Sin scroll propio: la fila la mueve el scroll de la página.
        gsap.set(galeria, { overflowX: 'hidden' });
        gsap.to(pista, {
          x: () => -distancia(),
          ease: 'none',
          scrollTrigger: {
            trigger: galeria,
            start: 'center center',
            end: () => `+=${distancia()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
  );

  return () => mm.revert();
}
