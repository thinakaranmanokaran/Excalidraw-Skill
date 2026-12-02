import { listTargets } from "../targets.js";
import { expandHome } from "../utils.js";

export function listCommand() {
  const targets = listTargets();
  console.log("Supported agent targets:\n");
  for (const target of targets) {
    const status = target.verified ? "verified" : "best-effort";
    console.log(`- ${target.id} (${target.name}) [${status}]`);
    console.log(`  project: ${target.projectPath}`);
    console.log(`  global : ${expandHome(target.globalPath)}`);
    console.log(`  notes  : ${target.notes}`);
  }
  console.log("\nUse --path <dir> with install for custom agent locations.");
}
