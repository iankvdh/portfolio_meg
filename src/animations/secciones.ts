import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { scrollAElemento } from './smoothScroll';

gsap.registerPlugin(ScrollTrigger);

/**
 * Navegación por anclas de la página única.
 *
 * - Marca con `aria-current` el link (`[data-ancla]`) de la sección
 *   (`[data-seccion]`) que ocupa el centro de la pantalla.
 * - Pone `data-oscuro` en el header (`[data-header]`) mientras pasa por
 *   encima de una sección oscura (`[data-tema="oscuro"]`).
 * - Al tocar un link de la misma página, scrollea con Lenis (o nativo),
 *   actualiza el `#` de la URL y lleva el foco a la sección.
 */
export function initSecciones(root: Document = document): () => void {
  const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-ancla]')];
  const secciones = [...root.querySelectorAll<HTMLElement>('[data-seccion]')];

  const marcar = (id: string, activa: boolean) => {
    links
      .filter((link) => link.dataset.ancla === id)
      .forEach((link) => {
        if (activa) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
  };

  const triggers = secciones.map((seccion) =>
    ScrollTrigger.create({
      trigger: seccion,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => marcar(seccion.id, self.isActive),
    }),
  );

  // Altura aproximada del texto del header: ahí se mira qué hay debajo.
  const header = root.querySelector<HTMLElement>('[data-header]');
  let oscurasDebajo = 0;
  const triggersTema = [
    ...root.querySelectorAll<HTMLElement>('[data-tema="oscuro"]'),
  ].map((seccion) =>
    ScrollTrigger.create({
      trigger: seccion,
      start: 'top 24px',
      end: 'bottom 24px',
      onToggle: (self) => {
        oscurasDebajo += self.isActive ? 1 : -1;
        header?.toggleAttribute('data-oscuro', oscurasDebajo > 0);
      },
    }),
  );

  const alTocar = (e: MouseEvent) => {
    const link = e.currentTarget as HTMLAnchorElement;
    const url = new URL(link.href);
    if (url.pathname !== location.pathname) return;
    const destino = root.getElementById(url.hash.slice(1));
    if (!destino) return;
    e.preventDefault();
    history.replaceState(history.state, '', url.hash);
    destino.focus({ preventScroll: true });
    // Un cuadro después, para que el menú de celular ya se haya cerrado y
    // devuelto el scroll.
    requestAnimationFrame(() => scrollAElemento(destino));
  };
  links.forEach((link) => link.addEventListener('click', alTocar));

  return () => {
    [...triggers, ...triggersTema].forEach((trigger) => trigger.kill());
    header?.removeAttribute('data-oscuro');
    links.forEach((link) => link.removeEventListener('click', alTocar));
  };
}
