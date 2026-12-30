# THE LAST CLUE

**Every Secret Leaves a Clue.**

A Sri Lankan open-world crime mystery and life-simulation game.

## First playable prototype

This repository contains an early playable browser build of a Sri Lankan village mystery. It now includes an eight-mission Sinhala-first story campaign, English subtitles, cinematic dialogue cards, NPC interaction points, and locally saved campaign progress alongside the third-person village exploration prototype.

### Run locally

This project uses JavaScript ES modules. Serve the repository folder over HTTP instead of opening `index.html` directly.

With Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

### Controls

- **W / A / S / D** — Move
- **Shift** — Sprint
- **Mouse** — Rotate the camera (click the game to lock the pointer)
- **E** — Inspect the evidence near the old family house
- **Esc** — Release the mouse pointer
- **Graphics selector** — Low / Medium / High (Low is the default for Intel HD 4400-class GPUs)

## Current prototype scope

The renderer now includes Low / Medium / High / Ultra graphics profiles. Low is the default for Intel HD 4400-class hardware and targets a reduced 720p render scale with a small soft-shadow map. Higher profiles increase render scale, shadow resolution, texture filtering and scene detail; Ultra is intended for powerful GPUs. These profiles are starting points, not a guarantee of a specific frame rate.\n\nThis is a **greybox / systems prototype**, not the finished photorealistic game. It currently uses placeholder geometry and a placeholder player model. The story campaign uses procedural placeholder NPCs and dialogue-card cinematics. Recorded Sinhala voice acting, bespoke animated cutscenes, full NPC life simulation, and the complete open world remain future production work. Campaign progress is stored locally in the browser.

## Story campaign\n\nSee [STORY_CAMPAIGN.md](STORY_CAMPAIGN.md) for the eight-mission story outline and current implementation scope.\n\n## Graphics direction

The visual target is high-end photorealistic cinematic presentation on capable hardware, with scalable Low / Medium / High / Ultra settings. The current prototype has received a first-pass visual uplift to terrain tessellation, foliage geometry, shadow tiers and texture filtering, but it is still not a finished photorealistic build. See [GRAPHICS_DIRECTION.md](GRAPHICS_DIRECTION.md) for the art direction, rendering roadmap and performance principles. The current prototype remains a greybox and does not yet contain photorealistic assets.

## Planned technical direction

- Three.js + WebGL — rendering
- Rapier — physics
- GLB / glTF — optimized environment and character assets
- Custom character, animation, dialogue, investigation and NPC systems
- IndexedDB — local save data
- GitHub Pages — static prototype hosting

The visual quality will need scalable presets and optimized assets so the game can run on a range of hardware.