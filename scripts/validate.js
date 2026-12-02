import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillDir = path.join(root, "skills", "excalidraw-diagram");
const errors = [];
const warnings = [];

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

function readText(p) { return readFileSync(p, "utf8"); }

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const p = path.join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function checkNoTypeScript() {
  const files = walk(root).filter((p) => !p.includes(`${path.sep}node_modules${path.sep}`) && !p.includes(`${path.sep}.git${path.sep}`));
  for (const p of files) {
    if (p.endsWith(".ts") || p.endsWith(".tsx") || path.basename(p) === "tsconfig.json") {
      fail(`TypeScript artifact found: ${path.relative(root, p)}`);
    }
  }
}

function checkSkillFrontmatter() {
  const skillMd = path.join(skillDir, "SKILL.md");
  if (!existsSync(skillMd)) { fail("Missing skills/excalidraw-diagram/SKILL.md"); return; }
  const text = readText(skillMd);
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { fail("SKILL.md missing YAML frontmatter"); return; }
  if (!/^name:\s*.+/m.test(fm[1])) fail("SKILL.md frontmatter missing name");
  if (!/^description:\s*.+/m.test(fm[1])) fail("SKILL.md frontmatter missing description");
}

function checkExamples() {
  const examplesDir = path.join(skillDir, "examples");
  if (!existsSync(examplesDir)) { fail("Missing examples directory"); return; }
  const files = readdirSync(examplesDir).filter((f) => f.endsWith(".excalidraw"));
  if (files.length < 12) fail(`Expected at least 12 .excalidraw examples, found ${files.length}`);
  for (const file of files) {
    const full = path.join(examplesDir, file);
    let json;
    try {
      json = JSON.parse(readText(full));
    } catch (e) {
      fail(`Invalid JSON in ${file}: ${e.message}`);
      continue;
    }
    if (json.type !== "excalidraw") fail(`${file}: top-level type must be "excalidraw"`);
    if (!Array.isArray(json.elements)) fail(`${file}: elements must be an array`);
    if (!json.appState || typeof json.appState !== "object") fail(`${file}: appState must be an object`);
    if (!("files" in json)) fail(`${file}: files key missing`);
    const ids = new Set();
    for (const el of json.elements || []) {
      if (!el.id) fail(`${file}: element missing id`);
      if (el.id && ids.has(el.id)) fail(`${file}: duplicate element id ${el.id}`);
      if (el.id) ids.add(el.id);
      if (!el.type) fail(`${file}: element ${el.id || "?"} missing type`);
      for (const k of ["x", "y", "width", "height"]) {
        if (typeof el[k] !== "number") warn(`${file}: element ${el.id || el.type} missing numeric ${k}`);
      }
    }
  }
}

function checkRequiredFiles() {
  const required = [
    "package.json",
    "README.md",
    "LICENSE",
    ".gitignore",
    "bin/excalidraw-diagram.js",
    "src/cli.js",
    "src/targets.js",
    "src/utils.js",
    "src/commands/install.js",
    "src/commands/list.js",
    "src/commands/path.js",
    "skills/excalidraw-diagram/SKILL.md",
    "skills/excalidraw-diagram/references/style-defaults.md",
    "skills/excalidraw-diagram/references/color-palette.md",
    "skills/excalidraw-diagram/references/element-patterns.md",
    "skills/excalidraw-diagram/references/output-formats.md",
    "skills/excalidraw-diagram/references/diagram-types.md",
  ];
  for (const rel of required) {
    if (!existsSync(path.join(root, rel))) fail(`Missing required file: ${rel}`);
  }
}

function checkPackageJson() {
  const pkgPath = path.join(root, "package.json");
  if (!existsSync(pkgPath)) return;
  const pkg = JSON.parse(readText(pkgPath));
  if (pkg.name !== "excalidraw-diagram") fail("package.json name must be excalidraw-diagram");
  if (pkg.type !== "module") fail("package.json type must be module");
  if (!pkg.bin || !pkg.bin["excalidraw-diagram"]) fail("package.json missing bin.excalidraw-diagram");
  if (!pkg.engines || !pkg.engines.node) warn("package.json missing engines.node");
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  for (const dep of Object.keys(deps)) {
    if (dep === "typescript" || dep.startsWith("@types/")) fail(`TypeScript dependency found: ${dep}`);
  }
}

checkNoTypeScript();
checkRequiredFiles();
checkPackageJson();
checkSkillFrontmatter();
checkExamples();

if (warnings.length) {
  console.log("Warnings:");
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error("Errors:");
  for (const e of errors) console.error(`  - ${e}`);
  console.error(`\nValidation failed: ${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}
console.log(`Validation passed: 0 errors, ${warnings.length} warning(s).`);
