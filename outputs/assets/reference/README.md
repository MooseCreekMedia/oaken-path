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
