# 🚀 Developer Autopilot Skills — Enterprise & Fullstack AI Toolkit

> **Kit integral de 39 skills de ingeniería de software, diseño visual, motion engineering, gobierno de cambios y DevOps para agentes de IA (Claude Code, Cursor, Antigravity, Gemini CLI, Windsurf).**  
> Diseñado para que cualquier desarrollador pueda llegar a cualquier proyecto, empresa o cliente y disponer de un copiloto con estándares de clase mundial sin fricción ni configuraciones manuales.

---

## 📚 Documentación Rápida
* 📖 **[Manual de Uso para el Desarrollador (Guía paso a paso y Cheat Sheet)](docs/MANUAL_DE_USO.md)**
* ⚙️ **[Guía de Configuración para Agentes (Claude, Cursor, Antigravity, Windsurf, Copilot)](docs/CONFIGURACION_AGENTES.md)**

---

## 🚀 ¿Por dónde empezar? (La Skill Iniciadora)

Al abrir cualquier proyecto o repositorio nuevo, ejecuta un solo comando:

```text
/iniciar-toolkit
```

Esta skill inspecciona el repositorio en 2 segundos:
* Detecta el stack de frontend (Angular, React, Vue, Next.js, PrimeNG, Tailwind).
* Detecta el stack de backend (Django, FastAPI, NestJS, Express).
* Configura la identidad del desarrollador desde Git y ramas activas.
* Genera el archivo de contexto `toolkit.config.json`.
* Prepara las carpetas de documentación viva y activa la convivencia armónica entre todas las skills.

---

## 📦 Cómo instalar este Toolkit (sin rutas anidadas)

> [!IMPORTANT]
> Este repositorio contiene internamente `.claude/skills/`. **Nunca** lo agregues como submódulo directamente en `.claude/skills` (produciría `.claude/skills/.claude/skills/`). Usa el instalador oficial [`scripts/install.mjs`](scripts/install.mjs) que copia cada skill directamente a la ruta que espera tu agente.

### Opción 1: CLI Global Contextual (`autopilot` / `das`) — ¡Sin rutas largas!
Clona este repositorio **una sola vez** y enlázalo con `npm link`. A partir de ahí, puedes ejecutar `autopilot` (o `das`) desde **cualquier carpeta o proyecto** de tu PC y detectará automáticamente tanto dónde vive el toolkit como en qué proyecto estás parado:

```bash
git clone --recurse-submodules https://github.com/Eduardo-Sebastian-Paipay-Vega/developer-autopilot-skills.git ~/tools/developer-autopilot-skills
cd ~/tools/developer-autopilot-skills
npm link

# Ya desde CUALQUIER proyecto en tu terminal (soporta español e inglés):
autopilot donde                 # (where)       Verifica rutas detectadas automáticamente
autopilot actualizar-global     # (sync-global) Actualiza Claude + Antigravity + Codex + Cloudflare
autopilot actualizar            # (sync)        Instala/actualiza el proyecto actual (Claude + Codex + Cursor)
autopilot iniciar               # (init)        Detecta stack/UI/BD y crea toolkit.config.json en el proyecto actual
autopilot escanear --strict     # (scan)        Escaneo anti-mock en el proyecto actual
autopilot cambio metricas       # (chg metrics) Métricas SIGCS del registro de cambios del proyecto actual
autopilot externas --check      # (external)    Verifica si hay nueva versión de Cloudflare Skills
autopilot nueva-skill mi-skill "Descripción clara de qué resuelve."
autopilot verificar             # (verify)      Corre todas las pruebas automatizadas del toolkit
```

### Opción 2: Submódulo aislado por Proyecto (Equipos)
Monta el repositorio en `.developer-autopilot/` y ejecuta el instalador hacia tu proyecto:

```bash
git submodule add https://github.com/Eduardo-Sebastian-Paipay-Vega/developer-autopilot-skills.git .developer-autopilot
node .developer-autopilot/scripts/install.mjs --target claude-project
# Otros targets: --target cursor | --target windsurf | --target cline
```

Para actualizar en cualquier momento:
```bash
git submodule update --remote --merge .developer-autopilot
node .developer-autopilot/scripts/install.mjs --target claude-project
```

### Opción 3: Verificación automatizada del repositorio
```bash
node tests/verify-toolkit.mjs
```
Valida frontmatter de las 26 skills, referencias internas, sintaxis JS/Python, archivos JSON, validadores MDES y `--dry-run` del instalador.

---

## 💬 Prompts Rápidos de Arranque (Copia y Pega)

Consulta el **[Manual de Uso Completo](docs/MANUAL_DE_USO.md#9-prompts-maestros-de-activación-y-actualización-universal-vs-equipo-cerrado)** para ver los 4 prompts detallados con sus instrucciones de actualización. Aquí tienes los dos de arranque rápido:

<details>
<summary><b>🔹 Caso 1: Modo Universal (Proyectos Propios / Freelance / Prototipos)</b></summary>

```text
Actúa como Senior Fullstack Architect. Vamos a trabajar en este proyecto utilizando el toolkit de automatización ubicado en .claude/skills/.
Por favor ejecuta /iniciar-toolkit para inspeccionar el repositorio, detectar el stack tecnológico (frontend, backend, base de datos y ramas de Git) y generar el archivo toolkit.config.json.
Una vez generado el contexto, muestra un resumen conciso del entorno detectado y las skills recomendadas para comenzar a construir funcionalidades con arquitectura limpia.
```
</details>

<details>
<summary><b>🔒 Caso 2: Modo Equipo Cerrado (Squads / Empresas / Sistemas Institucionales)</b></summary>

```text
Actúa como Tech Lead y Senior Software Engineer asignado a este proyecto de equipo. Tu objetivo es ejecutar tareas respetando estrictamente los contratos, roles y delimitaciones del proyecto:

1. PASO 1 (Contexto de Infraestructura): Ejecuta /iniciar-toolkit para asegurar que toolkit.config.json refleje las rutas exactas del frontend, backend y documentación del repositorio.
2. PASO 2 (Contrato Canónico e Información Primaria): Lee como FUENTE ÚNICA DE VERDAD el archivo maestro de planeación (docs/planeacion/plan-maestro.md o docs/planeacion/plan.md) y AGENTS.md. Si aún no existe el plan maestro, ejecútalo con /crear-plan-maestro.
3. PASO 3 (Límites Inquebrantables y Anti-Alucinación):
   - PROHIBIDO inventar roles o permisos fuera del catálogo oficial (rol_usuario_enum y permisos_core).
   - PROHIBIDO implementar funcionalidades marcadas como Out-of-Scope (ej. pasarelas de pago no aplicables, cobros comerciales o hardware propietario).
   - RESPETA el aislamiento multi-tenant obligatorio (withTenant), el sobre canónico HTTP (success, data, error) y el diseño protegido (landing-design-guardian).
   - Si falta información crítica de negocio, DETENTE y pregunta antes de asumir o programar.

Confirma que has asimilado estas reglas antes de comenzar a editar código.
```
</details>

---

## 🧭 Catálogo Maestro de Skills (39 Skills por Funcionalidad)

Despliega cada pestaña para ver los comandos, propósito y enlace directo a cada funcionalidad:

<details open>
<summary><b>1. 🚀 Orquestación y Setup (1 skill)</b></summary>

| Comando | Descripción |
| :--- | :--- |
| **`/iniciar-toolkit`** | Arrancador automático: detecta el stack técnico (framework + librería UI real sin asumir PrimeNG), genera `toolkit.config.json` y sincroniza las demás skills. |

</details>

<details>
<summary><b>2. 💻 Frontend y Experiencia de Usuario — UI/UX (7 skills)</b></summary>

| Comando | Descripción |
| :--- | :--- |
| **`/frontend-standards`** | Estándares de arquitectura frontend, componentes reactivos, validación y manejo de errores; se adapta al framework y librería UI real del proyecto. |
| **`/frontend-review`** | Auditoría y corrección de componentes: rendimiento, estado reactivo, A11y, formularios y desacoplamiento REST. |
| **`/enterprise-sidebar`** | Diseña, reorganiza e implementa sidebars empresariales (`260px`/`68px` con Flyout/Drawer móvil, máx. 2 niveles, RBAC recursivo, WCAG 2.2 AA y `Ctrl+B`) heredando el diseño y librería UI del proyecto. |
| **`/responsividad`** | Adaptación móvil (`<768px`) con preservación pixel-perfect de escritorio y prevención del bug `flex-wrap`. |
| **`/mejorar-vista-fija`** | Layout Flexbox para tablas con sticky header, filtros anclados y scroll vertical interno sin desbordar la página. |
| **`/tabla-orden-dinamico`** | Reordenamiento de columnas por usuario, anchos redimensionables y persistencia segura de preferencias. |
| **`/resaltar-fila-abierta`** | Feedback visual de fila activa al abrir/cerrar diálogos modales para mantener el contexto del usuario. |

</details>

<details>
<summary><b>3. 🎬 Identidad Visual, Rutas, SEO, Optimización Landing, Motion & Pantallas (6 skills interoperables)</b></summary>

| Comando | Descripción |
| :--- | :--- |
| **`/design-tokens-source`** | **Fuente Única de Identidad Visual:** crea, extrae, sincroniza con landing, edita y audita tokens de marca, neutros, HSL (`shadcn/ui`), tipografía, sidebar y MDES con contraste **WCAG 2.2 AA** real (`tokens-cli.mjs`). |
| **`/screen-spec-architect`** | **Gestor Frontend SDD (#1):** genera propuestas y especificaciones completas de pantalla (`SCR-XXX`) agrupadas por módulo a partir de `routes-map.json`, `RF`, `CU` y RBAC (`docs/frontend/modulos/<modulo>.md`) listas para desarrollo Frontend-First (`screens-cli.mjs`). |
| **`/screen-designer-sdd`** | **Gestor Frontend SDD (#2 — UI-STD-001):** diseña cada pantalla en 3 niveles (`00_relacional.md`, `#frontend` → `01_frontend.md`, `#backend`, `#integraciones`) con componentes `CMP-XXX` alineados a la librería UI real (`PrimeReact`/`shadcn`/`PrimeNG`/`MUI`/`Vuetify`), métricas Base-8/WCAG/Nielsen y verificación documental (`screen-designer-cli.mjs`). |
| **`/screen-builder-sdd`** | **Gestor Frontend SDD (#3 — Constructor Multi-Agente):** programa las pantallas reales Frontend-First a partir de `00_relacional.md` + `01_frontend.md`, respetando `design-tokens.json` (cero hex), la librería UI real, 5 estados UI, WCAG 2.2 AA y adaptadores DTO listos para backend (`screen-builder-cli.mjs`). |
| **`/routes-architect`** | **Fuente Única de Rutas, Endpoints y Errores:** planea desde RFs/Plan Maestro, extrae del código (Next.js/Angular/Vue + Express/NestJS/FastAPI/Django + WS), genera `CATALOGO_RUTAS.md` con Mermaid y audita ambigüedades OpenAPI, RBAC y rutas de error (`routes-cli.mjs`). |
| **`/busqueda`** | **Estándar Técnico Integral de SEO & AI Search (GEO):** absorbe `routes-map.json`, `design-tokens.json` y `scope.json` para configurar/auditar metadatos, `canonical`, `robots.txt`, `sitemap.xml`, `JSON-LD`, `manifest.webmanifest`, aislamiento público/privado, madurez `L0–L3`, sonda Soft-404 y puntuación 0–100 (`seo-cli.mjs`). |
| **`/landing-page-optimization-engineering`** | **Ingeniería de Optimización de Landing Pages (`F0–F10` + `GATE 1`):** presupuestos `strict`/`balanced`/`flexible`, auditoría de activos/imágenes/fuentes/scripts, Árbol KPI, CRO, puente directo con `/busqueda` (SEO), comparativa antes/después y `lighthouserc.json` (`landing-opt-cli.mjs`). |
| **`/motion-design-engineer`** | **MDES:** Ingeniería de animaciones, ilustraciones vectoriales y escenas (`SVG + CSS + WAAPI`) sin GIF ni Lottie de pago, con niveles M1–M4, tokens `--motion-*`, validadores CLI y accesibilidad. |
| **`/system-state-screens`** | Genera y cablea las **15 pantallas de estado y error** (Full-page Loader, Skeleton, Empty States ×3, Success, 2.º plano, HTTP `400/401/403/404/429/500/502/503/504`, Offline y Force Update) con rutas, interceptores HTTP, Error Boundaries y puente opcional con MDES. |

</details>

<details>
<summary><b>4. 🎨 Landing Design Guardian — Diseño Visual y Sitios Públicos (7 skills)</b></summary>

| Comando | Descripción |
| :--- | :--- |
| **`/landing-uniformizar`** | Orquestador completo de diseño visual: recopila tokens, audita páginas públicas, aplica estilos y verifica. |
| **`/landing-recopilar`** | Inspección y captura de tokens de diseño computados (colores, tipografía, espaciado) con Playwright. |
| **`/landing-auditar`** | Clasifica rutas públicas y detecta discrepancias contra el diseño de referencia. |
| **`/landing-aplicar`** | Aplica la identidad visual exclusivamente a rutas autorizadas respetando la línea base. |
| **`/landing-verificar`** | Comprobación de regresiones visuales y estados interactivos con evidencias gráficas. |
| **`/landing-actualizar`** | Versiona y actualiza la fuente de verdad del diseño tras cambios aprobados. |
| **`/landing-design-guardian`** | Reglas maestras de contención para proteger el sistema privado contra cambios de estilo del landing. |

</details>

<details>
<summary><b>5. 🗄️ Backend, Bases de Datos e Integridad Anti-Mock (4 skills)</b></summary>

| Comando | Descripción |
| :--- | :--- |
| **`/db-guardian`** | **Guardián Activo de BD:** registra automáticamente cada cambio de esquema (`DB-XXXX`), mantiene `docs/bd/DICCIONARIO_BD.md` con **diagrama ER Mermaid** y matriz de relaciones FK, y audita drift, operaciones destructivas (`DROP`/`TRUNCATE`), FKs sin índice y RLS/PII (`db-guardian-cli.mjs`). |
| **`/mock-free-audit`** | Auditoría anti-mock e implementador/verificador de backend real (`MK-001`–`MK-015`, scanner CLI `scan-mocks.mjs --strict`, CRUD round-trip y Chaos Test con backend apagado). |
| **`/support-db`** | Inspección viva de modelos ORM (`models.py`, entidades), tipos de datos, relaciones FK/M2M y enums. |
| **`/diccionario-datos`** | Extrae y documenta tablas y campos directamente desde comentarios del ORM y PostgreSQL a Markdown y Word. |

</details>

<details>
<summary><b>6. 📝 Documentación Viva, Arquitectura y Gobierno de Cambios (6 skills)</b></summary>

| Comando | Descripción |
| :--- | :--- |
| **`/repo-playbook`** | **Engineering Repository Playbook (Vibe Coding Seguro):** reconoce repos ajenos/heredados en modo solo lectura (`F0–F7`) y genera `PROJECT_PLAYBOOK.md` (20 bloques + `CONFIRMADO`/`INFERIDO`), `AGENTS.md` (zonas protegidas + contrato de modificación) y `docs/engineering/baseline.json` + ADRs (`playbook-cli.mjs`). |
| :--- | :--- |
| **`/change-governance`** | **SIGCS (Regla obligatoria en cambios C2–C4):** registro trazable `CHG-XXXX` en 15 dimensiones, métricas reales (`change-registry.mjs`), `CHANGELOG_INTERNO.md`, ramas/commits `tipo(CHG-XXXX)` y plantilla de PR. |
| **`/crear-plan-maestro`** | Genera el Plan Maestro de Arquitectura y Dominio (Información Primaria): RFs, Casos de Uso, delimitaciones Out-of-Scope y auditoría E2E. |
| **`/actualizar-contexto`** | Analiza `git diff` al final de la sesión y actualiza la arquitectura viva (`docs/arquitectura`) sin perder historial. |
| **`/crear-guia-tecnica`** | Genera especificaciones técnicas de módulos para soporte y desarrollo con diagramas de flujo Mermaid. |
| **`/crear-manual-usuario`** | Redacta manuales en lenguaje de usuario final y los convierte a Word (`.docx`) mediante conversor integrado. |

</details>

<details>
<summary><b>7. ⚙️ Git, DevOps, Cloudflare y Reportes de Avance (5 skills)</b></summary>

| Comando | Descripción |
| :--- | :--- |
| **`/cl-flare`** | **Orquestador Multi-Agente Cloudflare (`#crear`, `#subida`, `#actualización`):** coordina las 22 skills oficiales de Cloudflare con 5 subagentes de evaluación (`SELECCIONADA/DESCARTADA`), Integrador, Plan Maestro, Ejecutores, Verificador y CLI `cl-flare-cli.mjs`. |
| **`/resolver-conflicto-merge`** | Resolución determinista de conflictos Git en CLI con verificación de hunks, grep de imports y tests. |
| **`/reporte-semanal-resumen`** | Extrae tus commits de Git de la semana y redacta el informe de avance en lenguaje de gerencia. |
| **`/diagnostico-staging`** | Diagnóstico en Google Cloud Platform: Cloud Run, Cloud SQL, sincronización de Jobs de migración y logs. |
| **`/update-main-staging`** | Pipeline completo de despliegue: validación local, commits convencionales, Cloud Build, migraciones y smoke tests. |

</details>

<details>
<summary><b>8. ☁️ Skills Externas Oficiales — Read-Only (Cloudflare · 22 skills)</b></summary>

Integradas como **submódulo oficial inmutable** en `external/cloudflare-skills` (fuente: [`cloudflare/skills`](https://github.com/cloudflare/skills), solo lectura — nadie las modifica manualmente).

* **Comprobar si hay nueva versión oficial (sin modificar nada):**
  ```bash
  node scripts/sync-external.mjs --check
  ```
* **Actualizar a la última versión oficial (informa commit SHA y fecha):**
  ```bash
  node scripts/sync-external.mjs
  ```
* **Instalar junto con el toolkit principal:**
  ```bash
  node scripts/install.mjs --target claude-project --include-external
  ```

Incluye las 22 skills oficiales de Cloudflare: `cloudflare`, `workers-best-practices`, `workers-development`, `workers-profiling`, `agents-sdk`, `durable-objects`, `wrangler`, `web-perf`, `cloudflare-one`, `cloudflare-one-migrations`, `turnstile-spin`, `nextjs-on-cloudflare`, `frameworks-on-cloudflare`, `cloudflare-app-bootstrap`, `cloudflare-email-service`, `gateway-workers`, `cf-cli`, `basin`, `k2`, `sandbox-stable`, `sandbox-next` y `sandbox-migrate-to-next`.

</details>

---

## 🛠️ Estructura del Repositorio

```text
developer-autopilot-skills/
├── .claude/
│   ├── landing-design/            # Configuración de scope y evidencias visuales
│   └── skills/                    # Directorio unificado de las 39 skills
│       ├── iniciar-toolkit/
│       ├── motion-design-engineer/
│       ├── system-state-screens/
│       ├── crear-plan-maestro/
│       ├── frontend-standards/
│       ├── resolver-conflicto-merge/
│       ├── landing-design-guardian/
│       └── ...
├── docs/
│   ├── MANUAL_DE_USO.md           # Manual por pestañas de funcionalidad y prompts maestros
│   └── CONFIGURACION_AGENTES.md   # Setup para Claude, Cursor, Antigravity, Windsurf, Copilot
├── toolkit.config.template.json   # Plantilla de configuración agnóstica
└── README.md                      # Este documento
```

---

## 📄 Licencia

MIT License — Creado y mantenido por **Eduardo Sebastián Paipay Vega**.  
Úsalo libremente en tus proyectos personales, profesionales y empresariales.
