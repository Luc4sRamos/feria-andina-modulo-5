# Feria Andina

[![CI](https://github.com/Luc4sRamos/feria-andina-modulo-5/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Luc4sRamos/feria-andina-modulo-5/actions/workflows/ci.yml)

Aplicación web full stack para la gestión de productos y pedidos de cooperativas, organizada en dos paquetes independientes:

- **`api`**: API REST con Node.js, Express 5 y TypeScript. Expone catálogo de productos y gestión de pedidos con autenticación JWT y roles `comprador` / `cooperativa`.
- **`web`**: interfaz con React 19, TypeScript, Vite y Redux Toolkit. Incluye el catálogo de productos y el cálculo del carrito.

> **Persistencia actual:** la API trabaja sobre archivos JSON en `api/data/` (`cooperativas.json`, `usuarios.json`, `productos.json`, `pedidos.json`, `pedido_items.json`) con transacciones simuladas y persistencia en disco. El modelo relacional objetivo para PostgreSQL está documentado en [`docs/api-pedidos.md`](docs/api-pedidos.md).

## Stack tecnológico

| Paquete | Runtime / Framework | Dependencias principales | Tests |
|---|---|---|---|
| `api` | Node.js + Express 5 + TypeScript 5.8 | `jsonwebtoken`, `tsx` | Vitest + Supertest |
| `web` | React 19 + Vite 6 + TypeScript 5.8 | `@reduxjs/toolkit`, `react-redux` | Vitest + Testing Library + jsdom |

## Estructura de carpetas

```text
.
├── api/
│   ├── data/                  # Tablas JSON usadas como persistencia actual
│   ├── src/
│   │   ├── config/            # Acceso a datos y transacciones (baseDatos.ts)
│   │   ├── controladores/     # Adaptación HTTP -> servicios
│   │   ├── middlewares/       # Autenticación, roles, validación y errores
│   │   ├── repositorios/      # Lectura/escritura sobre las tablas de datos
│   │   ├── rutas/             # Routers de Express (/api/productos, /api/pedidos)
│   │   ├── servicios/         # Reglas de negocio
│   │   ├── tipos/             # Tipos e interfaces del dominio
│   │   ├── validaciones/      # Validadores de body, params y query
│   │   ├── app.ts             # Instancia de Express (exportada para tests)
│   │   └── server.ts          # Arranque del servidor y lectura de PORT
│   ├── test/
│   │   ├── integracion/       # Pruebas HTTP con Supertest
│   │   └── unitarias/         # Pruebas de servicios y validaciones
│   ├── .env.example           # Plantilla de variables de entorno (copiar a .env)
│   ├── eslint.config.mjs
│   ├── package.json
│   ├── tsconfig.json
│   └── tsconfig.build.json
├── web/
│   ├── src/
│   │   ├── carrito/           # Cálculo de totales del carrito
│   │   ├── catalogo/          # Componentes, slice de Redux y estilos del catálogo
│   │   ├── hooks/             # Hooks tipados de Redux
│   │   ├── store/             # Configuración del store
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── test/
│   │   ├── carrito/
│   │   ├── catalogo/
│   │   └── setup.ts
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── vitest.config.ts
│   └── tsconfig.json
├── docs/                      # Contrato REST, bitácoras y comparativas
├── .github/
├── AGENTS.md
└── README.md
```

## Requisitos

- **Node.js 22.9 o superior** y npm. Los scripts `dev` y `start` de la API usan `--env-file-if-exists`, disponible desde Node 22.9, para cargar `api/.env`. No hay un `package.json` raíz ni un campo `engines`; las dependencias declaradas corresponden a Vite 6, Vitest 3 y Express 5 (tipos de Node 22, probado con Node 22.21).
- En Windows, PowerShell puede bloquear `npm` con el error `npm.ps1 cannot be loaded because running scripts is disabled`. Usá **Git Bash** (recomendado, permite ejecutar `npm` con normalidad) o invocá `npm.cmd` en su lugar.

## Instalación

Las dependencias se instalan por separado en cada paquete. Los comandos están pensados para **Git Bash** en Windows (recomendado, porque `npm` se ejecuta sin restricciones); al final se incluye la variante de PowerShell.

```bash
# Git Bash
cd api
npm install
cp .env.example .env

cd ../web
npm install
```

```powershell
# PowerShell
cd api
npm install
Copy-Item .env.example .env

cd ..\web
npm install
```

`api/.env` está ignorado por git: es tu configuración local y no se commitea. Si no lo creás, la API arranca igual con los valores por defecto.

## Variables de entorno

La plantilla `api/.env.example` documenta todas las variables que lee la API. Copiala a `api/.env` (paso incluido en la instalación) y ajustá los valores. Los scripts `npm run dev` y `npm start` cargan ese archivo automáticamente mediante `--env-file-if-exists=.env`, así que no hace falta exportar nada en la shell. Como las dependencias no incluyen `dotenv`, si necesitás sobrescribir un valor de forma puntual podés hacerlo desde el entorno del proceso.

El orden de búsqueda de cada variable es: entorno del proceso (shell, IDE o sistema operativo) → `api/.env` → valor por defecto del código.

| Variable | Paquete | Obligatoria | Valor por defecto | Descripción |
|---|---|---|---|---|
| `PORT` | `api` | No | `3000` | Puerto HTTP en el que escucha el servidor. |
| `JWT_SECRET` | `api` | Sí para endpoints protegidos | — | Secreto usado para verificar tokens JWT Bearer. Si no está definida, se usa `AUTH_SECRET`. Sin secreto, los endpoints protegidos responden `401`. |
| `AUTH_SECRET` | `api` | No | — | Alternativa de `JWT_SECRET` como secreto JWT. |
| `DATA_DIR` | `api` | No | `api/data` | Directorio desde donde se leen y escriben las tablas JSON. Se resuelve relativo al directorio de ejecución (desde `api/`, el valor `./data` apunta a `api/data`). Pensado para aislar datos en pruebas. |

Con `api/.env` copiado ya alcanza para `npm run dev`. Si el archivo no existe, la API arranca con `PORT=3000` y los endpoints protegidos responden `401` por falta de secreto.

Override puntual sin editar `api/.env`:

```bash
# Git Bash
cd api
PORT=4000 JWT_SECRET="un-secreto-local" npm run dev
```

```powershell
# PowerShell
cd api
$env:PORT = "4000"
$env:JWT_SECRET = "un-secreto-local"
npm run dev
```

El frontend no requiere variables de entorno: Vite hace proxy de `/api` hacia `http://localhost:3000` (configurado en `web/vite.config.ts`).

## Ejecución local

En dos terminales distintas. Los bloques usan **Git Bash**; abajo está el equivalente en PowerShell.

```bash
# Terminal 1 - API
cd api
npm run dev
```

```bash
# Terminal 2 - Frontend
cd web
npm run dev
```

```powershell
# PowerShell · Terminal 1 - API
cd api
npm run dev
```

```powershell
# PowerShell · Terminal 2 - Frontend
cd web
npm run dev
```

Luego abrí la URL que imprima Vite (por defecto `http://localhost:5173`). Las peticiones a `/api` desde el front se redirigen automáticamente a la API en el puerto `3000`; si cambiás `PORT` en `api/.env`, actualizá también el proxy en `web/vite.config.ts`.

## Scripts disponibles

### `api`

| Script | Comando | Descripción |
|---|---|---|
| `npm run dev` | `tsx watch --env-file-if-exists=.env src/server.ts` | Ejecuta la API en modo desarrollo con recarga automática y carga `api/.env` si existe. |
| `npm start` | `tsx --env-file-if-exists=.env src/server.ts` | Inicia la API sin watch y carga `api/.env` si existe. |
| `npm run build` | `tsc -p tsconfig.build.json` | Compila TypeScript a `dist/`. |
| `npm test` | `vitest run` | Ejecuta la suite de tests una vez. |
| `npm run typecheck` | `tsc --noEmit` | Verifica tipos sin emitir archivos. |
| `npm run lint` | `eslint src test` | Analiza el código con ESLint. |

### `web`

| Script | Comando | Descripción |
|---|---|---|
| `npm run dev` | `vite` | Inicia el servidor de desarrollo con proxy hacia la API. |
| `npm run build` | `vite build` | Genera el build de producción en `dist/`. |
| `npm run preview` | `vite preview` | Sirve localmente el build generado. |
| `npm test` | `vitest run` | Ejecuta la suite de tests una vez. |
| `npm run typecheck` | `tsc --noEmit` | Verifica tipos sin emitir archivos. |
| `npm run lint` | `tsc --noEmit` | Alias de `typecheck` (el paquete no tiene ESLint configurado). |

## API REST

Base URL local: `http://localhost:3000/api`. Todos los errores se responden con formato `{ "error": string }`, incluidas las rutas inexistentes (`404`).

| Método | Ruta | Autenticación | Descripción |
|---|---|---|---|
| `GET` | `/api/productos` | Pública | Lista productos con filtros y paginación por query. |
| `POST` | `/api/pedidos` | JWT · rol `comprador` | Crea un pedido, valida stock y los descuenta de forma atómica. |
| `GET` | `/api/pedidos` | JWT | Lista pedidos del usuario autenticado; filtro opcional `?estado=recibido\|preparado\|entregado`. |
| `GET` | `/api/pedidos/:id` | JWT | Obtiene el detalle de un pedido si pertenece al comprador o a la cooperativa autenticada. |
| `PATCH` | `/api/pedidos/:id/estado` | JWT · rol `cooperativa` | Cambia el estado del pedido (`recibido` → `preparado` → `entregado`). |

Los endpoints protegidos esperan el encabezado `Authorization: Bearer <token>`. El contrato detallado, códigos de error y modelo de datos están en [`docs/api-pedidos.md`](docs/api-pedidos.md), y el contrato OpenAPI 3.1.0 legible por máquina (con `/api/productos` y `/api/pedidos`) en [`docs/openapi.yaml`](docs/openapi.yaml).

## Tests y calidad

Ejecutá los comandos desde Git Bash. En PowerShell usá `npm.cmd` si `npm` está bloqueado por la política de ejecución.

```bash
# API: unitarias e integración
cd api
npm test
npm run typecheck
npm run lint

# Web: catálogo y carrito
cd web
npm test
npm run typecheck
```

Los tests de la API que escriben datos usan `DATA_DIR` apuntando a un directorio temporal para no modificar `api/data/`.

## Documentación

- [`docs/api-pedidos.md`](docs/api-pedidos.md): modelo de datos, contrato REST de pedidos y estrategia de tests.
- [`docs/openapi.yaml`](docs/openapi.yaml): contrato OpenAPI 3.1.0 de `/api/productos` y `/api/pedidos` (esquemas, parámetros y códigos de error por operación).
- [`docs/bitacora-m2.md`](docs/bitacora-m2.md), [`docs/bitacora-m3.md`](docs/bitacora-m3.md), [`docs/bitacora-m4.md`](docs/bitacora-m4.md): bitácoras de cada módulo.
- [`docs/comparativa-m1.md`](docs/comparativa-m1.md): comparativa del módulo 1.
- [`CHANGELOG.md`](CHANGELOG.md): historial de versiones del proyecto (formato Keep a Changelog, versionado SemVer).
- [`AGENTS.md`](AGENTS.md): convenciones y reglas para agentes de IA que trabajan en el repositorio.
