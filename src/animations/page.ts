import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Animaciones declarativas por atributo, para no escribir JS en cada página:
 *
 * - `data-split`: el texto entra letra por letra (títulos).
 * - `data-reveal`: el elemento sube y aparece al entrar en pantalla.
 *
 * Todo vive dentro de un `gsap.matchMedia()`: con `prefers-reduced-motion` no
 * se anima nada, y `revert()` deshace splits, tweens y ScrollTriggers de una.
 * Devuelve la función de limpieza para llamar antes de cambiar de página.
 */
export function animatePage(root: ParentNode = document): () => void {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      const split = SplitText.create(el, {
        type: 'chars,words',
        mask: 'chars',
        // La máscara de cada letra se llama `letra-mask` (ver global.css).
        charsClass: 'letra',
      });
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.025,
        // Sin máscaras al terminar: así no recortan descendentes ni itálicas.
        onComplete: () => split.revert(),
      });
    });

    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 95%' },
      });
    });
  });

  return () => mm.revert();
}
