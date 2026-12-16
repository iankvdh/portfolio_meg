import { gsap } from 'gsap';
import { pauseSmoothScroll, prefersReducedMotion } from './smoothScroll';

/**
 * Visor de fotos a pantalla completa sobre un `<dialog>` (`[data-visor]`).
 *
 * Cada miniatura es un botón `[data-visor-abrir]` con `data-grande` (la
 * versión grande) y `data-alt`; el grupo que se recorre con las flechas es
 * su `[data-visor-grupo]` más cercano, sin las copias que agrega el
 * carrusel (`[data-clon]`): una copia abre su original (`data-indice`).
 * Escucha los clics en el documento, así sirve también para las copias. La foto crece desde la miniatura
 * (FLIP con transform); se cambia con las flechas del teclado o de la
 * pantalla, o deslizando con el dedo; Esc cierra y el foco vuelve a la
 * miniatura. Con `prefers-reduced-motion` abre sin animar.
 */
export function initVisor(root: ParentNode = document): () => void {
  const encontrado = root.querySelector<HTMLDialogElement>('[data-visor]');
  const imagenEncontrada = encontrado?.querySelector<HTMLImageElement>(
    '[data-visor-imagen]',
  );
  if (!encontrado || !imagenEncontrada) return () => {};
  const dialogo: HTMLDialogElement = encontrado;
  const imagen: HTMLImageElement = imagenEncontrada;
  const texto = dialogo.querySelector<HTMLElement>('[data-visor-texto]');
  const contador = dialogo.querySelector<HTMLElement>('[data-visor-contador]');

  let grupo: HTMLButtonElement[] = [];
  let indice = 0;
  let abiertoDesde: HTMLButtonElement | null = null;
  let inicioToque: number | null = null;

  function cargar(i: number) {
    indice = (i + grupo.length) % grupo.length;
    const boton = grupo[indice];
    if (!boton) return;
    const miniatura = boton.querySelector('img');
    // Primero la miniatura, que ya está cargada; después, la grande.
    imagen.src = miniatura?.currentSrc || boton.dataset.grande || '';
    imagen.alt = boton.dataset.alt ?? '';
    if (texto) texto.textContent = boton.dataset.alt ?? '';
    if (contador) contador.textContent = `${indice + 1} / ${grupo.length}`;
    const grande = new Image();
    grande.src = boton.dataset.grande ?? '';
    grande
      .decode()
      .then(() => {
        if (grupo[indice] === boton) imagen.src = grande.src;
      })
      .catch(() => {});
  }

  function pasar(paso: 1 | -1) {
    if (grupo.length < 2) return;
    cargar(indice + paso);
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      imagen,
      { x: 40 * paso, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
    );
  }

  async function abrir(tocado: HTMLButtonElement) {
    const contenedor = tocado.closest('[data-visor-grupo]');
    grupo = contenedor
      ? [
          ...contenedor.querySelectorAll<HTMLButtonElement>(
            '[data-visor-abrir]:not([data-clon])',
          ),
        ]
      : [tocado];
    const boton = tocado.hasAttribute('data-clon')
      ? (grupo[Number(tocado.dataset.indice)] ?? tocado)
      : tocado;
    abiertoDesde = tocado;
    cargar(Math.max(0, grupo.indexOf(boton)));
    dialogo.showModal();
    pauseSmoothScroll(true);
    if (prefersReducedMotion()) return;

    // FLIP: la foto arranca con el tamaño y la posición de la miniatura.
    await imagen.decode().catch(() => {});
    // Sale desde la miniatura que se tocó (puede ser una copia).
    const miniatura = tocado.querySelector('img') ?? tocado;
    const desde = miniatura.getBoundingClientRect();
    const hasta = imagen.getBoundingClientRect();
    if (!hasta.width) return;
    gsap.fromTo(
      dialogo,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power1.out' },
    );
    gsap.fromTo(
      imagen,
      {
        x: desde.left + desde.width / 2 - (hasta.left + hasta.width / 2),
        y: desde.top + desde.height / 2 - (hasta.top + hasta.height / 2),
        scale: desde.width / hasta.width,
      },
      { x: 0, y: 0, scale: 1, duration: 0.8, ease: 'expo.out' },
    );
  }

  const alTocarMiniatura = (e: MouseEvent) => {
    const boton = (e.target as Element | null)?.closest<HTMLButtonElement>(
      '[data-visor-abrir]',
    );
    // El carrusel marca `data-arrastrado` si el clic terminó un arrastre.
    if (!boton || boton.closest('[data-arrastrado]')) return;
    void abrir(boton);
  };
  const alTocarDialogo = (e: MouseEvent) => {
    const destino = e.target as Element;
    if (destino.closest('[data-visor-cerrar]')) dialogo.close();
    else if (destino.closest('[data-visor-anterior]')) pasar(-1);
    else if (destino.closest('[data-visor-siguiente]')) pasar(1);
    // Tocar fuera de la foto (en el fondo) también cierra.
    else if (destino === dialogo || destino.tagName === 'FIGURE')
      dialogo.close();
  };
  const alTocarTecla = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') pasar(-1);
    if (e.key === 'ArrowRight') pasar(1);
  };
  const alEmpezarToque = (e: PointerEvent) => {
    inicioToque = e.clientX;
  };
  const alTerminarToque = (e: PointerEvent) => {
    if (inicioToque === null) return;
    const distancia = e.clientX - inicioToque;
    inicioToque = null;
    if (Math.abs(distancia) > 50) pasar(distancia < 0 ? 1 : -1);
  };
  const alCerrar = () => {
    pauseSmoothScroll(false);
    gsap.killTweensOf([dialogo, imagen]);
    gsap.set([dialogo, imagen], { clearProps: 'opacity,transform' });
    abiertoDesde?.focus({ preventScroll: true });
  };

  document.addEventListener('click', alTocarMiniatura);
  dialogo.addEventListener('click', alTocarDialogo);
  dialogo.addEventListener('keydown', alTocarTecla);
  dialogo.addEventListener('close', alCerrar);
  imagen.addEventListener('pointerdown', alEmpezarToque);
  imagen.addEventListener('pointerup', alTerminarToque);

  return () => {
    document.removeEventListener('click', alTocarMiniatura);
    dialogo.removeEventListener('click', alTocarDialogo);
    dialogo.removeEventListener('keydown', alTocarTecla);
    dialogo.removeEventListener('close', alCerrar);
    imagen.removeEventListener('pointerdown', alEmpezarToque);
    imagen.removeEventListener('pointerup', alTerminarToque);
    if (dialogo.open) {
      dialogo.close();
    }
  };
}
