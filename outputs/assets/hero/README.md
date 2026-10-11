# Original P0.6 hero assets

Authored in Blender 5.2 with `outputs/authoring/build-hero-assets.py`, by this project. No reference photograph, commercial model or generated raster is embedded. GLB 2.0, Y-up, metres; Blender source script uses Z-up. Exported original `.blend` files are retained locally in the feature worktree, but the reproducible script is the versioned authoring source. Material batches reduce draw calls. Source uses bevelled boards, true pitched slate roof, open hinged door, foundation/steps, interior bed/stool/counter, framed greenhouse, lanterns; no collision/physics engine is introduced.

Rebuild on the Deck:

```
flatpak run org.blender.Blender --background --factory-startup --python /absolute/project/outputs/authoring/build-hero-assets.py -- /absolute/project/outputs/assets/hero
```

`hearthframe.glb`: floor 2.6×2.8m, ridge 2.55m, clear doorway 0.9×1.55m for ~1.2m actor. Forward entrance +Z in glTF. `Entrance`, `Sleeping`, `Kitchen` named source sockets. `Roof_` batches fade for close/sleep cutaway; `Bed_` batches honor owned bedroll. Entire model is camp presentation, not an earned permanent homestead or new construction reward.

`wayfarer-sword.glb`: hand at origin, blade along +Y, tip 0.85m above grip; taper/diamond section, fuller, short bronze guard, wrapped leather grip and pommel. Runtime supports existing long/short straight-blade visual types; other weapons preserve the established painter. Runtime binding uses the actual equipped instance ID and existing pose hand/attack angle; blade tint comes from item appearance. No item replacement, reward or simulation exists in these assets.

Locally bundled GLTFLoader and BufferGeometryUtils are the matching Three.js r180 MIT modules. No runtime network fetch beyond local project files. Loader failure preserves prior shelter/pixel-weapon fallback. `geometry-contract.json` documents tested clearances; tests also inspect real loaded bounds and sockets, not only these declared dimensions.

P0.9 `woodland-stump.glb` is original Blender-authored geometry from `authoring/build-woodland-stump.py`: scalloped hollow cut lip, growth rings, twisting roots, moss and shelf fungi, bottom pivot and +Y runtime up, five material batches and no textures. It is cosmetic existing-home art, never an issued inventory object.

`storybook-traveler.glb` is a reusable original export of the runtime's procedural joint geometry, with `quiet_attention` nod clip. Reproduce by importing `authoring/export-traveler.js` in the isolated developer browser after actor pose scripts. It is Blender-ready shelf material, not Blender-authored/skinned anatomy and not loaded as another actor. Runtime `traveler-rig.js` drives joint transforms from the same saved appearance/equipment and existing task pose/clock. Source has skin/hair/outfit/head/pack color bindings; headwear meshes remain limited and the full item catalog has not received bespoke 3D art.

P0.9.1 `quaternius-traveler.glb`: sourced **skinned** character with one 65-bone skeleton, three real geometry recipes, six retained UAL2 clips and named semantic sockets. Quaternius base head/hands, Ranger clothing, hairstyles; original Oaken normalization/rest-frame rebind, reduced geometry and runtime reach/material adaptation. Conservative GAME-EMBEDDED ONLY lane; see curated/p091-asset-intake.json and actual license snapshots. Private edit-ready Blender project stays outside Git. Old original joint GLB/source remains recovery/loading fallback, not the selected art direction.
