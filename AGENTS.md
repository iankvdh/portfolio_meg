# AGENTS — portfolio de Meg

## Misión

Portfolio web de una diseñadora de indumentaria: colecciones con muchas fotos,
animaciones cuidadas, rápido y accesible. Deploy en Vercel. El contexto
completo (stack, decisiones, referencias) está en [CONTEXTO.md](./CONTEXTO.md).

## Stack

- Astro 7 + TypeScript estricto. React sólo en islas (`client:visible` o
  `client:idle` antes que `client:load`).
- Tailwind CSS v4: los tokens de diseño están en `@theme` de
  `src/styles/global.css`.
- Animación: GSAP (con todos sus plugins, gratis) + Lenis; Motion dentro de
  islas React; View Transitions de Astro (`<ClientRouter />`).
- Contenido: content collections en `src/content/`, esquema en
  `src/content.config.ts`.
- Bun para todo. Astro corre con el runtime de Bun (`bun --bun astro`), porque
  Astro 7 pide Node ≥ 22.23.4.

## Reglas

1. **El sitio tiene que ser 100 % responsive, también en celulares.** Es
   obligatorio, no un extra: buena parte de las visitas llegan desde Instagram,
   en el teléfono.
   - Mobile first: los estilos base son para celular y los breakpoints de
     Tailwind (`sm:`, `md:`, `lg:`) agregan para pantallas más grandes.
   - Nada de scroll horizontal ni contenido cortado desde 320 px de ancho.
     Usar `min-h-dvh` (no `100vh`) y tipografías fluidas con `clamp()`.
   - Todo lo que dependa del hover (cursor personalizado, efectos al pasar el
     mouse) tiene una alternativa táctil, o se desactiva con
     `@media (hover: none)`. Zonas táctiles de al menos 44 × 44 px.
   - Las animaciones también corren bien en un celular de gama media; si una
     es pesada (WebGL, muchos ScrollTriggers), se simplifica en mobile con
     `gsap.matchMedia()`.
   - Antes de dar algo por terminado, revisarlo en 360 px, 768 px y escritorio
     (devtools en modo dispositivo) y, si se puede, en un teléfono real.
2. Las fotos van siempre con `<Image>`/`<Picture>` de `astro:assets`, con `alt`
   y `sizes`. Nada de `<img>` sueltos con archivos de `public/`.
3. Las animaciones van en `src/animations/`, no repartidas por los componentes.
   Para entradas simples, usar los atributos `data-split` y `data-reveal`.
4. Toda animación respeta `prefers-reduced-motion` (`gsap.matchMedia()`).
5. Con View Transitions los scripts no se re-ejecutan: inicializar en
   `astro:page-load` y limpiar en `astro:before-swap` (ver `BaseLayout.astro`).
6. Animar sólo `transform` y `opacity`.
7. El esquema de contenido se mantiene plano: más adelante se migra a
   Keystatic para que la diseñadora edite sola.
8. **Sitio bilingüe, inglés por defecto:** `/` en inglés y `/es/` en
   español, con rutas traducidas (`/about/` ↔ `/es/sobre-mi/`).
   - Ningún texto visible se escribe directo en un componente: los de
     interfaz van en `src/i18n/ui.ts` (las dos lenguas, mismas claves) y el
     contenido en campos planos `campo` (español) + `campoEn` (inglés).
   - El portfolio es **una sola página** por idioma, con anclas por sección
     (`#work`, `#about`, `#experience`, `#contact`). Las URLs se arman con
     `ruta(lang)` y `ancla(seccion, lang)` de `src/i18n/rutas.ts`.
   - Los títulos van con mayúscula inicial y marcan la palabra en itálica
     entre asteriscos (`About *me*`); se renderizan con `Titulo.astro`.
9. **Privacidad:** el repo y el sitio son públicos. Nada de datos personales
   de Meg (teléfono, dirección, mails no confirmados) en el código ni en
   `public/`. Los CV originales viven en `privado/` (ignorado por git).

## Dónde va cada cosa

- Páginas: `src/pages/`. Layouts: `src/layouts/`.
- Componentes `.astro` e islas `.tsx`: `src/components/`.
- Animaciones: `src/animations/`. Utilidades puras: `src/lib/`.
- Contenido: una entrada por marca en `src/content/marcas/` y el CV en
  `src/content/cv/` (YAML). Fotos optimizadas: `src/assets/marcas/`, generadas
  con `scripts/optimizar-fotos.py` desde `fotos/` (los originales, ignorada
  por git: nunca se suben).
- Idiomas: `src/i18n/` (idiomas, rutas traducidas y textos de interfaz).
- Página por idioma: `src/components/paginas/Inicio.astro` arma las
  secciones de `src/components/secciones/`; los envoltorios son
  `src/pages/index.astro` (inglés) y `src/pages/es/index.astro` (español).
- Tests: colocalizados (`*.test.ts`). Las islas usan
  `// @vitest-environment happy-dom`.

## Desarrollo

```bash
make install   # dependencias + hook de pre-commit
make dev       # http://localhost:4321
make help      # todos los comandos
```

Para dejar el servidor en segundo plano: `bun --bun astro dev --background`
(se maneja con `astro dev stop|status|logs`).

## Checklist antes de PR

```bash
make check     # lint + typecheck + test + build, igual que la CI
```

## Git

- `main` = producción (Vercel), `develop` = integración. Ramas `feat/`,
  `fix/`, `chore/`, `docs/`, `refactor/` desde `develop`; PR contra `develop`.
- Conventional Commits en español: `feat(galeria): agregar transición al abrir
una pieza`. Un commit por cambio. Sin líneas `Co-Authored-By`.

## Documentación

- Astro: https://docs.astro.build (routing, content collections, view
  transitions, imágenes).
- GSAP: https://gsap.com/docs/v3/ — Lenis: https://github.com/darkroomengineering/lenis
