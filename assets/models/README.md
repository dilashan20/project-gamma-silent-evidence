# THE LAST CLUE — GLB model assets

The browser game loads optimized glTF 2.0 binary models (.glb) through Three.js GLTFLoader.

## Model slots

Edit `assets/models/manifest.json` and set a repository-relative path for any slot:

- `player`: Kavindu character model. Prefer a rigged humanoid with a sensible forward axis and origin at the feet.
- `house`: Sri Lankan rural house model. Origin at ground level; model should face the local +Z direction.
- `tree`: broadleaf village tree.
- `palm`: coconut palm.

Example: `"house": "./assets/models/sri-lankan-village-house.glb"`

Keep the empty string for slots that do not have an asset yet. Empty slots retain the current procedural fallback.

## Asset recommendations

- Export glTF 2.0 binary (.glb), apply transforms, and keep the origin at the base.
- Use embedded or relative texture assets; GLB with embedded textures is simplest for GitHub Pages.
- Use PBR metallic-roughness materials, 1K–2K textures for environment assets, and efficient meshes.
- For the player, use a rigged model with animation clips. The current loader loads the scene but does not yet connect animation clips to movement.
- Keep individual environment models optimized for the Low profile / Intel HD 4400 target.

Do not commit copyrighted models unless you have permission to use and redistribute them.


## Included asset

- **Coconut Palm Tree** — loaded from Mint's published GLB CDN, scaled to approximately match the existing village palm height. License: CC0 1.0 Universal (public domain dedication; commercial use and redistribution permitted). Source: https://mint.gg/free-3d-models/coconut-palm-tree
- The manifest supports either a plain URL string or an object with `url`, optional `scale`, `license`, `source`, and `name` fields.
- The GLB is hosted by the source provider rather than copied into this repository; the game needs an internet connection to fetch this model. If it cannot be fetched, the procedural palm remains visible.
