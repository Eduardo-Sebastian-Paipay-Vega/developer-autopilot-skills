#!/usr/bin/env node
/**
 * pt — Prompt Tactical, Skill Router & SDD Accelerator CLI (0 dependencias)
 *
 * Subcomandos (español o inglés):
 *   context   | contexto    [--dir <ruta>] [--json]              Escanea el proyecto, catálogo real de skills y plantillas SDD
 *   templates | plantillas  [--json]                             Lista plantillas oficiales read-only de spec-kit y openspec
 *   verify    | verificar   <archivo.md> [--strict] [--json]     Audita un prompt (12 parámetros) y verifica que no invente skills
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOOLKIT_ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const OWN_SKILLS_DIR = path.join(TOOLKIT_ROOT, '.claude', 'skills');
const EXTERNAL_SOURCES_FILE = path.join(TOOLKIT_ROOT, 'external', 'sources.json');

const REQUIRED_12_PARAMS = [
  'ROLE',
  'OBJECTIVE',
  'CONTEXT',
  'SCOPE',
  'CONSTRAINTS',
  'ARCHITECTURE',
  'WORKFLOW',
  'TOOLS',
  'EVIDENCE',
  'VALIDATION',
  'ACCEPTANCE',
  'DELIVERABLES',
];

function parseArgs(argv) {
  const opts = { cmd: '', positional: [], dir: process.cwd(), json: false, strict: false };
  const raw = argv.slice(2);
  if (raw.length > 0 && !raw[0].startsWith('-')) {
    opts.cmd = raw.shift().toLowerCase();
  }
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i];
    if (a === '--dir' && raw[i + 1]) opts.dir = path.resolve(raw[++i]);
    else if (a === '--json') opts.json = true;
    else if (a === '--strict') opts.strict = true;
    else if (a === '-h' || a === '--help') opts.cmd = 'help';
    else if (!a.startsWith('-')) opts.positional.push(a);
  }
  return opts;
}

function listSkillsIn(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'SKILL.md')))
    .map((e) => e.name)
    .sort();
}

function listFilesRecursive(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listFilesRecursive(full, baseDir));
    else if (/\.(md|mdc|json|ya?ml)$/i.test(e.name)) {
      out.push(path.relative(baseDir, full).replace(/\\/g, '/'));
    }
  }
  return out.sort();
}

function loadToolkitCatalog() {
  const ownSkills = listSkillsIn(OWN_SKILLS_DIR);
  const externalSkills = [];
  const templateSources = [];

  if (fs.existsSync(EXTERNAL_SOURCES_FILE)) {
    const manifest = JSON.parse(fs.readFileSync(EXTERNAL_SOURCES_FILE, 'utf8'));
    for (const src of manifest.sources || []) {
      const kind = src.kind || 'skills';
      if (kind === 'skills') {
        const extDir = path.join(TOOLKIT_ROOT, src.path, src.skillsSubdir || 'skills');
        for (const s of listSkillsIn(extDir)) {
          externalSkills.push({ name: s, source: src.id });
        }
      } else if (kind === 'templates') {
        const tplDir = path.join(TOOLKIT_ROOT, src.path, src.templatesSubdir || '');
        templateSources.push({
          id: src.id,
          name: src.name,
          path: path.join(src.path, src.templatesSubdir || '').replace(/\\/g, '/'),
          available: fs.existsSync(tplDir),
          files: listFilesRecursive(tplDir),
        });
      }
    }
  }

  return { ownSkills, externalSkills, templateSources };
}

function inspectProject(targetDir) {
  const check = (rel) => fs.existsSync(path.join(targetDir, rel));
  const artifacts = {
    toolkitConfig: check('toolkit.config.json'),
    projectPlaybook: check('PROJECT_PLAYBOOK.md'),
    agentsMd: check('AGENTS.md'),
    planMaestro: check('docs/planeacion/plan-maestro.md') || check('docs/planeacion/plan.md'),
    routesMap: check('docs/rutas/routes-map.json'),
    designTokens: check('docs/diseno/design-tokens.json'),
    dbDictionary: check('docs/bd/DICCIONARIO_BD.md'),
    changeRegistry: check('docs/cambios/change-registry.json'),
    gitRepo: check('.git'),
  };

  const hasCodeDirs = ['src', 'app', 'apps', 'packages', 'backend', 'frontend', 'services'].some(check);
  const hasManifest = ['package.json', 'pyproject.toml', 'requirements.txt', 'go.mod', 'Cargo.toml', 'pom.xml'].some(check);
  const repoMode = hasCodeDirs || hasManifest ? 'brownfield' : 'greenfield';

  const recommendedTemplateSource = repoMode === 'brownfield' ? 'openspec' : 'spec-kit';
  const recommendedEntrySkills = [];
  if (repoMode === 'brownfield' && !artifacts.projectPlaybook) recommendedEntrySkills.push('repo-playbook');
  if (!artifacts.toolkitConfig) recommendedEntrySkills.push('iniciar-toolkit');
  if (!artifacts.planMaestro && repoMode === 'greenfield') recommendedEntrySkills.push('crear-plan-maestro');

  return {
    targetDir,
    repoMode,
    recommendedTemplateSource,
    recommendedEntrySkills,
    artifacts,
  };
}

function cmdContext(opts) {
  const project = inspectProject(opts.dir);
  const catalog = loadToolkitCatalog();
  const payload = {
    project,
    toolkit: {
      ownSkillsCount: catalog.ownSkills.length,
      externalSkillsCount: catalog.externalSkills.length,
      totalSkillsCount: catalog.ownSkills.length + catalog.externalSkills.length,
      ownSkills: catalog.ownSkills,
      externalSkills: catalog.externalSkills.map((s) => s.name),
      templateSources: catalog.templateSources,
    },
  };

  if (opts.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`⚡ /pt Context Pack — ${project.targetDir}`);
  console.log(`  Modo detectado:     ${project.repoMode.toUpperCase()} (plantillas recomendadas: ${project.recommendedTemplateSource})`);
  console.log(`  Skills disponibles: ${payload.toolkit.ownSkillsCount} propias + ${payload.toolkit.externalSkillsCount} externas = ${payload.toolkit.totalSkillsCount}`);
  console.log(`  Artefactos clave:`);
  for (const [k, v] of Object.entries(project.artifacts)) {
    console.log(`    - ${k}: ${v ? 'CONFIRMADO' : 'NO EXISTE'}`);
  }
  if (project.recommendedEntrySkills.length > 0) {
    console.log(`  Sugerencia previa:  ${project.recommendedEntrySkills.map((s) => '/' + s).join(' -> ')}`);
  }
}

function cmdTemplates(opts) {
  const catalog = loadToolkitCatalog();
  if (opts.json) {
    console.log(JSON.stringify(catalog.templateSources, null, 2));
    return;
  }
  console.log('📚 Plantillas SDD Externas Oficiales (Read-Only):');
  for (const src of catalog.templateSources) {
    console.log(`\n  [${src.id}] ${src.name} (${src.path}) — ${src.available ? src.files.length + ' archivos' : 'NO INICIALIZADO'}`);
    for (const f of src.files) console.log(`    - ${f}`);
  }
}

function cmdVerify(opts) {
  const targetFile = opts.positional[0];
  if (!targetFile) {
    console.error('❌ Debes indicar un archivo Markdown a verificar: autopilot pt verificar <archivo.md> [--strict]');
    process.exit(2);
  }
  const absFile = path.resolve(opts.dir, targetFile);
  if (!fs.existsSync(absFile)) {
    console.error(`❌ No existe el archivo: ${absFile}`);
    process.exit(2);
  }

  const content = fs.readFileSync(absFile, 'utf8');
  const catalog = loadToolkitCatalog();
  const validSkills = new Set([...catalog.ownSkills, ...catalog.externalSkills.map((s) => s.name)]);

  const missingParams = [];
  for (const param of REQUIRED_12_PARAMS) {
    const re = new RegExp(`(^|\\n)\\s*(#{1,4}\\s*|\\*\\*|\\-\\s*\\*\\*)?${param}(\\*\\*)?\\s*[:\\-\\n]`, 'i');
    if (!re.test(content)) missingParams.push(param);
  }

  // Verificar skills citadas explícitamente con sintaxis `skill:/nombre` o `SKILLS: /a, /b` o `` `/nombre` `` cuando parece skill
  const unknownSkills = [];
  const explicitSkillRegex = /(?:^|[\s,(])`\/([a-z][a-z0-9-]{1,45})`/g;
  const routeLike = new Set(['api', 'login', 'logout', 'home', 'inicio', 'admin', 'dashboard', 'health', 'metrics', 'docs', 'assets', 'static', 'public', 'app', 'src', 'v1', 'v2']);
  let m;
  while ((m = explicitSkillRegex.exec(content)) !== null) {
    const candidate = m[1];
    if (routeLike.has(candidate)) continue;
    if (!validSkills.has(candidate) && candidate.includes('-')) {
      unknownSkills.push(candidate);
    }
  }

  const secretPatterns = [
    /AKIA[0-9A-Z]{16}/,
    /sk-[a-zA-Z0-9]{20,}/,
    /ghp_[a-zA-Z0-9]{20,}/,
    /-----BEGIN (RSA |EC )?PRIVATE KEY-----/,
  ];
  const hasSecretLeak = secretPatterns.some((re) => re.test(content));

  const passed = missingParams.length === 0 && unknownSkills.length === 0 && !hasSecretLeak;
  const result = {
    file: absFile,
    passed,
    paramsFound: REQUIRED_12_PARAMS.length - missingParams.length,
    paramsTotal: REQUIRED_12_PARAMS.length,
    missingParams,
    unknownSkills: [...new Set(unknownSkills)],
    hasSecretLeak,
  };

  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`🔎 Verificación /pt — ${path.basename(absFile)}`);
    console.log(`  Parámetros 12/12: ${result.paramsFound}/${result.paramsTotal}`);
    if (missingParams.length) console.log(`  ❌ Faltantes: ${missingParams.join(', ')}`);
    if (result.unknownSkills.length) console.log(`  ❌ Skills inexistentes detectadas: ${result.unknownSkills.join(', ')}`);
    if (hasSecretLeak) console.log(`  ❌ Posible secreto real detectado en el documento.`);
    if (passed) console.log('  ✅ Prompt verificado: cumple los 12 parámetros y cero alucinaciones de skills.');
  }

  if (opts.strict && !passed) process.exit(1);
}

function printHelp() {
  console.log('Uso: node pt-cli.mjs <context|templates|verify | contexto|plantillas|verificar> [opciones]');
  console.log('  contexto   [--dir <ruta>] [--json]           Inspecciona proyecto, skills reales y plantillas SDD');
  console.log('  plantillas [--json]                          Lista plantillas oficiales de spec-kit y openspec');
  console.log('  verificar  <archivo.md> [--strict] [--json]  Audita 12 parámetros y valida que no existan skills inventadas');
}

const opts = parseArgs(process.argv);
if (opts.cmd === 'context' || opts.cmd === 'contexto') cmdContext(opts);
else if (opts.cmd === 'templates' || opts.cmd === 'plantillas') cmdTemplates(opts);
else if (opts.cmd === 'verify' || opts.cmd === 'verificar') cmdVerify(opts);
else printHelp();
