Living V1 partial update: original home replaced with connected kitchen/conservatory, loft, cellar and service bridge; room-dependent runtime cutaways and optional home routine. See `../../../docs/LIVING-V1-CHECKPOINT-2026-10-12.md` for current verified scope and limitations. Earlier pass notes below are historical.

# Reference living island — original P1.3 artwork

Editable source: `reference-island.blend`. Reproducible authoring: `../../authoring/build-reference-island.py` (Blender 5.2). Export: `reference-island.glb`, batched by collection/material, metre scale, glTF Y up. Manifest records byte hashes, source-coordinate anchors and collection names. Source retains individually editable geometry; runtime export batches it for bounded draw calls. No source reference pixels or third-party pack geometry are embedded.

Original project artwork by Alder/Oaken Path. Kept in the existing private project; this is not a public third-party CC0 library. Existing Quaternius character remains a separate game-embedded licensing lane and is not part of this scene asset.

The owner-approved PNG is privately retained outside Git, SHA256 `59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655`. It is the construction target, not a texture or sky backdrop. Blender render/evidence remains private under `work/p13-evidence`.

Coordinate contract: source X/right, Y/up, Z/front. Surface `0.48+0.08*sin(x*0.7)+0.045*cos(z*1.3)`, ellipse radii 8.5×5.5m. The home is at (-1.2,-1.8), pond at (3.5,1.65), tower at (6,-0.4). World source paths retain logical task coordinates; the shared interaction mapping maps saved tasks to these physical anchors. Existing trail records are retained without reset; the replacement geography does not retrospectively relocate old footprints.

Runtime module loads the one authored scene into the existing view, uses six bounded local lights, clock-driven emission, wind, water shading and smoke, and suppresses fine decoration at Glance. The existing sole simulation owns tools, activities, inventory and rewards. Visiting the actual pond uses normal approach movement and a saved discovery flag; it never rewrites legacy campsite water or issues a rod. No claim of full greenhouse collision navigation, planar scene reflections, volumetric clouds or a finished transparent desktop host.

## Visual correction (owner rejected first P1.3 composition)

The revised source adds real masonry undercroft rooms, framed amber windows, projecting cornices, copper buttresses/couplings, suspended lamps, a caged cyan chamber, ledges and detached fragments. Conifers use authored branch/needle sprays, broadleaf leaves have depth, rim planting and flower beds form clusters, cottage silhouette is broadened, stairs stand above ground, and the pond has a carved outlet channel with the waterfall lip outside the cliff face. Collections `undercroft` and `fragments` distinguish lower architecture from walkable terrain and decorative pieces. Original source remains editable before export batching.

Direct BMesh construction avoids thousands of context-dependent Blender operators; original face-projected paint UVs are embedded. Blender5.2 compositor uses the actual node-group glare API. Source render includes the environment; the real game supplies its existing animated traveler and saved equipment. The runtime adds bounded pond-contact ripples, separate cratered moon/star geometry, one cool directional under-fill and compact brass/wood interface styling. This does not provide native desktop alpha, volumetric clouds, planar reflection, independent leaf physics, or complete indoor collision navigation.

## P1.4 review refinement
Original fine oak leaf sprays/roots/ferns, roof-plane shingles and planted greenhouse backing, shore detail/flow shading, cliff fracture plates and engine fittings. Export is 68 material batches; shared foreground rest/hearth mapping preserves saved logical task coordinates. Runtime asset revision prevents stale GLB previews. See `../../../docs/REFERENCE-P14-REVIEW-2026-10-12.md`. This remains below the approved art target and is not deployed.

## Studio art family — 13 October 2026

`outputs/authoring/studio-assets.py` is executed by the existing Blender exporter. It replaces overlapping legacy cliff/oak forms with original swept topology, curved almond leaves, chipped stone profiles, scalloped shingles, leaded rose glazing, ceramic pots and a furnished workshop shell. No reference pixels or externally generated assets are embedded. The original project artwork is private project source, not an externally licensed asset pack; the existing Quaternius character keeps its separate recorded provenance.

One authoritative `reference-island.blend` contains individually editable objects, materials and garment source. Collection/material batching happens after saving that source, preventing hundreds of leaf/stone draw calls. Rebuild with Blender 5.2:

```
blender --background --python outputs/authoring/build-reference-island.py -- outputs/assets/reference
```

The generated coat GLB is separately batched into three materials. It attaches to the existing pelvis bone and follows the actual outfit color; it is a rigid bone attachment, not weighted cloth or a new owned item. Native beard/belt/apron skin meshes persist at all LODs. Imported character ownership/gear logic is retained.

Coordinates: model source uses metres with Blender Z up; exporter converts to glTF Y up. Oak root is centered near (-5,0.5,0.1) in game coordinates. Workshop floor is y=-3.02; the front ceiling leaves the existing descending stair clear. Existing room navigation and interaction anchors remain authoritative. Cloth origin is the pelvis; local downward skirt extent is 0.43 m. The smooth organic forms use original generated topology and packed procedural paint, with original material colors. No new collision engine is introduced.

Water shader distinguishes horizontal surfaces by their Y normal: horizontal waves advance along +Z; vertical crests advance in negative Y. Geometry transforms are applied before export. Bounded falling spray and lower-reach mist share the outlet location. These are stylized effects, not fluid simulation or physically traced reflections. Cloud volumes are below/behind the island, depth-tested, and intentionally subdued. No desktop transparency claim is made.

Known art debt: the cottage massing, conifers, small-scale plant density, glass lighting/reflections and character detail remain below the approved P13 image. A passing technical suite does not establish owner art acceptance.

### Living-world art18 (14 October2026)

The editable source now carries the true ground-reaching A-frame, glazed gables, loft clearance, original packed256px albedo/normal textures, denser bent grass and a calibrated lantern/porch lookdev rig. `outputs/authoring/refine-living-world.py` opens the existing source, applies deterministic original modeling/material refinements, saves editable geometry before batching and exports the GLB. Run on Deck from project root with absolute paths:

`flatpak run org.blender.Blender --background --python "$PWD/outputs/authoring/refine-living-world.py" -- "$PWD"`

Runtime lighting/material calibration and bounded atmospheric/water shaders are in reference-island.js/living-air.js; Blender volumetrics are not magically exported. The private local `living-world-blender-final.png` is lookdev evidence, not a shipped background or authoritative simulation. Cellar/kitchen clearance uses the matching stable home-layout nodes; preserve the coordinate migration on rollback. Original artwork/reference inputs remain private, unmodified and unembedded.
