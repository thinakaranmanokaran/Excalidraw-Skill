# Element Patterns

Reusable patterns for building Excalidraw diagrams.

## Basic shapes

### Rectangle (process/component)
- Use for steps, services, modules, entities.
- Default: `type: "rectangle"`, roughness 1, stroke `#1e1e1e`.
- Add centered bound text for label.

### Ellipse (start/end/actor/state)
- Use for start/end, users, states, small highlights.
- For flowcharts: start/end often light green/gray fill.

### Diamond (decision)
- Use for yes/no or branching conditions.
- Keep label short; place branch labels on outgoing arrows.

### Arrow (flow)
- Use `points` with at least two points: `[[0,0],[dx,dy]]`.
- Prefer `endArrowhead: "arrow"`.
- Attach with `startBinding`/`endBinding` when connecting shapes.
- Add small text label near arrow for conditions/protocols.

### Text
- Use for titles, labels, annotations.
- Prefer short labels; wrap long text into multiple lines.
- Hierarchy: 28-36 title, 20 label, 16 annotation.

## Composed patterns

### Database (simple)
Compose with:
1. Ellipse (top)
2. Rectangle (body)
3. Ellipse (bottom) or arc-like look
Or, for speed/clarity, use a rectangle labeled "DB" with a light fill - clarity over realism.

### Zone / boundary
- Large rectangle, `backgroundColor` light tint, `strokeStyle` dashed or solid light.
- Label in top-left corner.
- Place related nodes inside.

### UI wireframe block
- Screen: large rectangle.
- Header/sidebar/cards/buttons: nested rectangles with labels.
- Keep low-fidelity; avoid detailed styling.

## Bindings & grouping

- **Arrow binding**: set arrow `startBinding.elementId`/`endBinding.elementId`, and add arrow ID to shape `boundElements` as `{ "id": "...", "type": "arrow" }`.
- **Bound text**: set text `containerId` to shape ID; add `{ "id": "...", "type": "text" }` to shape `boundElements`. Center text with `textAlign: "center"`, `verticalAlign: "middle"`.
- **Groups**: put same `groupId` in each element's `groupIds`.

## Layout rules

- Align nodes to invisible grid (10px/20px increments).
- Keep same-role shapes same size.
- Leave 40-80px between nodes; more for dense diagrams.
- Avoid arrow crossings; reroute or reposition.
- Keep labels close to what they describe.
