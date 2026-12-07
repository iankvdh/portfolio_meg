SHELL := bash
.SHELLFLAGS := -eu -o pipefail -c
.DEFAULT_GOAL := help

CYAN  := \033[36m
RESET := \033[0m

.PHONY: help install dev build preview lint typecheck test coverage format check clean

help: ## Mostrar comandos disponibles
	@printf "\n$(CYAN)Portfolio Meg$(RESET)\n\nUso:\n  make <comando>\n\n"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(CYAN)%-12s$(RESET) %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@printf "\n"

install: ## Instalar dependencias y activar el hook de pre-commit
	@command -v bun >/dev/null 2>&1 || { echo "✗ Falta bun (https://bun.sh)"; exit 1; }
	@bun install
	@git config core.hooksPath .githooks
	@echo "✓ Dependencias instaladas + hook activado"

dev: install ## Servidor de desarrollo (http://localhost:4321)
	@bun run dev

build: ## Build de producción en dist/
	@bun run build

preview: build ## Servir el build de producción localmente
	@bun run preview

lint: ## ESLint
	@bun run lint

typecheck: ## astro check (tipos de .astro, .ts y .tsx)
	@bun run typecheck

test: ## Tests con Vitest
	@bun run test

coverage: ## Tests con reporte de cobertura (coverage/)
	@bun run test:coverage

format: ## Formatear todo con Prettier
	@bun run format

check: lint typecheck test build ## Checklist completo antes de un PR (igual que la CI)

clean: ## Borrar artefactos locales
	@rm -rf dist .astro coverage .vercel
	@echo "✓ Limpieza completa"
