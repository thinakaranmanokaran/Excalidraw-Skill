<p align="center">
  <img src="https://raw.githubusercontent.com/thinakaranmanokaran/Excalidraw-Skill/main/public/readme_image.png" alt="excalidraw-diagram — Hand-drawn Excalidraw Diagram Generator & AI Agent Skill" width="760" />
</p>

<h1 align="center">excalidraw-diagram</h1>

<p align="center">
  <strong>Hand-Drawn Excalidraw Diagram Generator &amp; Portable AI Agent Skill</strong><br />
  Teach AI coding assistants to generate clean, editable <code>.excalidraw</code> JSON diagrams for system architecture, flowcharts, ER models, wireframes, mind maps, and sequences.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/excalidraw-diagram"><img alt="npm version" src="https://img.shields.io/npm/v/excalidraw-diagram?color=CB3837&logo=npm&logoColor=white" /></a>
  <a href="https://www.npmjs.com/package/excalidraw-diagram"><img alt="npm downloads" src="https://img.shields.io/npm/dm/excalidraw-diagram?color=CB3837&logo=npm&logoColor=white" /></a>
  <img alt="Node >=18" src="https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white" />
  <img alt="Zero Dependencies" src="https://img.shields.io/badge/dependencies-0-2ea44f" />
  <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=111" />
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-blue" />
  <a href="https://thinakaran.dev"><img alt="Developer Thinakaran Manokaran" src="https://img.shields.io/badge/developer-thinakaran.dev-111111" /></a>
</p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-supported-ai-coding-agents">Supported Agents</a> •
  <a href="#-12-editable-diagram-templates">Templates</a> •
  <a href="#-cli-reference">CLI Reference</a> •
  <a href="#-faq">FAQ</a> •
  <a href="https://thinakaran.dev">Developer</a>
</p>

---

## Why `excalidraw-diagram`?

Most AI-generated diagrams are static text or rigid Mermaid blocks that are hard to restyle. **`excalidraw-diagram`** installs a complete, battle-tested **Agent Skill** (`SKILL.md` + style guides + 12+ real `.excalidraw` templates) directly into your AI coding assistant so it produces **valid, hand-drawn `.excalidraw` JSON** you can open, tweak, and export to PNG or SVG in [excalidraw.com](https://excalidraw.com).

- **Hand-drawn Excalidraw aesthetic** — calibrated roughness, readable spacing, stroke/fill discipline, and clean arrow bindings.
- **JSON-first editable source** — generates valid `.excalidraw` files ready for version control, collaboration, and instant visual editing.
- **12+ production diagram templates** — system architecture, flowcharts, ER diagrams, mind maps, wireframes, sequence timelines, CI/CD pipelines, and more.
- **Works across 8+ AI coding agents** — one CLI command installs into **OpenCode**, **Claude Code**, **OpenAI Codex**, **Antigravity**, **Cursor**, **Windsurf**, **GitHub Copilot / VS Code**, or any custom directory.
- **Zero runtime dependencies** — lightweight pure JavaScript ESM package for Node.js `>=18`.

---

## 📦 Quick Start

### Install globally via npm

```bash
npm i -g excalidraw-diagram
excalidraw-diagram install --target opencode
```

### Run directly with `npx` (no global install required)

```bash
npx excalidraw-diagram install --target agents
```

### Install into multiple AI agents at once

```bash
excalidraw-diagram install --target opencode,claude,cursor --project
```

### Install globally for every supported agent

```bash
excalidraw-diagram install --all --global
```

---

## 🤖 Supported AI Coding Agents

`excalidraw-diagram` supports both project-local (`.agent/skills`) and global (`~/...`) skill directories:

| Target ID | AI Coding Agent / IDE | Project Path | Global Path | Status |
|---|---|---|---|---|
| `opencode` | **OpenCode** | `.opencode/skills` | `~/.config/opencode/skills` | ✅ verified |
| `claude` | **Claude Code** | `.claude/skills` | `~/.claude/skills` | ✅ verified |
| `agents` | **Generic Agent Skills** | `.agents/skills` | `~/.agents/skills` | ✅ verified |
| `codex` | **OpenAI Codex** | `.codex/skills` | `~/.codex/skills` | ⚠️ best-effort |
| `antigravity` | **Antigravity CLI / IDE** | `.agent/skills` | `~/.gemini/antigravity/skills` | ⚠️ best-effort |
| `cursor` | **Cursor** | `.cursor/skills` | `~/.cursor/skills` | ⚠️ best-effort |
| `windsurf` | **Windsurf** | `.windsurf/skills` | `~/.codeium/windsurf/skills` | ⚠️ best-effort |
| `copilot` | **GitHub Copilot / VS Code** | `.github/skills` | `~/.copilot/skills` | ⚠️ best-effort |

> Need a custom folder? Pass `--path <dir>` to install into any directory.

---

## 🧭 Output Modes

| Mode | What the Agent Generates | Best For |
|---|---|---|
| `json` | Valid `.excalidraw` JSON file | Editable diagram source, Git diffs, iterative design |
| `image` | `.excalidraw` JSON + export instructions | Exporting crisp PNG or SVG from Excalidraw |
| `both` | `.excalidraw` JSON + export instructions | Same as `image`; JSON source is always included |

> **Source of truth:** `.excalidraw` JSON.  
> **PNG / SVG export:** Open the generated `.excalidraw` file in [excalidraw.com](https://excalidraw.com) or the Excalidraw desktop/VS Code extension and choose **File → Export image**.

---

## 📚 12+ Editable Diagram Templates

The bundled skill ships with **12+ ready-to-adapt `.excalidraw` templates** covering software engineering, product design, and technical documentation:

| Template | Diagram Type | Ideal Use Cases |
|---|---|---|
| `architecture.excalidraw` | **System Architecture** | Microservices, APIs, queues, caches, cloud databases |
| `flowchart.excalidraw` | **Flowchart** | Business logic, decision trees, user flows |
| `er-diagram.excalidraw` | **ER Diagram** | Database schemas, tables, keys, cardinality |
| `sequence-timeline.excalidraw` | **Sequence & Timeline** | Request/response flows, milestones, release phases |
| `mind-map.excalidraw` | **Mind Map** | Brainstorming, topic breakdowns, knowledge graphs |
| `wireframe.excalidraw` | **UI Wireframe** | Low-fidelity web/mobile screens and layout sketches |
| `org-chart.excalidraw` | **Org Chart** | Team hierarchies, roles, reporting lines |
| `swimlane-process.excalidraw` | **Swimlane Process** | Cross-functional handoffs and responsibilities |
| `network-topology.excalidraw` | **Network Topology** | VPCs, subnets, firewalls, ingress, nodes |
| `state-machine.excalidraw` | **State Machine** | Order lifecycles, auth states, event transitions |
| `cicd-pipeline.excalidraw` | **CI/CD Pipeline** | Build, test, security scan, staging, deploy stages |
| `before-after.excalidraw` | **Before / After** | Architecture refactors, UX improvements, migrations |

---

## 🛠 CLI Reference

```bash
excalidraw-diagram <command> [options]
```

| Command | Description |
|---|---|
| `install` | Install the Excalidraw Diagram skill into one or more agent directories |
| `list` | List all supported agent targets and their resolved project/global paths |
| `path` | Print the absolute path to the bundled skill directory |
| `help` | Show CLI usage and examples |
| `version` | Print the installed package version |

### Install Options

| Option | Description |
|---|---|
| `--target <ids>` | Comma-separated target IDs (e.g. `opencode,claude,agents`) |
| `--all` | Install into all supported agent targets |
| `--global` | Install into global user-level agent skill directories |
| `--project` | Install into project-local agent skill directories *(default)* |
| `--symlink` | Create a symlink instead of copying files (falls back to copy on failure) |
| `--force` | Overwrite an existing skill installation |
| `--path <dir>` | Install into a custom skills directory |

---

## 🧩 Skill Architecture

```text
skills/excalidraw-diagram/
├── SKILL.md                     # Core instructions, workflow, quality checklist
├── references/
│   ├── style-defaults.md        # Roughness, fonts, stroke widths, spacing rules
│   ├── color-palette.md         # Cohesive pastel & semantic Excalidraw colors
│   ├── element-patterns.md      # Rectangles, diamonds, arrows, text bindings
│   ├── output-formats.md        # Valid .excalidraw JSON schema & common pitfalls
│   └── diagram-types.md         # Selection guide across 12+ diagram types
└── examples/
    ├── architecture.excalidraw
    ├── flowchart.excalidraw
    ├── er-diagram.excalidraw
    └── ... (12+ editable templates)
```

---

## 📄 Manual Install (without CLI)

If you prefer copying the skill files manually:

```bash
cp -r "$(excalidraw-diagram path)" .agents/skills/
```

---

## ❓ FAQ

### How do I install `excalidraw-diagram` globally?
Run `npm i -g excalidraw-diagram` (requires Node.js 18+), then run `excalidraw-diagram install --target <agent>`.

### Can I use `excalidraw-diagram` without installing it globally?
Yes. Run `npx excalidraw-diagram install --target <agent>` from any project directory.

### Does it have any external dependencies?
No. `excalidraw-diagram` is a zero-dependency JavaScript ESM package using only built-in Node.js modules.

### How do I export `.excalidraw` files to PNG or SVG?
Open the generated `.excalidraw` file in [excalidraw.com](https://excalidraw.com) or the Excalidraw VS Code extension, then click **File → Export image** to save as PNG or SVG.

---

## 🧪 Development & Validation

```bash
# Run syntax checks + skill & template validation
npm test

# Run skill & .excalidraw JSON validation only
npm run validate
```

Validation verifies:
- Zero TypeScript artifacts or dependencies
- Required CLI, skill, and reference files are present
- `SKILL.md` YAML frontmatter contains `name` and `description`
- All 12+ `.excalidraw` example templates parse cleanly with valid top-level schema and unique element IDs

---

## 👨‍💻 Developer

Developed and maintained by **Thinakaran Manokaran**:

- Website: [https://thinakaran.dev](https://thinakaran.dev)
- npm Profile: [https://www.npmjs.com/~thinakaran](https://www.npmjs.com/~thinakaran)
- Package: [https://www.npmjs.com/package/excalidraw-diagram](https://www.npmjs.com/package/excalidraw-diagram)
- GitHub: [https://github.com/thinakaranmanokaran/Excalidraw-Skill](https://github.com/thinakaranmanokaran/Excalidraw-Skill)

---

## 📜 License

MIT © [Thinakaran Manokaran](https://thinakaran.dev)
