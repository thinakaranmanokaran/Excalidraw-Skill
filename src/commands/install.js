import path from "node:path";
import { listTargets, resolveTargets } from "../targets.js";
import { copyDir, ensureDir, getSkillSourceDir, logWarn, pathExists, resolveTargetPath, symlinkDir } from "../utils.js";

function normalizeTargetIds(value) {
  if (!value) return [];
  return String(value)
    .split(",")
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean);
}

function selectTargets(flags) {
  if (flags.path) return { targets: [], unknown: [], customPath: path.resolve(process.cwd(), flags.path) };
  if (flags.all) return { targets: listTargets(), unknown: [] };
  const ids = normalizeTargetIds(flags.target);
  if (ids.length === 0) {
    // Safe default: generic Agent Skills location.
    return { targets: resolveTargets(["agents"]).targets, unknown: [], defaulted: true };
  }
  return resolveTargets(ids);
}

function installToDestination(source, destination, { force, symlink }) {
  if (pathExists(destination) && !force) {
    return { status: "skipped", destination, reason: "already exists (use --force to overwrite)" };
  }
  if (symlink) {
    try {
      symlinkDir(source, destination, { force });
      return { status: "installed", destination, mode: "symlink" };
    } catch (error) {
      logWarn(`Symlink failed for ${destination}: ${error.message}. Falling back to copy.`);
    }
  }
  copyDir(source, destination, { force });
  return { status: "installed", destination, mode: "copy" };
}

export async function installCommand(flags = {}) {
  const source = getSkillSourceDir();
  if (!pathExists(source)) {
    throw new Error(`Bundled skill not found at: ${source}`);
  }

  const project = flags.project || !flags.global;
  const global = Boolean(flags.global);
  const selection = selectTargets(flags);

  if (selection.unknown.length > 0) {
    throw new Error(`Unknown target(s): ${selection.unknown.join(", ")}. Run "excalidraw-diagram list".`);
  }

  const results = [];

  if (selection.customPath) {
    const destination = path.join(selection.customPath, "excalidraw-diagram");
    ensureDir(selection.customPath);
    results.push({ target: { id: "custom", name: "Custom path" }, ...installToDestination(source, destination, flags) });
  } else {
    if (selection.defaulted) {
      console.log("No --target specified; defaulting to: agents. Use --target or --all for other agents.\n");
    }
    for (const target of selection.targets) {
      const destination = resolveTargetPath(target, { global, project });
      try {
        results.push({ target, ...installToDestination(source, destination, flags) });
      } catch (error) {
        results.push({ target, status: "failed", destination, reason: error.message });
      }
    }
  }

  const installed = results.filter((r) => r.status === "installed");
  const skipped = results.filter((r) => r.status === "skipped");
  const failed = results.filter((r) => r.status === "failed");

  for (const r of results) {
    if (r.status === "installed") {
      console.log(`✔ Installed ${r.target.name || r.target.id} [${r.mode}] -> ${r.destination}`);
    } else if (r.status === "skipped") {
      console.log(`- Skipped ${r.target.name || r.target.id}: ${r.reason} -> ${r.destination}`);
    } else {
      console.error(`✖ Failed ${r.target.name || r.target.id}: ${r.reason} -> ${r.destination}`);
    }
  }

  console.log(`\nSummary: ${installed.length} installed, ${skipped.length} skipped, ${failed.length} failed.`);
  console.log("Skill ID: excalidraw-diagram");
  console.log("If your agent was running, reload/restart it to pick up new skills.");

  if (failed.length > 0) {
    process.exitCode = 1;
  }
}
