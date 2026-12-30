# THE LAST CLUE — Graphics Direction

## Visual target

**Target:** high-end, photorealistic cinematic presentation on capable hardware, with scalable settings so lower-end devices can still run a reduced version.

This is a visual target and production plan. The current browser prototype still uses placeholder geometry; this document does not mean photorealistic assets or effects have already been implemented.

## Art direction

- Grounded contemporary Sri Lankan rural setting: believable houses, roads, vegetation, paddy fields, waterways, utility poles, village details and weathering.
- Natural cinematic colour: restrained greens, humid atmospheric haze, warm practical lights at night, realistic shadow contrast and controlled highlights.
- Materials should use physically based rendering (PBR): albedo/base colour, normal, roughness and ambient-occlusion maps where appropriate.
- Real-world scale, convincing silhouettes, detailed close-up assets and carefully composed distant scenery.
- Third-person character with a high-quality rig, facial and body animation, natural cloth and hair motion.

## Rendering features to build in stages

1. Physically based materials and calibrated exposure / colour management.
2. High-quality environment assets and terrain with level-of-detail (LOD).
3. Directional sunlight, baked or probe-based indirect lighting, contact shadows and carefully budgeted real-time shadows.
4. Atmospheric fog, volumetric-looking light shafts where affordable, sky and cloud system.
5. Water with reflections and shoreline detail; wet-surface response during rain.
6. Wind-reactive trees, grass and character clothing.
7. Post-processing: anti-aliasing, ambient occlusion, colour grading, bloom used sparingly, depth of field for selected cutscenes, and motion blur only when appropriate.
8. Cinematic cutscene camera, composition, animation and audio mix.

## Quality tiers

| Setting | Intended use |
| --- | --- |
| Low | Integrated GPUs / older PCs; reduced render scale, shadows and vegetation |
| Medium | Mainstream PCs; balanced lighting, textures and view distance |
| High | Modern GPUs; higher texture detail, shadows and effects |
| Ultra / Cinematic | Powerful GPUs; highest supported texture, shadow, lighting and post-processing quality |

The game should offer a manual quality selector and a safe automatic default. Ultra quality must never be forced on unsupported hardware.

## Performance and delivery principles

- Use compressed glTF assets and GPU-friendly texture formats where supported.
- Stream world sections and unload distant detail.
- Use LODs, instancing and occlusion-aware visibility for vegetation and repeated props.
- Keep texture memory, shadow maps, draw calls and post-processing costs under control.
- Test on the actual target PC and record frame rate, frame time, GPU memory and loading behaviour.
- Provide graceful fallbacks when a browser or GPU does not support a feature.

## Current status

The existing prototype is a greybox proof of basic scene, movement, camera and evidence interaction. It is **not photorealistic yet**. The visual target above requires new production-quality assets, rendering work and repeated performance testing. Three.js/WebGL is the current browser prototype direction; the final achievable quality depends on device capability and browser/GPU support.
