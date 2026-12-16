# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y este proyecto adhiere a [Versionado Semántico](https://semver.org/lang/es/).

## [Unreleased]

## [1.0.0] - 2026-12-16

Primera versión documentada del MVP: catálogo de productos, carrito y gestión de
pedidos de cooperativas.

### Added

- API REST en Node.js + Express 5 + TypeScript, montada bajo `/api`.
- Autenticación con JWT Bearer y roles `comprador` / `cooperativa`; sin token, con
  firma inválida o con payload inválido la respuesta es `401 { "error": "No autenticado" }`.
- `POST /api/pedidos`: confirmación de pedido con cálculo de importes en servidor,
  validación de productos activos, descuento atómico de stock y errores de dominio
  `400/401/403/404/409`.
- `GET /api/pedidos`: listado de pedidos del usuario autenticado (por `compradorId` o
  `cooperativaId`) con filtro opcional `?estado=recibido|preparado|entregado`.
- `GET /api/pedidos/:id`: detalle del pedido con ítems y nombre de producto, con
  control de pertenencia entre compradores y cooperativas.
- `PATCH /api/pedidos/:id/estado`: cambio de estado secuencial
  `recibido` → `preparado` → `entregado`.
- `GET /api/productos`: listado público de productos activos por cooperativa,
  paginado de a 20 registros.
- Formato uniforme de error `{ "error": string }`; las rutas inexistentes responden
  `404 { "error": "Recurso no encontrado" }` y el JSON malformado
  `400 { "error": "JSON inválido" }`.
- Persistencia sobre tablas JSON en `api/data/` con transacciones simuladas.
- Frontend con React 19 + Vite 6 + Redux Toolkit: catálogo con tarjeta de producto y
  cálculo del total del carrito (`calcularTotal`).
- Suites de test: Vitest + Supertest en `/api` (unitarias e integración) y
  Vitest + Testing Library en `/web`.
- `api/.env.example` con `PORT`, `JWT_SECRET`, `AUTH_SECRET` y `DATA_DIR`.
- Documentación: `docs/openapi.yaml` (OpenAPI 3.1.0) con las cinco operaciones de
  `/productos` y `/pedidos`, `docs/api-pedidos.md` (modelo de datos, contrato REST y
  estrategia de tests), bitácoras de los módulos 2 a 5, `docs/comparativa-m1.md` y
  `AGENTS.md`.

### Changed

- Los scripts `dev` y `start` de la API cargan `api/.env` mediante
  `--env-file-if-exists`, por lo que el requisito mínimo pasa a Node.js 22.9 o superior.
- Las validaciones de rol y de `body`/`params`/`query` se centralizan en los middlewares
  `requerirRol`, `validarRequest`, `validarParams` y `validarQuery`, que responden `403`
  y `400` respectivamente.
- Los códigos HTTP y los mensajes de error de pedidos se declaran como constantes
  compartidas en `api/src/tipos/pedido.ts` en lugar de valores literales dispersos.
- El `README.md` documenta requisitos, instalación, variables de entorno y ejecución
  para Git Bash y PowerShell.
