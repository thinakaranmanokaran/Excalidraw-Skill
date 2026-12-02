---
name: Excalidraw Diagram
description: Generate hand-drawn Excalidraw diagrams as valid, editable .excalidraw JSON with PNG/SVG export guidance. Use whenever the user asks to draw, visualize, sketch, or create a diagram, system architecture, microservices diagram, cloud architecture, flowchart, process flow, decision tree, ER diagram, database schema, sequence diagram, timeline, mind map, concept map, wireframe, UI mockup, org chart, swimlane, network topology, state machine, CI/CD pipeline, data flow diagram (DFD), component diagram, or before/after comparison.
author: Thinakaran Manokaran
homepage: https://thinakaran.dev
license: MIT
---

# Excalidraw Diagram Skill

Create clear, hand-drawn Excalidraw diagrams as editable `.excalidraw` JSON. Prioritize readability, consistent style, and valid Excalidraw structure.

## 1. Output mode

Ask or honor the user's requested mode:

| Mode | What to produce | Notes |
|---|---|---|
| `json` | A valid `.excalidraw` file/content | Primary editable artifact. |
| `image` | A valid `.excalidraw` file/content + export instructions | Generate JSON first; user exports PNG/SVG from Excalidraw. Do not claim automatic rendering unless a render tool is actually available. |
| `both` | JSON + export instructions | Same as `image`; JSON is already delivered. |

**Rule:** JSON is the source of truth. Image is a user-exported derivative.

## 2. When to use (Trigger Scenarios & Templates)

Activate this skill whenever the user asks to **draw, visualize, diagram, sketch, map out, or export** any of the following:

- **System & Cloud Architecture** (`examples/architecture.excalidraw`) — microservices, APIs, queues, caches, databases, cloud infra
- **Flowcharts & Decision Trees** (`examples/flowchart.excalidraw`) — workflows, branching logic, user journeys, algorithms
- **ER Diagrams & Database Schemas** (`examples/er-diagram.excalidraw`) — entities, tables, foreign keys, cardinality
- **Sequence & Timeline Diagrams** (`examples/sequence-timeline.excalidraw`) — API request/response flows, lifelines, milestones
- **Mind Maps & Concept Maps** (`examples/mind-map.excalidraw`) — brainstorming, topic hierarchies, knowledge trees
- **UI Wireframes & Mockups** (`examples/wireframe.excalidraw`) — low-fidelity web/mobile screens, dashboards, layouts
- **Org Charts** (`examples/org-chart.excalidraw`) — team structures, reporting lines, roles
- **Swimlane Process Diagrams** (`examples/swimlane-process.excalidraw`) — cross-team handoffs, departmental responsibilities
- **Network Topology** (`examples/network-topology.excalidraw`) — VPCs, subnets, firewalls, load balancers, nodes
- **State Machines** (`examples/state-machine.excalidraw`) — lifecycle states, events, transitions
- **CI/CD Pipelines** (`examples/cicd-pipeline.excalidraw`) — build, test, security scan, staging, deploy stages
- **Before / After Comparisons** (`examples/before-after.excalidraw`) — refactors, migrations, UX deltas
- **Any `.excalidraw` JSON, whiteboard sketch, or PNG/SVG diagram export request**

## 3. Hand-drawn aesthetic

Aim for hand-drawn and clear, not messy.

- **Roughness**: default `1` (artist). Use `0` only when user wants clean/architect look; `2` for more playful/cartoon.
- **Stroke**: default `#1e1e1e`.
- **Background**: `transparent` by default; use light tints for emphasis.
- **Fill**: `solid` or `hachure` sparingly; keep it readable. Prefer simple fills.
- **Stroke width**: `2` default; `1` for secondary/detail; `4` for strong emphasis.
- **Font**: Excalifont/hand-drawn style (Excalidraw fontFamily `5` where applicable). Keep text short and legible.
- **Colors**: limited palette. Use color semantically (e.g., blue info, green success, red risk/error, yellow/orange attention). Avoid rainbow noise.
- **Alignment**: align elements, keep spacing consistent, use grid-like placement even with hand-drawn lines.
- **Arrows**: clear direction, minimal crossings, labeled when meaning is ambiguous.

## 4. Style defaults

Use these defaults unless the user asks otherwise. See [references/style-defaults.md](references/style-defaults.md) and [references/color-palette.md](references/color-palette.md).

```json
{
  "strokeColor": "#1e1e1e",
  "backgroundColor": "transparent",
  "fillStyle": "solid",
  "strokeWidth": 2,
  "strokeStyle": "solid",
  "roughness": 1,
  "opacity": 100,
  "angle": 0,
  "groupIds": [],
  "frameId": null,
  "roundness": { "type": 3 },
  "isDeleted": false,
  "boundElements": null,
  "locked": false,
  "link": null
}
```

Text defaults:

```json
{
  "type": "text",
  "fontSize": 20,
  "fontFamily": 5,
  "textAlign": "left",
  "verticalAlign": "top",
  "lineHeight": 1.25
}
```

## 5. Layout & composition

- **Start with structure**: identify main entities/nodes, relationships, and flow direction.
- **Flow direction**: pick one primary direction (left-to-right or top-to-bottom) and stay consistent.
- **Spacing**: keep generous whitespace; typical gaps 40-80px between related items, 80-140px between groups.
- **Sizing**: consistent shape sizes for same role. Titles larger than labels.
- **Grouping**: use frames/groups or spatial grouping for related items.
- **Hierarchy**: title > section label > node label > annotation.
- **Readability**: avoid overlapping arrows/labels; route arrows around shapes when needed.
- **Canvas**: leave margin around the diagram; keep content near origin with positive coordinates.

## 6. Element patterns

See [references/element-patterns.md](references/element-patterns.md).

| Need | Element/pattern |
|---|---|
| Process/component | Rectangle with centered text |
| Start/end/actor | Ellipse |
| Decision | Diamond |
| Flow/dependency | Arrow with `startBinding`/`endBinding` when attached |
| Group/area | Large rectangle with light background or frame |
| Annotation | Small text, muted color, no heavy border |
| Database | Ellipse top + rectangle body + ellipse bottom (composed) or labeled rectangle with DB note |
| UI sketch | Rectangles/placeholders with low detail |

## 7. Diagram recipes

See [references/diagram-types.md](references/diagram-types.md) and `examples/`.

- **Flowchart**: start/end ellipses, rectangles for steps, diamond for decisions, labeled arrows.
- **Architecture**: boxes for services, cylinders/DB shapes, arrows for data flow, zones for boundaries.
- **Mind map**: central node, branches radiating outward, short labels, color per branch.
- **ER diagram**: entity rectangles, relationship lines/arrows, cardinality labels.
- **Wireframe**: screen container, simple blocks for header/sidebar/content/cards/buttons.
- **Timeline/sequence**: ordered phases or lifelines, directional arrows, clear labels.

## 8. `.excalidraw` JSON format

See [references/output-formats.md](references/output-formats.md).

### Minimal valid document

```json
{
  "type": "excalidraw",
  "version": 2,
  "source": "excalidraw-diagram-skill",
  "elements": [],
  "appState": {
    "viewBackgroundColor": "#ffffff",
    "gridSize": null
  },
  "files": {}
}
```

### Element checklist

Every element should include: `id`, `type`, `x`, `y`, `width`, `height`, `angle`, `strokeColor`, `backgroundColor`, `fillStyle`, `strokeWidth`, `strokeStyle`, `roughness`, `opacity`, `seed`, `version`, `versionNonce`, `isDeleted`, `groupIds`, `frameId`, `boundElements`, `updated`, `link`, `locked`, `roundness`.

Type-specific:
- **text**: `text`, `fontSize`, `fontFamily`, `textAlign`, `verticalAlign`, `containerId`, `originalText`, `autoResize`, `lineHeight`
- **arrow/line**: `points`, `startBinding`, `endBinding`, `startArrowhead`, `endArrowhead`
- **rectangle/ellipse/diamond**: `boundElements` for attached arrows/text as needed

### ID/seed rules

- `id`: unique string (e.g., descriptive slug or random).
- `seed`: positive integer random.
- `versionNonce`: positive integer random.
- `version`: integer, start at `1`.
- `updated`: epoch ms integer.

## 9. Image export instructions (for `image` mode)

After generating the `.excalidraw` file:

1. Open the file in [Excalidraw](https://excalidraw.com) (File > Open) or the Excalidraw desktop/PWA.
2. Adjust layout if needed.
3. Export via **File > Export image**.
4. Choose **PNG** for sharing/presentation or **SVG** for scalable/vector use.
5. Enable background if needed; for transparent assets, disable background.

If the user has a local Excalidraw workflow/tooling, prefer that workflow.

## 10. Quality checklist

Before delivering:
- [ ] JSON is valid and has `type`, `version`, `elements`, `appState`, `files`.
- [ ] All element IDs are unique; bindings reference existing IDs.
- [ ] Text is legible, concise, and correctly placed.
- [ ] Colors are limited and meaningful; contrast is sufficient.
- [ ] Spacing/alignment is consistent; no overlapping labels/arrows.
- [ ] Arrows have clear direction and labels where needed.
- [ ] Diagram has a clear title/entry point when helpful.
- [ ] Output mode honored: `json` gives `.excalidraw`; `image` gives `.excalidraw` + export steps.
- [ ] No invented data presented as real; assumptions are labeled.

---

> Skill package: [`excalidraw-diagram`](https://www.npmjs.com/package/excalidraw-diagram) • Developer: [Thinakaran Manokaran](https://thinakaran.dev)
