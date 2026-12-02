export const TARGETS = [
  {
    id: "opencode",
    name: "OpenCode",
    projectPath: ".opencode/skills",
    globalPath: "~/.config/opencode/skills",
    verified: true,
    notes: "OpenCode discovers SKILL.md skills automatically."
  },
  {
    id: "claude",
    name: "Claude Code",
    projectPath: ".claude/skills",
    globalPath: "~/.claude/skills",
    verified: true,
    notes: "Claude Code project/global skill directories."
  },
  {
    id: "codex",
    name: "Codex",
    projectPath: ".codex/skills",
    globalPath: "~/.codex/skills",
    verified: false,
    notes: "Best-effort path; verify against current Codex skill docs."
  },
  {
    id: "antigravity",
    name: "Antigravity CLI/IDE",
    projectPath: ".agent/skills",
    globalPath: "~/.gemini/antigravity/skills",
    verified: false,
    notes: "Best-effort path; verify against current Antigravity docs."
  },
  {
    id: "cursor",
    name: "Cursor",
    projectPath: ".cursor/skills",
    globalPath: "~/.cursor/skills",
    verified: false,
    notes: "Best-effort path; verify against current Cursor docs."
  },
  {
    id: "windsurf",
    name: "Windsurf",
    projectPath: ".windsurf/skills",
    globalPath: "~/.codeium/windsurf/skills",
    verified: false,
    notes: "Best-effort path; verify against current Windsurf docs."
  },
  {
    id: "copilot",
    name: "GitHub Copilot / VS Code agents",
    projectPath: ".github/skills",
    globalPath: "~/.copilot/skills",
    verified: false,
    notes: "Best-effort path; verify against current Copilot/VS Code agent skill docs."
  },
  {
    id: "agents",
    name: "Generic Agent Skills",
    projectPath: ".agents/skills",
    globalPath: "~/.agents/skills",
    verified: true,
    notes: "Generic Agent Skills directory convention."
  }
];

export function listTargets() {
  return [...TARGETS];
}

export function resolveTarget(id) {
  const normalized = String(id || "").trim().toLowerCase();
  return TARGETS.find((target) => target.id === normalized) || null;
}

export function resolveTargets(ids) {
  const result = [];
  const unknown = [];
  for (const raw of ids) {
    const target = resolveTarget(raw);
    if (!target) unknown.push(raw);
    else if (!result.some((t) => t.id === target.id)) result.push(target);
  }
  return { targets: result, unknown };
}
