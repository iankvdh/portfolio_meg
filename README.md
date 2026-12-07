# Portfolio de Meg

Portfolio web de diseño de indumentaria. Astro + GSAP + Lenis + Tailwind,
deploy en Vercel.

## Requisitos

- [Bun](https://bun.sh)
- GNU Make

## Uso

```bash
make install   # dependencias + hook de pre-commit
make dev       # servidor local en http://localhost:4321
make check     # lint, typecheck, tests y build
make help      # todos los comandos
```

## Contenido

Cada colección es un archivo en `src/content/colecciones/` con sus fotos en
`src/assets/colecciones/`. El esquema está en `src/content.config.ts`.

Las colecciones y las imágenes actuales son de ejemplo.
