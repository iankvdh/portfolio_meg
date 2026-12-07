# Contexto del proyecto: portfolio de Meg

Este archivo es el punto de partida para el agente que siga este repo. Resume
qué se construye, con qué stack y qué prácticas se heredan de otros proyectos
del autor (Parkit). **La base ya está armada y publicada en Vercel:** ver §9
(estado actual) y §10 (próximo paso: identidad visual con Meg).

## 1. Objetivo

Portfolio web de una diseñadora de indumentaria.

- **Secciones:** inicio (hero), colecciones, detalle de cada pieza o colección
  con muchas fotos, sobre mí / CV y contacto.
- **Prioridad:** lo visual. Animaciones dinámicas y un diseño con nivel de
  portfolio premiado (estilo Awwwards), sin sacrificar rendimiento ni
  accesibilidad.
- **100 % responsive, también en celulares** (requisito obligatorio): mobile
  first, sin scroll horizontal desde 320 px, alternativas táctiles para todo
  lo que dependa del hover. Detalle en la regla 1 de `AGENTS.md`.
- **Contenido:** al principio vive en el repo (lo carga el desarrollador). Más
  adelante la diseñadora tiene que poder editarlo sola (ver §4), así que el
  modelo de contenido se diseña desde el día 1 pensando en eso.
- **Deploy:** Vercel.
- **Idioma del código y los textos del equipo:** español en comentarios,
  commits y documentación.

## 2. Stack base

Verificar la última versión estable de cada paquete al instalar.

| Pieza                                                      | Para qué                                                                                                                      |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Bun**                                                    | Gestor de paquetes y para correr los scripts (`bun install`, `bun run …`).                                                    |
| **Astro** (v7) + **TypeScript estricto**                   | Genera HTML estático por página: carga rápida, buen SEO y buenas vistas previas al compartir el link en Instagram o WhatsApp. |
| **React** vía `@astrojs/react`                             | Solo en las islas interactivas (galerías, cursor, filtros). El resto es `.astro` sin JS.                                      |
| **Tailwind CSS v4** con `@tailwindcss/vite`                | Estilos, con los tokens de diseño (colores, tipografías, espaciados) como variables CSS en `@theme`.                          |
| **Content collections** de Astro + **Zod**                 | Colecciones y piezas como Markdown/MDX o JSON tipados con esquema validado en build.                                          |
| **`astro:assets`** (`<Image>`, `<Picture>`)                | Optimiza las fotos: AVIF/WebP, tamaños responsive, lazy loading, sin saltos de layout. Clave con tantas fotos.                |
| **Fuentes** con `@fontsource` o la API de fuentes de Astro | Fuentes autoalojadas con `font-display: swap`.                                                                                |

## 3. Animación y diseño

| Herramienta                                               | Uso                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **GSAP**                                                  | Motor principal: timelines, animaciones atadas al scroll y entradas de texto. Desde 2025 es **100 % gratis, incluso para uso comercial, con todos los plugins** dentro del paquete `gsap`: ScrollTrigger, SplitText, Flip, ScrollSmoother, MorphSVG, DrawSVG, Observer, CustomEase. No usar `gsap-trial` (deprecado). |
| **Lenis**                                                 | Scroll suave. Se conecta a GSAP (ver el snippet abajo).                                                                                                                                                                                                                                                               |
| **Motion** (ex Framer Motion)                             | Microinteracciones dentro de las islas React: hover, layout animations, `AnimatePresence`.                                                                                                                                                                                                                            |
| **View Transitions de Astro** (`<ClientRouter />`)        | Transiciones entre páginas (de la grilla a una colección), con `transition:name` para que una foto "viaje" de una página a la otra.                                                                                                                                                                                   |
| **GSAP Flip**                                             | Dentro de una misma página: expandir una foto de la grilla a pantalla completa, reordenar filtros.                                                                                                                                                                                                                    |
| Opcional: **Three.js** / **React Three Fiber** + **drei** | Efectos WebGL puntuales: distorsión de imagen al pasar el cursor, fondos con shaders. Solo si suma y cargado en una isla con `client:visible`.                                                                                                                                                                        |

Integración de Lenis con GSAP (según la documentación de Lenis):

```ts
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

Reglas para las animaciones:

- **`prefers-reduced-motion`:** si está activo, sin scroll suave ni parallax;
  las entradas pasan a un fade corto o se apagan. Usar `gsap.matchMedia()`.
- **Con View Transitions** los scripts no se vuelven a ejecutar solos: hay
  que inicializar en `astro:page-load` y limpiar (`ScrollTrigger.killAll()`,
  `lenis.destroy()`, `ctx.revert()`) en `astro:before-swap`.
- **Islas React:** usar `client:visible` o `client:idle` antes que
  `client:load`. En React, GSAP va con `useGSAP` de `@gsap/react` para que se
  limpie solo.
- **Rendimiento:** animar solo `transform` y `opacity`. Medir con Lighthouse,
  con objetivo de 90 o más en Performance en mobile. Las fotos del hero se
  cargan con `loading="eager"` y `fetchpriority="high"`; el resto, lazy.
- **Código de animación aparte** en `src/animations/`, con funciones
  reutilizables (`revealText`, `parallaxImage`, etc.), no repartido por los
  componentes.

## 4. Contenido editable más adelante: Keystatic

Cuando la diseñadora tenga que editar sola: **Keystatic**, un CMS sobre git,
gratis y open source, con guía oficial para Astro.

- El contenido sigue siendo Markdown/JSON en el repo. Ella edita desde
  `/keystatic`, con una pantalla de carga de textos y fotos, y cada cambio es
  un commit que redeploya Vercel.
- En producción va en modo GitHub: hace falta una GitHub OAuth App o Keystatic
  Cloud, y el adapter `@astrojs/vercel`.
- **Desde el día 1:** las colecciones van en `src/content/` con esquemas
  simples y planos (título, slug, año, descripción, portada, galería de
  imágenes, orden), para que pasarlas a Keystatic sea copiar el esquema.
- Alternativa si hace falta edición visual sobre la página: TinaCMS.

## 5. Herramientas y prácticas heredadas de Parkit

Copiar el patrón, adaptado a Astro.

### Dónde ver el código de Parkit

Si hace falta ver cómo está hecho algo, los repos están clonados en esta
máquina (solo para leer: no modificar nada ahí):

| Repo                                                                        | Local                                       | GitHub                                        |
| --------------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------- |
| **front-web** (React + Vite, deploy en Vercel): **la referencia principal** | `/home/ian/Escritorio/Parkit/front-web`     | `git@github.com:parkit-now/front-web.git`     |
| front-desktop (Electron + React)                                            | `/home/ian/Escritorio/Parkit/front-desktop` | `git@github.com:parkit-now/front-desktop.git` |
| front-mobile (Expo)                                                         | `/home/ian/Escritorio/Parkit/front-mobile`  | `git@github.com:parkit-now/front-mobile.git`  |
| backend (NestJS)                                                            | `/home/ian/Escritorio/Parkit/backend`       | `git@github.com:parkit-now/backend.git`       |

Archivos de front-web que conviene mirar:

- `package.json`: scripts (`prepare`, `lint`, `typecheck`, `test`, `format`).
- `Makefile`: el patrón de `make help`, `install` y los targets de calidad.
- `.githooks/pre-commit`: el hook de Prettier sobre lo staged + ESLint.
- `.github/workflows/pipeline.yml` y `.github/PULL_REQUEST_TEMPLATE.md`: CI y
  plantilla de PR.
- `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `tsconfig.json`.
- `vitest.config.ts`, `src/test/setup.ts`, `src/test/dom.tsx`: config de tests
  y helpers para montar componentes con happy-dom.
- `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`: reglas para agentes, ramas y
  commits.

Algunos archivos `.env*` de esos repos tienen credenciales: no leerlos ni
copiarlos.

### Calidad de código

- **TypeScript estricto** (`astro/tsconfigs/strict` o `strictest`).
- **ESLint** con flat config (`eslint.config.mjs`):
  `typescript-eslint` `recommendedTypeChecked` con `projectService: true`,
  `eslint-plugin-react-hooks` (`rules-of-hooks` en `error`, `exhaustive-deps`
  en `warn`), `eslint-plugin-astro` y `eslint-config-prettier` al final
  (`eslint-plugin-jsx-a11y` queda pendiente, ver §9). Ignorar `dist/`, `.astro/` y `.vercel/`.
- **Prettier** con `.prettierrc`:
  `{ "singleQuote": true, "trailingComma": "all", "semi": true, "plugins": ["prettier-plugin-astro", "prettier-plugin-tailwindcss"] }`.

### Tests

- **Vitest** con `vitest.config.ts` en su propio archivo, usando
  `getViteConfig` de `astro/config` para heredar la config de Astro.
- **happy-dom** (`// @vitest-environment happy-dom`) para las islas React.
- Qué se testea: utilidades, ordenamiento y filtrado de colecciones, y que los
  esquemas de contenido rechacen datos inválidos. Las animaciones no se
  testean: se revisan a ojo y con Lighthouse.

### Makefile

`make help` autodocumentado leyendo los comentarios `## …` de cada target:

```make
SHELL := bash
.SHELLFLAGS := -eu -o pipefail -c
.DEFAULT_GOAL := help

help: ## Mostrar comandos disponibles
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Instalar dependencias y activar el hook de pre-commit
	@command -v bun >/dev/null 2>&1 || { echo "✗ Falta bun"; exit 1; }
	@bun install
	@git config core.hooksPath .githooks
	@echo "✓ Dependencias instaladas + hook activado"

dev: install ## Servidor de desarrollo
	@bun run dev
```

Targets: `install`, `dev`, `build`, `preview`, `lint`, `typecheck`
(`astro check`), `check` (todo junto), `test`, `coverage`, `format`, `clean`.
En `package.json` también va `"prepare": "git config core.hooksPath .githooks 2>/dev/null || true"`.

### Hook de pre-commit (`.githooks/pre-commit`)

Formatea **solo los archivos staged**, los vuelve a stagear y después corre
ESLint. No formatear todo el repo: eso ensucia el árbol con archivos ajenos al
commit.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
export PATH="$PWD/node_modules/.bin:$HOME/.bun/bin:$PATH"

FILES=()
while IFS= read -r -d '' file; do
  [[ -f "$file" ]] || continue
  case "$file" in
    *.ts | *.tsx | *.astro | *.js | *.mjs | *.json | *.md | *.mdx | *.css) FILES+=("$file") ;;
  esac
done < <(git diff --cached --name-only --diff-filter=ACMR -z)

if [[ ${#FILES[@]} -gt 0 ]]; then
  prettier --write --ignore-unknown "${FILES[@]}"
  git add -- "${FILES[@]}"
fi

bun run lint
echo "✓ Pre-commit OK"
```

### CI (`.github/workflows/pipeline.yml`)

Un solo pipeline en cada PR y en cada push a `develop`/`main`, con jobs en
orden estricto **lint → typecheck → test → build** (cada uno con `needs` del
anterior):

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [develop, main]
concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '22' }
      - uses: oven-sh/setup-bun@v2
      - run: bun install --frozen-lockfile
      - run: make lint
  # typecheck (needs: lint), test (needs: typecheck), build (needs: test): mismos pasos
```

### Flujo de Git

- `main` = producción (Vercel la publica), `develop` = integración.
- Ramas desde `develop`: `feat/…`, `fix/…`, `chore/…`, `docs/…`,
  `refactor/…`. Los PR van contra `develop`.
- **Conventional Commits en español:** `feat(galeria): agregar transición al
abrir una pieza`. Un commit por cambio. No agregar líneas `Co-Authored-By`.
- `.github/PULL_REQUEST_TEMPLATE.md` con: qué cambia, cómo probarlo y captura
  o video si es visual.
- Para mergear: CI en verde.

### Documentación para agentes

- `AGENTS.md` como fuente de verdad de las reglas del repo (stack, dónde va
  cada cosa, checklist antes de PR, anti-patrones).
- `CLAUDE.md` que solo la importa (`@AGENTS.md`), igual que en Parkit.
- Checklist antes de PR: `make lint && make typecheck && make test && make build`.

## 6. Deploy en Vercel (ya configurado)

- **Producción:** https://portfolio-meg-lake.vercel.app. Se publica con cada
  push a `main`.
- **Previews:** cada push a `develop`, a otra rama o a un PR genera una URL
  propia. No toca producción.
- **Cuenta:** Hobby (gratis) de `iankvdh`. No cobra: si se pasa un límite,
  frena los deploys. Hace un build a la vez (uno espera al otro). Es para uso
  personal y no comercial. Si el proyecto pasa a ser pago o comercial,
  corresponde el plan Pro o pasar el proyecto a una cuenta de Meg.
- **Deployment Protection en Standard:** producción es pública; los previews
  piden login de Vercel. Para mostrarle un preview a Meg, usar **Share** en el
  deploy para generar un link sin login.
- **`vercel.json`:** fija `bun install --frozen-lockfile` y `bun run build`
  (Astro con el runtime de Bun, para no depender del Node de Vercel), salida
  `dist/`. Sitio 100 % estático, sin adapter.
- **No copiar el `vercel.json` de Parkit:** era un rewrite de SPA
  (`/(.*)` → `/index.html`) y acá rompería el ruteo, porque Astro genera un
  HTML por ruta.
- El adapter `@astrojs/vercel` se agrega recién al sumar Keystatic en modo
  GitHub, o si alguna página necesita servidor (por ejemplo, un formulario de
  contacto que mande mail con Resend).
- `site` en `astro.config.mjs` ya apunta al dominio de producción: lo usan el
  sitemap y las URLs absolutas de Open Graph. Si se compra un dominio propio,
  cambiarlo ahí.

## 7. Lo que NO se trae de Parkit

- Supabase, React Query, OpenAPI y `sync-types`: no hay backend.
- TanStack Table, Leaflet, exceljs y demás dependencias de dominio.
- El manejo de entornos `.env.local`/`.env.production` con `make
env-use-local|prod`: sin backend no hace falta. Si aparece alguna clave, va
  en las variables de entorno de Vercel y en un `.env` ignorado por git.
- La guía de estilo de Parkit (`SHARED_STYLE_GUIDE.md`): el diseño de este
  sitio es propio.

## 8. Estructura sugerida

```
src/
  animations/     # funciones GSAP/Lenis reutilizables
  components/     # .astro y islas React (.tsx)
  content/        # colecciones (Markdown/MDX/JSON) + imágenes
  content.config.ts
  layouts/        # layout base con <ClientRouter />, fuentes, meta OG
  pages/          # index, colecciones/[slug], sobre-mi, contacto
  styles/         # global.css con @import "tailwindcss" y @theme
public/           # favicon, imagen OG, CV en PDF
```

## 9. Estado actual: base armada y publicada

Ya está hecho (diciembre 2026), con `make check` en verde:

- Astro 7.4 + React 19 + Tailwind 4 + MDX + sitemap; GSAP 3.15, `@gsap/react`,
  Lenis 1.3 y Motion 15.
- ESLint, Prettier, Vitest, Makefile, hook de pre-commit, CI, plantilla de PR,
  AGENTS.md y CLAUDE.md, según lo descrito arriba.
- Modelo de contenido (`src/content.config.ts`) con dos colecciones e imágenes
  de ejemplo (colores lisos) para reemplazar.
- `BaseLayout.astro` con `<ClientRouter />`, Lenis y el ciclo
  `astro:page-load` / `astro:before-swap` resuelto.
- Animaciones por atributo en `src/animations/page.ts`: `data-split` (texto
  letra por letra con SplitText) y `data-reveal` (aparece al scrollear).
- Página de inicio (hero + grilla) y detalle de colección, con la portada que
  "viaja" entre las dos con `transition:name`. Diseño provisorio.

Diferencias con lo planeado, ya resueltas:

- **Node:** Astro 7 pide Node ≥ 22.23.4 y la PC tiene 22.22.1 (el de apt).
  Los scripts usan el runtime de Bun (`bun --bun astro …`), así que no hace
  falta actualizar Node. Vitest y ESLint corren bien con Node 22.22.
- **TypeScript** fijado en `~6.0`: la 7 no es compatible todavía con
  typescript-eslint (`<6.1`) ni con `@astrojs/check`.
- **`eslint-plugin-jsx-a11y` quedó afuera:** no declara soporte para ESLint 10. Volver a sumarlo cuando lo haga.
- **`typecheck` es `astro check`** (cubre `.astro`, `.ts` y `.tsx`), y `lint`
  corre `astro sync` antes de ESLint para que existan los tipos de
  `astro:content`.
- Las reglas de tipos de typescript-eslint aplican a `.ts` y `.tsx`; en los
  `.astro` va el recomendado de `eslint-plugin-astro`.

### Páginas bilingües (rama `feat/i18n-paginas`, diciembre 2026)

- **Idiomas:** inglés por defecto sin prefijo y español bajo `/es/`, con
  rutas traducidas: `/` ↔ `/es/`, `/collections/:slug/` ↔
  `/es/colecciones/:slug/`, `/about/` ↔ `/es/sobre-mi/`, `/contact/` ↔
  `/es/contacto/`. Mapa y helpers en `src/i18n/rutas.ts`; textos de
  interfaz en `src/i18n/ui.ts`; `i18n` declarado en `astro.config.mjs`.
- **Selector EN / ES** en el header (en celular, un solo link al otro
  idioma). La elección se guarda en `localStorage.idioma`.
- **Redirección:** en la primera visita de la sesión a `/`, si el navegador
  está en español y no hay idioma guardado, un script inline en el `<head>`
  manda a `/es/` (conservando el `#ancla`).
- `hreflang` (en, es, x-default), `canonical` y `og:locale` en cada página.
- **Contenido bilingüe** con campos planos `campo` / `campoEn`, los dos
  obligatorios (sin traducción el build falla). Helper `traducir()` en
  `src/lib/localizar.ts`.
- **CV en la web:** `src/content/cv/` con `experiencia.yaml`,
  `formacion.yaml` y `perfil.yaml` (bio, herramientas, idiomas, contacto,
  ruta del PDF). Texto tomado de los CV, unificado entre idiomas y con las
  erratas corregidas. Lo que no está cargado (mail, Instagram, PDF) no se
  muestra.
- **Páginas:** portada (hero + grilla), detalle de colección (con
  "siguiente colección"), sobre mí, contacto y 404 bilingüe. Header con menú
  a pantalla completa en celular (`src/animations/menu.ts`) y footer.
- **CV en PDF:** los originales están en `privado/` (ignorado por git)
  porque tienen celular, dos mails distintos y la dirección. Se publican en
  `public/cv/` sólo cuando Meg confirme qué datos mostrar, y se activa el
  botón con `cvPdf` / `cvPdfEn` en `perfil.yaml`.

### Repo y ramas

- GitHub: `git@github.com:iankvdh/portfolio_meg.git` (**público**).
- `develop` es la rama por defecto: ahí se trabaja y ahí apuntan los PR.
  `main` es producción; se actualiza mergeando `develop`.
- No hay `gh` instalado en esta PC: los PR se abren desde la web de GitHub.
- CI (GitHub Actions) en verde en `develop` y `main`.
- Commits: Conventional Commits en español, **nunca** con `Co-Authored-By`
  ni otra atribución a Claude.

Historial hasta acá:

1. `chore: base del portfolio con Astro, animaciones y herramientas`
2. `chore(vercel): instalar y buildear con Bun en Vercel`
3. `chore(config): usar la URL de producción de Vercel como site`
4. `docs: actualizar el contexto con el deploy y los próximos pasos`

## 10. Próximo paso: definir la identidad con Meg

**Cuestionario enviado:** las preguntas de abajo están armadas para Meg en
un documento compartible (Claude Docs, link en manos del autor), con la
revisión del CV (diferencias entre ES y EN y erratas) y las preguntas de
privacidad. Idioma y CV ya están resueltos (ver §9). Con sus respuestas se
completan `@theme`, las fuentes, `perfil.yaml` (mail, Instagram, PDF) y las
colecciones reales.

La base técnica está lista. Lo que sigue es de diseño y contenido, y sale de
una charla con Meg. Lo que hay que definir:

**Identidad y tono**

- Tres o cuatro palabras que describan su trabajo (por ejemplo: sastrería,
  experimental, sustentable, minimalista, artesanal).
- Portfolios, marcas o sitios que le gusten, y qué le gusta de cada uno.
  Referencias útiles: Awwwards, Codrops, sitios de marcas de moda que admire.
- Para quién es el sitio: marcas que contratan, estudios, prensa, clientes
  particulares. Cambia qué se muestra primero.

**Visual**

- Paleta: dos o tres colores base y uno de acento. ¿Fondo claro, oscuro o
  cambia por colección?
- Tipografías: una de títulos (display, con carácter) y una de texto (legible).
  Preferir Google Fonts u otras con licencia web libre; autoalojar con
  `@fontsource`.
- Logo o firma: ¿tiene uno, o el nombre en una tipografía alcanza?

**Contenido**

- Colecciones: cuáles van, en qué orden; por cada una, título, año, texto y
  fotos (portada + galería), con créditos de fotografía si corresponde.
- Fotos en la mejor calidad que tenga (el sitio las optimiza solo). Formato
  vertical u horizontal predominante: define la grilla.
- Sobre mí / CV: bio corta, formación, experiencia, premios o prensa. ¿CV
  descargable en PDF?
- Contacto: mail, Instagram, otras redes. ¿Formulario o solo links?
- Idioma: ¿sólo español, o también inglés? (conviene decidirlo antes de
  armar las páginas).

**Experiencia y animación**

- ¿Qué tan intensa? Desde transiciones sutiles hasta una experiencia más
  inmersiva (cursor personalizado, efectos WebGL sobre las fotos).
- Momento estrella: ¿la portada, la transición de grilla a colección, la
  galería?

**Dominio**

- ¿Dominio propio (por ejemplo `megapellido.com`)? Se compra aparte y se
  conecta en Vercel → Domains; después se actualiza `site`.

Con esas respuestas, los pasos técnicos son:

1. Pasar paleta y tipografías a `@theme` en `src/styles/global.css` e
   instalar las fuentes.
2. Reemplazar las colecciones e imágenes de ejemplo de `src/content/` y
   `src/assets/` por las reales.
3. Diseñar y animar inicio, colección, sobre mí y contacto (componentes en
   `src/components/`, animaciones en `src/animations/`).
4. Agregar la imagen Open Graph (`public/og.jpg`) y la meta `og:image` en
   `BaseLayout.astro`.
5. Revisar Lighthouse en mobile (objetivo: 90 o más) y
   `prefers-reduced-motion`.
6. Más adelante: Keystatic para que Meg edite sola (§4).
