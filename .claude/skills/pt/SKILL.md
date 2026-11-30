---
name: pt
description: Traductor Táctico de Prompts, Enrutador de Skills y Generador Rápido de Planes SDD (Spec Kit / OpenSpec) sin alucinaciones. Convierte cualquier instrucción breve (`/pt <lo que quiero>`) en un prompt de ingeniería de 12 parámetros, un plan SDD verificable (`#plan`), una propuesta de nueva skill anti-solapamiento (`#skill`) o un prompt exportable (`#prompt`), anclado al contexto real del repositorio y a las skills existentes del toolkit.
---

# ⚡ `/pt` — Prompt Tactical, Skill Router & SDD Accelerator

> **Principio rector:** Nunca improvisar ni inventar skills, rutas o tablas. Primero leer el contexto mecánico real del repositorio (`autopilot pt contexto`), luego enrutar a las skills existentes del toolkit y reutilizar las plantillas oficiales read-only de `external/spec-kit` (Greenfield) y `external/openspec` (Brownfield).

---

## 1. Activación y 4 Modos Rápidos

El usuario invoca `/pt` seguido de su intención en lenguaje natural y (opcionalmente) un hashtag de modo:

| Invocación | Modo | Qué entrega |
| :--- | :--- | :--- |
| `/pt <tarea>` | **`#ejecutar`** *(default)* | Contexto real detectado + cadena mínima exacta de skills del toolkit + plan `Explore → Plan → Code → Verify → Commit` listo para ejecutar. |
| `/pt #plan <feature o cambio>` | **`#plan`** *(SDD rápido)* | Detecta automáticamente **Greenfield** (`external/spec-kit/templates/`) o **Brownfield** (`external/openspec/schemas/spec-driven/templates/`) y genera `spec/proposal + plan + tasks.md` atómicas y verificables. |
| `/pt #skill <capacidad deseada>` | **`#skill`** *(Fábrica Anti-Chatarra)* | Audita primero las skills existentes para evitar solapamientos. Si realmente es nueva, diseña su arquitectura completa alineada a `verify-toolkit.mjs` y `autopilot.mjs`. |
| `/pt #prompt <tarea>` | **`#prompt`** *(Exportable)* | Empaqueta un prompt profesional de **12 parámetros** en bloque de código listo para copiar y pegar en Claude Code, Codex, Cursor o Antigravity. |

---

## 2. Paso 0 Obligatorio (Cero Alucinaciones)

Antes de responder o proponer cualquier plan/prompt, ejecuta el escáner determinista del CLI:

```bash
autopilot pt contexto --json
# (o directo: node <toolkit>/.claude/skills/pt/scripts/pt-cli.mjs context --json)
```

Este comando devuelve en <1 segundo (en modo solo lectura):
1. **Contexto real del proyecto:** `toolkit.config.json`, `PROJECT_PLAYBOOK.md`, `AGENTS.md`, `docs/rutas/routes-map.json`, `docs/diseno/design-tokens.json`, `docs/bd/DICCIONARIO_BD.md`, y si el repo es **Greenfield** o **Brownfield**.
2. **Catálogo real verificado de skills instaladas:** solo las carpetas válidas con `SKILL.md` en `.claude/skills/` y `external/cloudflare-skills/skills/`.
3. **Plantillas SDD externas disponibles:** rutas reales de `external/spec-kit/templates/` y `external/openspec/schemas/spec-driven/templates/`.

---

## 3. Reglas Anti-Alucinación y Anti-Chatarra (Obligatorias)

1. **Cero skills inventadas:** Prohibido citar una `/skill` que no aparezca en la salida de `autopilot pt contexto`.
2. **Cero rutas/tablas inventadas:** Todo archivo, endpoint o tabla citado en el prompt/plan debe etiquetarse como `CONFIRMADO` (existe en disco/artefactos) o `POR DEFINIR`.
3. **Respetar el flujo natural por dominio:**
   - **Repo ajeno/heredado sin playbook:** arrancar SIEMPRE con `/repo-playbook` antes de editar código.
   - **Proyecto nuevo sin contexto:** arrancar con `/iniciar-toolkit` → `/crear-plan-maestro`.
   - **Rutas/API/WS:** `/routes-architect`.
   - **Base de datos / ORM / migraciones:** `/db-guardian` *(apoyo: `/support-db`, `/diccionario-datos`)*.
   - **Frontend SDD / pantallas:** `/design-tokens-source` → `/screen-spec-architect` → `/screen-designer-sdd` → `/screen-builder-sdd` → `/system-state-screens`.
   - **Sitio público / Landing / SEO / CWV:** `/landing-design-guardian` → `/busqueda` → `/landing-page-optimization-engineering`.
   - **Cloudflare:** `/cl-flare` (que selecciona entre las 24 skills externas de Cloudflare).
   - **Cierre obligatorio (cambios C2–C4):** `/mock-free-audit` → `/change-governance` → `/actualizar-contexto`.
4. **Guardrail Anti-Chatarra en `#skill`:** Si la capacidad solicitada ya está cubierta ≥60% por una skill Core existente, **detente y propón extenderla** en lugar de crear una skill redundante.

---

## 4. Estructura del Prompt de 12 Parámetros y Plantillas SDD

Lee la referencia completa antes de redactar prompts complejos o planes SDD:
- `references/prompt-12-params-and-sdd.md`

Resumen de los **12 parámetros** exigidos en `#prompt` y `#ejecutar`:
`ROLE` · `OBJECTIVE` · `CONTEXT` · `SCOPE` · `CONSTRAINTS` · `ARCHITECTURE` · `WORKFLOW` (`Explore → Plan → Code → Verify → Commit`) · `TOOLS` · `EVIDENCE` · `VALIDATION` · `ACCEPTANCE` · `DELIVERABLES`.

---

## 5. Comandos CLI (`autopilot pt`)

```bash
autopilot pt contexto [--json]           # Escanea proyecto + catálogo real de skills + plantillas SDD
autopilot pt plantillas                  # Lista las plantillas read-only de external/spec-kit y external/openspec
autopilot pt verificar <archivo.md> [--strict]  # Audita que un prompt o plan cumpla 12 parámetros y no invente skills
```
