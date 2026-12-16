import { gsap } from 'gsap';

/**
 * Cursor propio: un punto que sigue al mouse y, sobre lo que tiene
 * `[data-cursor-ver]` (fotos, el botón de mail), crece y muestra "view" /
 * "ver". Sólo con mouse (`hover: hover` y puntero fino) y sin
 * `prefers-reduced-motion`; el cursor del sistema queda siempre visible.
 */
export function initCursor(root: Document = document): () => void {
  const encontrado = root.querySelector<HTMLElement>('[data-cursor]');
  if (!encontrado) return () => {};
  const cursor: HTMLElement = encontrado;
  const etiqueta = cursor.querySelector<HTMLElement>('[data-cursor-texto]');
  const mm = gsap.matchMedia();

  mm.add(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    () => {
      cursor.hidden = false;
      gsap.set(cursor, {
        xPercent: -50,
        yPercent: -50,
        scale: 0.2,
        opacity: 0,
      });
      if (etiqueta) gsap.set(etiqueta, { opacity: 0 });
      const x = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3' });
      const y = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3' });
      let visible = false;
      let sobreFoto = false;

      const alMover = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        x(e.clientX);
        y(e.clientY);
        if (!visible) {
          visible = true;
          gsap.set(cursor, { x: e.clientX, y: e.clientY });
          gsap.to(cursor, { opacity: 1, duration: 0.3 });
        }
        const ahora = Boolean(
          (e.target as Element | null)?.closest?.('[data-cursor-ver]'),
        );
        if (ahora === sobreFoto) return;
        sobreFoto = ahora;
        gsap.to(cursor, {
          scale: ahora ? 1 : 0.2,
          duration: 0.45,
          ease: 'expo.out',
          overwrite: 'auto',
        });
        if (etiqueta)
          gsap.to(etiqueta, { opacity: ahora ? 1 : 0, duration: 0.25 });
      };
      const alSalir = () => {
        visible = false;
        gsap.to(cursor, { opacity: 0, duration: 0.3 });
      };

      document.addEventListener('pointermove', alMover);
      document.documentElement.addEventListener('pointerleave', alSalir);
      return () => {
        document.removeEventListener('pointermove', alMover);
        document.documentElement.removeEventListener('pointerleave', alSalir);
        cursor.hidden = true;
      };
    },
  );

  return () => mm.revert();
}
