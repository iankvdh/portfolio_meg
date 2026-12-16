import { gsap } from 'gsap';
import { pauseSmoothScroll } from './smoothScroll';

/**
 * Menú a pantalla completa para celulares.
 *
 * Marcado esperado: un botón `[data-menu-boton]` con `aria-controls` que
 * apunta al panel `[data-menu]` (con `hidden` de entrada). Los links del
 * panel llevan `[data-menu-link]` para la entrada escalonada.
 *
 * Accesible: `aria-expanded`, cierra con Esc, al tocar un link o al pasar a
 * escritorio, y devuelve el foco al botón. Con `prefers-reduced-motion` abre
 * y cierra sin animación. Devuelve la función de limpieza.
 */
export function initMenu(root: ParentNode = document): () => void {
  const botonEncontrado =
    root.querySelector<HTMLButtonElement>('[data-menu-boton]');
  const panelEncontrado = root.querySelector<HTMLElement>('[data-menu]');
  if (!botonEncontrado || !panelEncontrado) return () => {};
  // Copias ya sin `null`, para usarlas dentro de las funciones de abajo.
  const boton: HTMLButtonElement = botonEncontrado;
  const panel: HTMLElement = panelEncontrado;

  const links = panel.querySelectorAll<HTMLElement>('[data-menu-link]');
  const reducido = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let abierto = false;
  let tl: gsap.core.Timeline | null = null;

  function abrir() {
    abierto = true;
    boton.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    pauseSmoothScroll(true);
    tl?.kill();
    if (!reducido()) {
      tl = gsap
        .timeline()
        .fromTo(
          panel,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power2.out' },
        )
        .fromTo(
          links,
          { yPercent: 60, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'expo.out',
            stagger: 0.06,
          },
          0.1,
        );
    }
    links[0]?.focus();
  }

  function cerrar(devolverFoco = true) {
    if (!abierto) return;
    abierto = false;
    boton.setAttribute('aria-expanded', 'false');
    pauseSmoothScroll(false);
    tl?.kill();
    const ocultar = () => {
      panel.hidden = true;
      gsap.set([panel, ...links], { clearProps: 'opacity,transform' });
    };
    if (reducido()) ocultar();
    else
      tl = gsap
        .timeline({ onComplete: ocultar })
        .to(panel, { opacity: 0, duration: 0.25, ease: 'power2.in' });
    if (devolverFoco) boton.focus();
  }

  const alTocarBoton = () => (abierto ? cerrar() : abrir());
  const alTocarTecla = (e: KeyboardEvent) => {
    if (e.key === 'Escape') cerrar();
  };
  const alTocarLink = (e: Event) => {
    if ((e.target as Element).closest('a')) cerrar(false);
  };
  // Si se agranda la ventana con el menú abierto, se cierra.
  const escritorio = window.matchMedia('(min-width: 1024px)');
  const alCambiarTamanio = () => {
    if (escritorio.matches) cerrar(false);
  };

  boton.addEventListener('click', alTocarBoton);
  panel.addEventListener('click', alTocarLink);
  document.addEventListener('keydown', alTocarTecla);
  escritorio.addEventListener('change', alCambiarTamanio);

  return () => {
    boton.removeEventListener('click', alTocarBoton);
    panel.removeEventListener('click', alTocarLink);
    document.removeEventListener('keydown', alTocarTecla);
    escritorio.removeEventListener('change', alCambiarTamanio);
    tl?.kill();
    if (abierto) pauseSmoothScroll(false);
  };
}
