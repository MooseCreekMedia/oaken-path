# Original P0.6 hero assets

Authored in Blender 5.2 with `outputs/authoring/build-hero-assets.py`, by this project. No reference photograph, commercial model or generated raster is embedded. GLB 2.0, Y-up, metres; Blender source script uses Z-up. Exported original `.blend` files are retained locally in the feature worktree, but the reproducible script is the versioned authoring source. Material batches reduce draw calls. Source uses bevelled boards, true pitched slate roof, open hinged door, foundation/steps, interior bed/stool/counter, framed greenhouse, lanterns; no collision/physics engine is introduced.

Rebuild on the Deck:

```
flatpak run org.blender.Blender --background --factory-startup --python /absolute/project/outputs/authoring/build-hero-assets.py -- /absolute/project/outputs/assets/hero
```

`hearthframe.glb`: floor 2.6×2.8m, ridge 2.55m, clear doorway 0.9×1.55m for ~1.2m actor. Forward entrance +Z in glTF. `Entrance`, `Sleeping`, `Kitchen` named source sockets. `Roof_` batches fade for close/sleep cutaway; `Bed_` batches honor owned bedroll. Entire model is camp presentation, not an earned permanent homestead or new construction reward.

`wayfarer-sword.glb`: hand at origin, blade along +Y, tip 0.85m above grip; taper/diamond section, fuller, short bronze guard, wrapped leather grip and pommel. Runtime supports existing long/short straight-blade visual types; other weapons preserve the established painter. Runtime binding uses the actual equipped instance ID and existing pose hand/attack angle; blade tint comes from item appearance. No item replacement, reward or simulation exists in these assets.

Locally bundled GLTFLoader and BufferGeometryUtils are the matching Three.js r180 MIT modules. No runtime network fetch beyond local project files. Loader failure preserves prior shelter/pixel-weapon fallback. `geometry-contract.json` documents tested clearances; tests also inspect real loaded bounds and sockets, not only these declared dimensions.
