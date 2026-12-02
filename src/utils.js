import { cpSync, existsSync, lstatSync, mkdirSync, readlinkSync, rmSync, symlinkSync, unlinkSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function getPackageRoot() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, "..");
}

export function getSkillSourceDir() {
  return path.join(getPackageRoot(), "skills", "excalidraw-diagram");
}

export function expandHome(inputPath) {
  if (!inputPath) return inputPath;
  if (inputPath === "~") return os.homedir();
  if (inputPath.startsWith("~/") || inputPath.startsWith("~\\")) {
    return path.join(os.homedir(), inputPath.slice(2));
  }
  return inputPath;
}

export function pathExists(targetPath) {
  return existsSync(targetPath);
}

export function ensureDir(dirPath) {
  mkdirSync(dirPath, { recursive: true });
}

export function resolveTargetPath(target, { global = false, project = false, cwd = process.cwd() } = {}) {
  const useGlobal = global || !project;
  const base = useGlobal ? expandHome(target.globalPath) : path.resolve(cwd, target.projectPath);
  return path.join(base, "excalidraw-diagram");
}

export function removePath(targetPath) {
  if (!existsSync(targetPath)) return;
  const stat = lstatSync(targetPath);
  if (stat.isSymbolicLink()) {
    unlinkSync(targetPath);
    return;
  }
  rmSync(targetPath, { recursive: true, force: true });
}

export function copyDir(src, dest, { force = false } = {}) {
  if (existsSync(dest)) {
    if (!force) {
      throw new Error(`Destination already exists: ${dest}`);
    }
    removePath(dest);
  }
  ensureDir(path.dirname(dest));
  cpSync(src, dest, { recursive: true });
}

export function symlinkDir(src, dest, { force = false } = {}) {
  if (existsSync(dest)) {
    if (!force) {
      throw new Error(`Destination already exists: ${dest}`);
    }
    removePath(dest);
  }
  ensureDir(path.dirname(dest));
  const type = process.platform === "win32" ? "junction" : "dir";
  symlinkSync(src, dest, type);
}

export function isSymlink(targetPath) {
  try {
    return lstatSync(targetPath).isSymbolicLink();
  } catch {
    return false;
  }
}

export function formatPathForDisplay(targetPath) {
  const home = os.homedir();
  if (targetPath.startsWith(home)) {
    return `~${targetPath.slice(home.length).replace(/\\/g, "/")}`;
  }
  return targetPath;
}

export function logInfo(msg) {
  console.log(msg);
}

export function logWarn(msg) {
  console.warn(`Warning: ${msg}`);
}

export function logError(msg) {
  console.error(`Error: ${msg}`);
}
