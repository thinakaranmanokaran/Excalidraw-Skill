# Output Formats

## JSON mode (`.excalidraw`)

Generate a valid Excalidraw file. This is the default/source artifact.

### Minimal document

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

### Common element fields

```json
{
  "id": "rect-1",
  "type": "rectangle",
  "x": 100,
  "y": 100,
  "width": 180,
  "height": 80,
  "angle": 0,
  "strokeColor": "#1e1e1e",
  "backgroundColor": "transparent",
  "fillStyle": "solid",
  "strokeWidth": 2,
  "strokeStyle": "solid",
  "roughness": 1,
  "opacity": 100,
  "groupIds": [],
  "frameId": null,
  "roundness": { "type": 3 },
  "seed": 111111111,
  "version": 1,
  "versionNonce": 222222222,
  "isDeleted": false,
  "boundElements": null,
  "updated": 1764684575000,
  "link": null,
  "locked": false
}
```

### Text element

```json
{
  "id": "text-1",
  "type": "text",
  "x": 130,
  "y": 128,
  "width": 120,
  "height": 25,
  "angle": 0,
  "strokeColor": "#1e1e1e",
  "backgroundColor": "transparent",
  "fillStyle": "solid",
  "strokeWidth": 2,
  "strokeStyle": "solid",
  "roughness": 1,
  "opacity": 100,
  "groupIds": [],
  "frameId": null,
  "roundness": null,
  "seed": 333333333,
  "version": 1,
  "versionNonce": 444444444,
  "isDeleted": false,
  "boundElements": null,
  "updated": 1764684575000,
  "link": null,
  "locked": false,
  "text": "Service A",
  "fontSize": 20,
  "fontFamily": 5,
  "textAlign": "center",
  "verticalAlign": "middle",
  "containerId": "rect-1",
  "originalText": "Service A",
  "autoResize": true,
  "lineHeight": 1.25
}
```

### Arrow element

```json
{
  "id": "arrow-1",
  "type": "arrow",
  "x": 280,
  "y": 140,
  "width": 120,
  "height": 0,
  "angle": 0,
  "strokeColor": "#1e1e1e",
  "backgroundColor": "transparent",
  "fillStyle": "solid",
  "strokeWidth": 2,
  "strokeStyle": "solid",
  "roughness": 1,
  "opacity": 100,
  "groupIds": [],
  "frameId": null,
  "roundness": { "type": 2 },
  "seed": 555555555,
  "version": 1,
  "versionNonce": 666666666,
  "isDeleted": false,
  "boundElements": null,
  "updated": 1764684575000,
  "link": null,
  "locked": false,
  "points": [[0, 0], [120, 0]],
  "startBinding": { "elementId": "rect-1", "focus": 0, "gap": 5 },
  "endBinding": { "elementId": "rect-2", "focus": 0, "gap": 5 },
  "startArrowhead": null,
  "endArrowhead": "arrow"
}
```

## Image mode

For `image` mode:
1. Generate the `.excalidraw` JSON file.
2. Tell the user how to export: open in Excalidraw > File > Export image > PNG/SVG.
3. Do not claim the image was rendered unless you actually produced it with a tool.

## Common pitfalls

- Invalid JSON (trailing commas, comments).
- Missing `elements`/`appState`/`files`/top-level `type`.
- Duplicate element IDs.
- Arrow bindings pointing to missing element IDs.
- Text with zero/incorrect width-height causing poor placement.
- Overlapping elements with no spacing.
- Too many colors/fonts reducing hand-drawn clarity.
