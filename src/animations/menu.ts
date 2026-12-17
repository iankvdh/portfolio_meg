import { gsap } from 'gsap';

/** Cuánto hay que scrollear la página con el menú abierto para cerrarlo. */
const SCROLL_PARA_CERRAR = 40;

/**
 * Menú de celular y tablet: un panel que baja desde arriba con la página
 * atenuada detrás.
 *
 * Marcado esperado: un botón `[data-menu-boton]` con `aria-controls` que
 * apunta a `[data-menu]` (con `hidden` de entrada). Adentro van el fondo
 * `[data-menu-fondo]`, el panel `[data-menu-panel]` y los links
 * `[data-menu-link]` (para la entrada escalonada).
 *
 * No bloquea el scroll de la página: al scrollear se cierra. También cierra
 * con Esc, al tocar un link o el fondo y al pasar a escritorio; devuelve el
 * foco al botón. Con `prefers-reduced-motion` abre y cierra sin animación.
 * Devuelve la función de limpieza.
 */
export function initMenu(root: ParentNode = document): () => void {
  const botonEncontrado =
    root.querySelector<HTMLButtonElement>('[data-menu-boton]');
  const menuEncontrado = root.querySelector<HTMLElement>('[data-menu]');
  if (!botonEncontrado || !menuEncontrado) return () => {};
  // Copias ya sin `null`, para usarlas dentro de las funciones de abajo.
  const boton: HTMLButtonElement = botonEncontrado;
  const menu: HTMLElement = menuEncontrado;

  const fondo = menu.querySelector<HTMLElement>('[data-menu-fondo]');
  const panel = menu.querySelector<HTMLElement>('[data-menu-panel]') ?? menu;
  const links = menu.querySelectorAll<HTMLElement>('[data-menu-link]');
  const reducido = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let abierto = false;
  let scrollAlAbrir = 0;
  let tl: gsap.core.Timeline | null = null;

  function abrir() {
    abierto = true;
    scrollAlAbrir = window.scrollY;
    boton.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    tl?.kill();
    if (!reducido()) {
      tl = gsap
        .timeline()
        .fromTo(
          fondo,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: 'power2.out' },
        )
        .fromTo(
          panel,
          { yPercent: -100 },
          { yPercent: 0, duration: 0.5, ease: 'expo.out' },
          0,
        )
        .fromTo(
          links,
          { yPercent: 40, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'expo.out',
            stagger: 0.05,
          },
          0.1,
        );
    }
    links[0]?.focus({ preventScroll: true });
  }

  function cerrar(devolverFoco = true) {
    if (!abierto) return;
    abierto = false;
    boton.setAttribute('aria-expanded', 'false');
    tl?.kill();
    const ocultar = () => {
      menu.hidden = true;
      gsap.set([fondo, panel, ...links], {
        clearProps: 'opacity,transform',
      });
    };
    if (reducido()) ocultar();
    else
      tl = gsap
        .timeline({ onComplete: ocultar })
        .to(fondo, { opacity: 0, duration: 0.25, ease: 'power2.in' }, 0)
        .to(panel, { yPercent: -100, duration: 0.3, ease: 'power2.in' }, 0);
    if (devolverFoco) boton.focus({ preventScroll: true });
  }

  const alTocarBoton = () => (abierto ? cerrar() : abrir());
  const alTocarTecla = (e: KeyboardEvent) => {
    if (e.key === 'Escape') cerrar();
  };
  const alTocarMenu = (e: Event) => {
    const destino = e.target as Element;
    if (destino.closest('a')) cerrar(false);
    else if (destino === fondo) cerrar();
  };
  const alScrollear = () => {
    if (
      abierto &&
      Math.abs(window.scrollY - scrollAlAbrir) > SCROLL_PARA_CERRAR
    )
      cerrar(false);
  };
  // Si se agranda la ventana con el menú abierto, se cierra.
  const escritorio = window.matchMedia('(min-width: 1024px)');
  const alCambiarTamanio = () => {
    if (escritorio.matches) cerrar(false);
  };

  boton.addEventListener('click', alTocarBoton);
  menu.addEventListener('click', alTocarMenu);
  document.addEventListener('keydown', alTocarTecla);
  window.addEventListener('scroll', alScrollear, { passive: true });
  escritorio.addEventListener('change', alCambiarTamanio);

  return () => {
    boton.removeEventListener('click', alTocarBoton);
    menu.removeEventListener('click', alTocarMenu);
    document.removeEventListener('keydown', alTocarTecla);
    window.removeEventListener('scroll', alScrollear);
    escritorio.removeEventListener('change', alCambiarTamanio);
    tl?.kill();
  };
}
