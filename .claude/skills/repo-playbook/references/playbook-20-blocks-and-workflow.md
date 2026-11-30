# Referencia: Los 20 Bloques del Playbook y Flujo de Modificación (Fases 0–9)

## 1. Los 20 Bloques Canónicos de `PROJECT_PLAYBOOK.md`

| Bloque | Título | Qué debe demostrar con evidencia real |
| :---: | :--- | :--- |
| **00** | Control Documental | Identificación (repo, rama, commit, fecha) y convención `CONFIRMADO / INFERIDO / NO IDENTIFICADO / PENDIENTE / OBSOLETO`. |
| **01** | Identidad y Alcance | Problema, usuarios, dominio de negocio, entidades, mapa funcional y límites Out-of-Scope. |
| **02** | Inventario Tecnológico | Stack real con versiones verificadas en manifiestos (`package.json`, `requirements.txt`, `pyproject.toml`, `pom.xml`, `composer.json`), dependencias críticas/obsoletas y restricciones. |
| **03** | Arquitectura de Software | Patrón real implementado (no el del README), capas, dirección de dependencias y diagrama Mermaid real. |
| **04** | Estructura del Repositorio | Tabla de directorios (`¿Modificar?` / restricciones) y mapa de archivos críticos (entry points, configs, middlewares, auth). |
| **05** | Arquitectura Modular | Catálogo de módulos, contrato de creación de nuevos módulos, reglas de modularidad y matriz de dependencias (sin ciclos). |
| **06** | Flujos de Ejecución | Arranque general, operación CRUD completa E2E y flujos críticos (auth, escritura, documentos, integraciones). |
| **07** | Base de Datos | Motor, ORM, tablas, relaciones ER (`docs/bd/DICCIONARIO_BD.md`), propiedad de datos por módulo, migraciones e integridad/RLS. |
| **08** | Contratos de Comunicación | API REST (`docs/arquitectura/CATALOGO_RUTAS.md`), contratos internos/eventos e integraciones externas (cero credenciales). |
| **09** | Frontend y Sistema de Diseño | Rutas, layouts, estado, librería UI real, design tokens (`docs/diseno/DESIGN_TOKENS.md`) y reglas de modificación visual. |
| **10** | Seguridad y Control de Acceso | Diferenciar autenticación vs autorización, roles/permisos, protección de endpoints, gestión de secretos y auditoría. |
| **11** | Infraestructura y Despliegue | Entornos (local/dev/staging/prod), variables, almacenamiento, CDN, CI/CD, logs, backups y reversión. |
| **12** | Estándares de Desarrollo | Convenciones existentes del repo, principios aplicados realmente y reglas de calidad (no sobre-abstraer). |
| **13** | Zonas Protegidas y Restricciones | Archivos sensibles, **Matriz de Permisos de Modificación** y elementos que no deben modificarse sin autorización. |
| **14** | Testing y Línea Base | Estrategia de pruebas, **comandos reales verificados** y registro de línea base (`docs/engineering/baseline.json`). |
| **15** | Flujo Estándar de Modificación | Fases 0 a 9 obligatorias para cualquier cambio de código. |
| **16** | Deuda Técnica y Riesgos | Registro trazable `DT-001..N` (problema, impacto, prioridad, evidencia, estado) sin corregir automáticamente en auditoría. |
| **17** | Decisiones Arquitectónicas (ADR) | Índice de `docs/engineering/adr/ADR-XXX.md` separando decisiones históricas de propuestas nuevas. |
| **18** | Criterios de Finalización | Checklist de los 15 criterios que validan el Playbook. |
| **19** | Preguntas Pendientes | Tabla `P-001..N` con toda incógnita no verificable (prohibido rellenar con suposiciones). |
| **20** | Principio Final | El código existente es la fuente de verdad de su implementación: comprender → diseñar → implementar → validar. |

---

## 2. Flujo Estándar de Modificación de Código (Fases 0–9)

| Fase | Nombre | Salida obligatoria |
| :---: | :--- | :--- |
| **0** | Recepción y delimitación | Requerimiento delimitado, alcance y criterios de aceptación |
| **1** | Auditoría del repositorio | Informe técnico con evidencias (archivos, contratos, BD, tests) |
| **2** | Análisis de impacto | Mapa de impacto (FE + BE + BD + dependencias + archivos intocables) |
| **3** | Diseño de solución | Plan técnico (estrategia, contratos, errores, plan de pruebas) |
| **4** | Autorización | Plan aprobado explícitamente antes de editar código |
| **5** | Implementación | Cambio mínimo dentro del alcance aprobado, respetando convenciones |
| **6** | Validación | Pruebas afectadas, regresión, build y seguridad verificados |
| **7** | Revisión del cambio | `git diff` auditado, cero secretos, cero código duplicado |
| **8** | Documentación y cierre | Playbook/ADR/deuda técnica actualizados + limitaciones |
| **9** | Integración | Commit, push, merge o despliegue solo con autorización explícita |

---

## 3. Mapa de Roles Documentales (Sin Solapamientos)

| Documento | Pregunta que responde |
| :--- | :--- |
| `README.md` | ¿Qué es el proyecto y cómo arranco? |
| `PROJECT_PLAYBOOK.md` | ¿Cómo está diseñado y cómo funciona realmente? |
| `AGENTS.md` | ¿Qué reglas obligatorias debo cumplir al trabajar (Vibe Coding seguro)? |
| `docs/arquitectura/CATALOGO_RUTAS.md` | ¿Qué rutas FE, endpoints API, WS y errores existen? (`/routes-architect`) |
| `docs/bd/DICCIONARIO_BD.md` | ¿Cómo se organizan y relacionan los datos? (`/db-guardian`) |
| `docs/engineering/adr/ADR-XXX.md` | ¿Por qué se tomaron determinadas decisiones arquitectónicas? |
| `docs/CHANGELOG_INTERNO.md` | ¿Qué cambios grandes (`CHG-XXXX`) se aprobaron y aplicaron? (`/change-governance`) |
