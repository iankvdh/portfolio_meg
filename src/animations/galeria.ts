import { gsap } from 'gsap';

/** Velocidad del giro automático, en píxeles por segundo. */
const VELOCIDAD = 40;
/** Tiempo sin tocar la galería antes de que vuelva a girar sola. */
const ESPERA_MS = 2000;
/** Movimiento mínimo para que un clic con el mouse cuente como arrastre. */
const UMBRAL_ARRASTRE = 5;

/**
 * Carruseles de cada marca (`[data-galeria]` con la fila
 * `[data-galeria-pista]`).
 *
 * - Giran solos, despacio y sin corte: la fila se copia una vez (las copias
 *   llevan `aria-hidden` y `data-clon`) y, al pasar la primera vuelta, el
 *   scroll vuelve atrás exactamente una vuelta.
 * - Se paran con el mouse encima, mientras se los mueve a mano (y hasta
 *   `ESPERA_MS` después), fuera de pantalla y con el visor abierto.
 * - Se mueven a mano como un scroll horizontal nativo (dedo, trackpad,
 *   Shift + rueda) y, con el mouse, arrastrando. Un arrastre no abre el
 *   visor: mientras dura, la galería lleva `data-arrastrado`.
 * - Con `prefers-reduced-motion` no giran solos.
 */
export function initGalerias(root: ParentNode = document): () => void {
  const limpiezas = [
    ...root.querySelectorAll<HTMLElement>('[data-galeria]'),
  ].map(armarGaleria);
  return () => limpiezas.forEach((limpiar) => limpiar());
}

function armarGaleria(galeria: HTMLElement): () => void {
  const pista = galeria.querySelector<HTMLElement>('[data-galeria-pista]');
  if (!pista) return () => {};

  // Copias para la vuelta sin corte. Cada botón sabe cuál es su original.
  const originales = [...pista.children] as HTMLElement[];
  const copias = originales.map((item, i) => {
    item
      .querySelector<HTMLElement>('[data-visor-abrir]')
      ?.setAttribute('data-indice', String(i));
    const copia = item.cloneNode(true) as HTMLElement;
    copia.setAttribute('aria-hidden', 'true');
    copia
      .querySelectorAll<HTMLElement>('[data-visor-abrir]')
      .forEach((boton) => {
        boton.setAttribute('data-clon', '');
        boton.tabIndex = -1;
      });
    pista.appendChild(copia);
    return copia;
  });

  const primero = originales[0];
  const primeraCopia = copias[0];
  /** Ancho de una vuelta: desde la primera foto hasta su copia. */
  const vuelta = () =>
    primero && primeraCopia ? primeraCopia.offsetLeft - primero.offsetLeft : 0;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visor = document.querySelector<HTMLDialogElement>('[data-visor]');
  let posicion = galeria.scrollLeft;
  let encima = false;
  let visible = false;
  let quietoHasta = 0;

  /** Mantiene el scroll dentro de la primera vuelta. */
  function acomodar() {
    const ancho = vuelta();
    if (ancho > 0 && galeria.scrollLeft >= ancho) {
      galeria.scrollLeft -= ancho;
    }
    posicion = galeria.scrollLeft;
  }

  // `scrollLeft` se redondea a píxeles: se acumula en `posicion` para que el
  // avance lento (menos de 1 px por cuadro) no se pierda.
  function alAvanzar(_tiempo: number, deltaMs: number) {
    if (
      reducido.matches ||
      encima ||
      !visible ||
      visor?.open ||
      performance.now() < quietoHasta
    )
      return;
    posicion += (VELOCIDAD * deltaMs) / 1000;
    galeria.scrollLeft = posicion;
    const ancho = vuelta();
    if (ancho > 0 && posicion >= ancho) {
      posicion -= ancho;
      galeria.scrollLeft = posicion;
    }
  }

  const tocar = () => {
    quietoHasta = performance.now() + ESPERA_MS;
  };
  // Sólo cuenta el gesto horizontal: scrollear la página por encima no la
  // frena.
  const alUsarRueda = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) tocar();
  };
  const alScrollear = () => {
    // Si el scroll no vino del giro automático, lo movió la persona.
    if (Math.abs(galeria.scrollLeft - posicion) > 2) {
      tocar();
      acomodar();
    }
  };
  const alEntrar = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') encima = true;
  };
  const alSalir = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') encima = false;
  };

  // Arrastre con el mouse (el dedo y el trackpad ya scrollean solos).
  let inicioX = 0;
  let inicioScroll = 0;
  let arrastrando = false;
  const alMoverArrastre = (e: PointerEvent) => {
    const distancia = e.clientX - inicioX;
    if (!arrastrando && Math.abs(distancia) < UMBRAL_ARRASTRE) return;
    arrastrando = true;
    galeria.setAttribute('data-arrastrado', '');
    galeria.scrollLeft = inicioScroll - distancia;
    tocar();
  };
  const alSoltar = () => {
    window.removeEventListener('pointermove', alMoverArrastre);
    window.removeEventListener('pointerup', alSoltar);
    acomodar();
    // El `click` que sigue al arrastre todavía tiene que ver la marca.
    if (arrastrando)
      setTimeout(() => galeria.removeAttribute('data-arrastrado'), 0);
    arrastrando = false;
  };
  const alApretar = (e: PointerEvent) => {
    tocar();
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    inicioX = e.clientX;
    inicioScroll = galeria.scrollLeft;
    window.addEventListener('pointermove', alMoverArrastre);
    window.addEventListener('pointerup', alSoltar);
  };
  const sinArrastreNativo = (e: DragEvent) => e.preventDefault();

  const observador = new IntersectionObserver(([entrada]) => {
    visible = Boolean(entrada?.isIntersecting);
  });
  observador.observe(galeria);

  galeria.addEventListener('scroll', alScrollear, { passive: true });
  galeria.addEventListener('wheel', alUsarRueda, { passive: true });
  galeria.addEventListener('touchstart', tocar, { passive: true });
  galeria.addEventListener('pointerdown', alApretar);
  galeria.addEventListener('pointerenter', alEntrar);
  galeria.addEventListener('pointerleave', alSalir);
  galeria.addEventListener('dragstart', sinArrastreNativo);
  gsap.ticker.add(alAvanzar);

  return () => {
    gsap.ticker.remove(alAvanzar);
    observador.disconnect();
    galeria.removeEventListener('scroll', alScrollear);
    galeria.removeEventListener('wheel', alUsarRueda);
    galeria.removeEventListener('touchstart', tocar);
    galeria.removeEventListener('pointerdown', alApretar);
    galeria.removeEventListener('pointerenter', alEntrar);
    galeria.removeEventListener('pointerleave', alSalir);
    galeria.removeEventListener('dragstart', sinArrastreNativo);
    alSoltar();
    copias.forEach((copia) => copia.remove());
  };
}
