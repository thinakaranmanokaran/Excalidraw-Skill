# Style Defaults

Grounded in Excalidraw's common defaults (hand-drawn aesthetic). Use these unless the user requests otherwise.

## Core element defaults

| Property | Default | Notes |
|---|---:|---|
| `strokeColor` | `#1e1e1e` | Primary stroke/text-adjacent color |
| `backgroundColor` | `transparent` | Use light palette fills for emphasis |
| `fillStyle` | `solid` | Use `hachure` only when it adds meaning and stays readable |
| `strokeWidth` | `2` | `1` thin/detail, `2` normal, `4` emphasis |
| `strokeStyle` | `solid` | `dashed`/`dotted` for optional/async/boundary |
| `roughness` | `1` | `0` architect, `1` artist/default, `2` cartoonist |
| `opacity` | `100` | Reduce only for de-emphasis |
| `angle` | `0` | Keep 0 for readability |
| `roundness` | `{ "type": 3 }` | Rounded rectangles; adjust per element type |

## Text defaults

| Property | Default | Notes |
|---|---:|---|
| `fontFamily` | `5` | Excalifont/hand-drawn default in Excalidraw |
| `fontSize` | `20` | 16 small, 20 normal, 28-36 title |
| `textAlign` | `left` | `center` inside shapes as needed |
| `verticalAlign` | `top` | `middle` inside shapes as needed |
| `lineHeight` | `1.25` | Keep readable |

## Color palette (common)

| Color | Hex | Use |
|---|---|---|
| Black | `#1e1e1e` | Default stroke/text |
| White | `#ffffff` | Canvas/background |
| Light blue | `#a5d8ff` | Info/primary area |
| Light green | `#b2f2bb` | Success/positive |
| Light yellow | `#ffec99` | Warning/attention |
| Light orange | `#ffd8a8` | Caution/secondary highlight |
| Light red | `#ffc9c9` | Error/risk |
| Light violet | `#d0bfff` | Accent/grouping (use sparingly) |
| Light gray | `#e9ecef` | Neutral/background zone |

## Arrow defaults

| Property | Default | Notes |
|---|---:|---|
| `type` | `arrow` | Use `line` when no direction |
| `roughness` | `1` | Match diagram style |
| `roundness` | `{ "type": 2 }` | Smooth hand-drawn arrows |
| `startArrowhead` | `null` | Set when bidirectional |
| `endArrowhead` | `arrow` | Default directional flow |
| `elbowed` | `false` | Use elbow arrows for structured diagrams if needed |

## Do / Don't

- **Do** keep one visual language across the whole diagram.
- **Do** use color to encode meaning, not decoration.
- **Do** label important arrows.
- **Don't** mix too many fonts, stroke widths, or colors.
- **Don't** use tiny text below ~14px unless unavoidable.
- **Don't** make everything high-emphasis; reserve bold/fill for key nodes.
