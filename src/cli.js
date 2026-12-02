import { readFileSync } from "node:fs";
import { installCommand } from "./commands/install.js";
import { listCommand } from "./commands/list.js";
import { pathCommand } from "./commands/path.js";
import { getPackageRoot } from "./utils.js";

function getVersion() {
  try {
    const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    return pkg.version || "0.0.0";
  } catch {
    return "0.0.0";
  }
}

function printHelp() {
  const version = getVersion();
  console.log(`excalidraw-diagram v${version}

Agent skill for generating hand-drawn Excalidraw diagrams.

Usage:
  excalidraw-diagram <command> [options]

Commands:
  install             Install the skill into agent skill directories
  list                List supported agent targets and paths
  path                Print the bundled skill directory path
  help                Show this help
  version             Show version

Install options:
  --target <ids>      Comma-separated target IDs (e.g. opencode,claude,agents)
  --all               Install to all known targets
  --global            Install to global agent skill directories
  --project           Install to project-local agent skill directories (default)
  --symlink           Symlink instead of copy (falls back to copy on failure)
  --force             Overwrite existing installed skill
  --path <dir>        Install into a custom skill directory

Examples:
  excalidraw-diagram install --target opencode
  excalidraw-diagram install --target claude,agents --project
  excalidraw-diagram install --all --global
  excalidraw-diagram install --path .my-agent/skills
  excalidraw-diagram list
  excalidraw-diagram path

Developer: Thinakaran Manokaran (https://thinakaran.dev)
`);
}

function parseArgs(argv) {
  const args = { _: [], flags: {} };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith("-")) {
      args._.push(token);
      continue;
    }
    if (token === "--help" || token === "-h") args.flags.help = true;
    else if (token === "--version" || token === "-v") args.flags.version = true;
    else if (token === "--all") args.flags.all = true;
    else if (token === "--global") args.flags.global = true;
    else if (token === "--project") args.flags.project = true;
    else if (token === "--symlink") args.flags.symlink = true;
    else if (token === "--force") args.flags.force = true;
    else if (token === "--target") {
      args.flags.target = argv[i + 1] || "";
      i += 1;
    } else if (token.startsWith("--target=")) {
      args.flags.target = token.slice("--target=".length);
    } else if (token === "--path") {
      args.flags.path = argv[i + 1] || "";
      i += 1;
    } else if (token.startsWith("--path=")) {
      args.flags.path = token.slice("--path=".length);
    } else {
      throw new Error(`Unknown option: ${token}`);
    }
  }
  return args;
}

export async function run(argv) {
  const args = parseArgs(argv);
  const command = args._[0] || (args.flags.version ? "version" : args.flags.help ? "help" : "help");

  if (args.flags.help && command !== "help") {
    printHelp();
    return;
  }

  switch (command) {
    case "install":
      await installCommand(args.flags);
      return;
    case "list":
      listCommand(args.flags);
      return;
    case "path":
      pathCommand();
      return;
    case "version":
      console.log(getVersion());
      return;
    case "help":
      printHelp();
      return;
    default:
      throw new Error(`Unknown command: ${command}. Run "excalidraw-diagram help".`);
  }
}

export function getCliVersion() {
  return getVersion();
}

export function getPackagePath() {
  return getPackageRoot();
}
