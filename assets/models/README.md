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


## Player animation support

The runtime now creates a Three.js `AnimationMixer` for a loaded player GLB and switches clips from the movement state:

- Idle / stand / breathing clip names are used while stationary.
- Walk clip names are used for normal movement.
- Run / sprint / jog clip names are used while sprinting.
- If a rig has no matching idle clip, the character animation stops while stationary rather than running in place.
- The articulated procedural Kavindu fallback remains visible unless the player GLB loads successfully.

Clip names are matched case-insensitively by keyword, so the asset does not need one exact naming convention. The model should be a skinned humanoid with walk and run clips, ideally with an idle clip too. The procedural fallback now has a low-poly Sri Lankan protagonist silhouette, articulated limbs, and a lightweight walk cycle. The final custom rigged Kavindu asset is still pending.

## Candidate environment asset

- **Old Village House** — a realistic rustic house with a terracotta roof, weathered plaster/stone walls and shuttered windows. Published as a 3.4 MB GLB with 19,924 triangles and three embedded textures under CC0 1.0. Source: https://mint.gg/free-3d-models/old-village-house
- This is a generic rural reference, not a confirmed Sri Lankan architectural match. Keep the current custom-built Sri Lankan-style house as the primary village-house design until a suitable model is inspected and integrated.


## Active prototype player model

The manifest now points the `player` slot at **Casual Walker — LOD1** from tevy:

- Pinned model URL: `https://tevy.dev/models/casual-walker/v1/lod1.glb`
- License: CC0 1.0.
- LOD1: 8,999 triangles, approximately 656 KB.
- Rig: 56-bone humanoid.
- Published looping clips: idle, walk, wave and look_around.
- Model origin is between the feet and its forward direction is +Z; the manifest rotates it to match the prototype controller.
- The controller uses idle while stationary and walk while moving. Sprint currently reuses the walk clip because this asset does not publish a run clip.

This is a temporary, modern-clothing prototype character, not the final visual design of Kavindu. It is deliberately lightweight for testing the character pipeline on integrated graphics. Replace it with a custom Sri Lankan village protagonist model when that asset is ready. The model is fetched from tevy's pinned external URL, not stored in this repository; if the host blocks cross-origin loading or is unavailable, the procedural capsule remains as fallback.


## Procedural protagonist fallback

When the player GLB cannot be loaded, the game displays an articulated procedural character instead of the original capsule placeholder. It uses a muted village-casual shirt, dark trousers, simple shoes, dark hair, basic facial features, and a lightweight limb-swing walk cycle. This is a performance-friendly visual placeholder, not a final high-fidelity character sculpt. The external Casual Walker GLB remains an optional asset candidate and has not been confirmed in the live browser runtime.


## Kavindu fallback character refinement

The procedural fallback has been refined with a short layered hairstyle, subtle facial features, an open-collar village-casual shirt with placket/buttons and chest pockets, dark trousers, and shoes parented to the leg pivots. Its movement now includes counter-swinging arms and legs, a small forward lean while walking/running, a light run bounce, and subtle idle head motion. This remains a stylized prototype; a bespoke high-detail skinned character and authored animation set are still needed for final quality.


## Fine character detail pass

Added simple hands with individual finger shapes, wrist cuffs, trouser side seams and knee detail, plus shoe uppers and lace marks. Shoe details are parented to the leg pivots so they move with the walk cycle. These are lightweight procedural details intended to improve the prototype silhouette; they are not a substitute for a high-resolution sculpt, authored textures, or motion-captured animation.
