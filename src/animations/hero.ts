import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Portada: el collage de fotos entra en capas, se mueve con el mouse
 * (parallax, sólo con puntero fino) y se separa al scrollear.
 *
 * Marcado: `[data-hero]` con capas `[data-capa][data-profundidad]`. Cada capa
 * tiene tres niveles para que los movimientos no se pisen: la capa se mueve
 * con el scroll, `[data-capa-mouse]` con el mouse y `[data-capa-entrada]`
 * hace la entrada. El título entra con `data-split` (page.ts).
 */
export function animarHero(root: ParentNode = document): () => void {
  const hero = root.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return () => {};
  const capas = [...hero.querySelectorAll<HTMLElement>('[data-capa]')].map(
    (capa) => ({
      capa,
      mouse: capa.querySelector<HTMLElement>('[data-capa-mouse]'),
      entrada: capa.querySelector<HTMLElement>('[data-capa-entrada]'),
      profundidad: Number(capa.dataset.profundidad ?? 1),
    }),
  );
  const mm = gsap.matchMedia();

  mm.add(
    {
      movimiento: '(prefers-reduced-motion: no-preference)',
      escritorio: '(min-width: 768px)',
      puntero: '(hover: hover) and (pointer: fine)',
    },
    (contexto) => {
      const { movimiento, escritorio, puntero } = contexto.conditions ?? {};
      if (!movimiento) return;

      gsap.from(
        capas.map((c) => c.entrada),
        {
          yPercent: 16,
          scale: 0.9,
          opacity: 0,
          duration: 1.4,
          ease: 'expo.out',
          stagger: 0.14,
          delay: 0.25,
        },
      );

      // Al scrollear, las capas suben a distinta velocidad y se separan.
      capas.forEach(({ capa, profundidad }) => {
        gsap.to(capa, {
          y: -(escritorio ? 80 : 40) * profundidad,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      if (!escritorio || !puntero) return;
      const seguidores = capas
        .filter((c) => c.mouse)
        .map(({ mouse, profundidad }) => ({
          x: gsap.quickTo(mouse, 'x', { duration: 1, ease: 'power3' }),
          y: gsap.quickTo(mouse, 'y', { duration: 1, ease: 'power3' }),
          profundidad,
        }));
      const alMover = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        seguidores.forEach(({ x, y, profundidad }) => {
          x(nx * 26 * profundidad);
          y(ny * 18 * profundidad);
        });
      };
      window.addEventListener('pointermove', alMover);
      return () => window.removeEventListener('pointermove', alMover);
    },
  );

  return () => mm.revert();
}
