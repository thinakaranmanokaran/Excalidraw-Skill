<p align="center">
  <img src="public/readme_image.png" alt="Excalidraw Diagram Skill" width="760" />
</p>

<h1 align="center">excalidraw-diagram</h1>

<p align="center">
  A portable <strong>Agent Skill</strong> for generating hand-drawn <a href="https://excalidraw.com">Excalidraw</a>-style diagrams as editable <code>.excalidraw</code> JSON.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/excalidraw-diagram"><img alt="npm" src="https://img.shields.io/badge/npm-excalidraw--diagram-CB3837?logo=npm&logoColor=white" /></a>
  <img alt="Node >=18" src="https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=111" />
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-2ea44f" />
  <img alt="Templates 12+" src="https://img.shields.io/badge/templates-12%2B-4c6ef5" />
</p>

<p align="center">
  Teach coding agents to create clear, consistent, hand-drawn diagrams for flowcharts, architecture, mind maps, wireframes, and more.
</p>

---

## ✨ Highlights

- **Hand-drawn Excalidraw aesthetic** - roughness, readable layout, consistent styling, and practical diagram conventions.
- **JSON-first output** - generates valid `.excalidraw` files you can open, edit, and export in Excalidraw.
- **Two output modes** - `json` for editable source, `image` for JSON + PNG/SVG export instructions.
- **12+ ready templates** - flowcharts, architecture, ER diagrams, wireframes, pipelines, and more.
- **Agent-friendly install** - install into OpenCode, Claude Code, Codex, Antigravity, Cursor, Windsurf, Copilot/VS Code agents, or any custom skill directory.
- **Zero runtime dependencies** - plain JavaScript ESM package, Node >= 18.

## 📦 Quick Start

### Install globally

```bash
npm i -g excalidraw-diagram
excalidraw-diagram install --target opencode
```

### Use with npx

```bash
npx excalidraw-diagram install --target agents
```

### Install to multiple agents

```bash
excalidraw-diagram install --target opencode,claude,agents --project
```

### Install everywhere (known targets)

```bash
excalidraw-diagram install --all --global
```

## 🧭 Output Modes

| Mode | Agent produces | Best for |
|---|---|---|
| `json` | `.excalidraw` JSON | Editable diagram source, versioning, iteration |
| `image` | `.excalidraw` JSON + export instructions | When you want a PNG/SVG after generation |
| `both` | JSON + export instructions | Same as `image`; JSON is already included |

> **Source of truth:** `.excalidraw` JSON.  
> **Image export:** open the file in [excalidraw.com](https://excalidraw.com) or the Excalidraw app, then use **File > Export image** (PNG/SVG).

## 🛠 CLI

```bash
excalidraw-diagram <command> [options]
```

| Command | Description |
|---|---|
| `install` | Install the skill into agent skill directories |
| `list` | List supported agent targets and resolved paths |
| `path` | Print the bundled skill directory path |
| `help` | Show CLI help |
| `version` | Show package version |

### Install options

| Option | Description |
|---|---|
| `--target <ids>` | Comma-separated target IDs, e.g. `opencode,claude,agents` |
| `--all` | Install to all known targets |
| `--global` | Install to global agent skill directories |
| `--project` | Install to project-local directories (default) |
| `--symlink` | Symlink instead of copy (falls back to copy on failure) |
| `--force` | Overwrite existing installation |
| `--path <dir>` | Install into a custom skills directory |

## 🤖 Supported Agent Targets

| ID | Agent | Project path | Global path | Status |
|---|---|---|---|---|
| `opencode` | OpenCode | `.opencode/skills` | `~/.config/opencode/skills` | ✅ verified |
| `claude` | Claude Code | `.claude/skills` | `~/.claude/skills` | ✅ verified |
| `codex` | Codex | `.codex/skills` | `~/.codex/skills` | ⚠️ best-effort |
| `antigravity` | Antigravity CLI/IDE | `.agent/skills` | `~/.gemini/antigravity/skills` | ⚠️ best-effort |
| `cursor` | Cursor | `.cursor/skills` | `~/.cursor/skills` | ⚠️ best-effort |
| `windsurf` | Windsurf | `.windsurf/skills` | `~/.codeium/windsurf/skills` | ⚠️ best-effort |
| `copilot` | GitHub Copilot / VS Code agents | `.github/skills` | `~/.copilot/skills` | ⚠️ best-effort |
| `agents` | Generic Agent Skills | `.agents/skills` | `~/.agents/skills` | ✅ verified |

> Best-effort targets may change as agent ecosystems evolve. Use `--path <dir>` for custom or new agent locations.

## 📚 Template Library

The bundled skill includes **12+ editable `.excalidraw` templates**:

| Template | Use case | Good for |
|---|---|---|
| `flowchart.excalidraw` | Process flow | Decisions, workflows, steps |
| `architecture.excalidraw` | System design | Services, APIs, databases |
| `mind-map.excalidraw` | Idea mapping | Brainstorming, topic breakdown |
| `sequence-timeline.excalidraw` | Time/order | Phases, milestones, sequences |
| `er-diagram.excalidraw` | Data modeling | Entities, relationships, cardinality |
| `wireframe.excalidraw` | UI sketch | Layouts, screens, low-fidelity UX |
| `org-chart.excalidraw` | Org structure | Teams, roles, reporting lines |
| `swimlane-process.excalidraw` | Cross-team flow | Handoffs, responsibilities |
| `network-topology.excalidraw` | Infrastructure | Network nodes, zones, connections |
| `state-machine.excalidraw` | Lifecycle | States, transitions, events |
| `cicd-pipeline.excalidraw` | Delivery flow | Build, test, deploy stages |
| `before-after.excalidraw` | Comparison | Improvements, deltas, redesigns |

## 🧩 Skill Structure

```text
skills/excalidraw-diagram/
├── SKILL.md
├── references/
│   ├── style-defaults.md
│   ├── color-palette.md
│   ├── element-patterns.md
│   ├── output-formats.md
│   └── diagram-types.md
└── examples/
    ├── flowchart.excalidraw
    ├── architecture.excalidraw
    ├── mind-map.excalidraw
    └── ... (12+ templates)
```

## 🧠 What the Skill Teaches Agents

- **Style defaults** - roughness, stroke, fill, fonts, spacing, color discipline
- **Element patterns** - rectangles, ellipses, diamonds, arrows, text, bindings, composed shapes
- **Output format** - valid `.excalidraw` JSON structure and common pitfalls
- **Diagram recipes** - when to use flowchart vs architecture vs ER vs wireframe, etc.
- **Quality checks** - readability, alignment, arrow clarity, valid IDs/bindings, export readiness

## 🧪 Development

```bash
# syntax + validation
npm test

# validation only
npm run validate
```

Validation checks:
- No TypeScript artifacts/dependencies
- Required package/skill files exist
- `SKILL.md` frontmatter includes `name` and `description`
- Example `.excalidraw` files parse and contain required top-level keys
- At least 12 example templates are present

## 📄 Manual Install (without CLI)

Copy the bundled skill directory into your agent's skills folder:

```bash
cp -r "$(excalidraw-diagram path)" .agents/skills/
```

Resulting layout:

```text
.<agent>/skills/excalidraw-diagram/
  SKILL.md
  references/
  examples/
```

## 📜 License

MIT © Excalidraw Diagram Skill contributors
