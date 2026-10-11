# P1.3 visual correction — structural rebuild, review only

The first P1.3 was a failed visual target, not accepted art. This correction implements the owner's pasted “REFERENCE MATCH REBUILD — BE SERIOUS” assignment. No native deployment was performed. Owner artistic acceptance remains open.

## Source and authority

Private repository MooseCreekMedia/oaken-path, branch `codex/reference-p13`, local worktree `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300/work/reference-p13`. Initial source b5c047b; upstream documentation through3202f8c was inspected and merged without overwriting source work. Recovery tag `reference-p13-correction-baseline-20261012` points to b5c047b. Exact approved PNG at `/home/deck/Downloads/Oaken_Path_Approved_Reference_P13.png`, SHA256 `59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655`, verified and viewed again; private reference bytes remain outside Git. No reference image is used as a game texture or backdrop.

## Structural changes actually implemented

- Upper living layer retained, cottage widened while preserving entry height and center anchor; porch boards, planters, roof fascias/studs, stacked wood, broom and above-ground stair treads. Original greenhouse panel grid, warm interior lighting and planted shelves remain real geometry.
- Cliff/support layer gains broken projecting ledges, stratified slabs, clustered hanging ivy and rooted vegetation. The main silhouette is separated from the lower architecture and detached fragments.
- Substantial undercroft: four masonry bays/rooms with cornices, framed glowing round windows, copper buttresses, regular pipe couplings, suspended chain lamps, and an exposed caged cyan engine. Bays project beyond the cliff skin; a cool directional under-fill makes their surfaces readable. This is architecture/geometry, not a painted underside. Not a navigable underground level.
- Detached moss-capped fragments have a separate collection. Conifers have branched needle sprays instead of stacked cone tiers; broadleaf leaf geometry varies in depth, with denser flower beds/rim planting. Wind remains restrained batched foliage sway, not independent leaf simulation.
- Connected pond channel is cut into the meadow; the waterfall lip is moved outside the rock face so cliff meshes do not occlude its flow. Multiple curved ribbons and animated water shading remain real scene geometry. Pond-contact ripples now follow the real float. Fixed actual fishing bug: water target was previously moved only after rod/line calculations, so the line could aim toward legacy water. Target is applied before endpoint calculation.
- Separate original crater-painted moon sphere,420 depth-distributed stars and fuller below-island cloud layers; no painted reference sky. Native transparency is NOT provided.
- Compact brass/wood controls, suspended plaque styling, integrated small meter strip and recentered Watch framing. These are accessible world-adjacent HTML controls, not newly implemented 3D articulated mechanical arms. Existing menus/keyboard/warnings remain.
- Smooth pose-aware far emphasis: seated actions get a bounded blended boost so they remain readable without oversizing the standing fishing pose. Three real camera scales and free orbit use the same authoritative scene.

Editable Blender source and original embedded paint UVs/materials are retained. Runtime export:54 batched meshes,8 undercroft meshes,2 fragment meshes, approximately9MB GLB. Direct BMesh authoring avoids thousands of context-dependent scene operators; named source objects remain editable before export. Blender5.2 compositor uses its node-group Fog Glow API. Source/export/render hashes validated. No new downloaded packs or ambiguous raw character redistribution.

## Verification

All16 Node suites passed (camp preparation/paths/outcomes, coherent travel/encounter/reward/camp loop, save atomicity/restore, inventory/equipment, Journey DNA, clock/memory, home life and legal pond route). Nine existing browser suites passed: skinned avatar, life day, functional art, physical contacts, world rules, read-only inspector, haunted rendering, calibration and integrated demo. The new reference/asset test passes54-mesh/undercroft/fragment checks, real-terrain far ratio, native camera captures, four measured90° orbit increments, underside view and actual pond contact. Camera-related suites were rerun after the final pose-emphasis correction and passed. Previous failures are not counted as passes: far emphasis initially undersized seated actors, then oversized standing actors; the final smooth pose-aware curve resolves both without weakening assertions.

Actual float at waiting stage: `[3.5,0.448,1.65]`, on the authored pond; activity ripples visible. Four orbit yaws:0.2965,1.8673,3.4381,5.0089radians at fixed pitch0.4884. Actual hardware: ANGLE AMD Custom GPU0405/radeonsi Vangogh ACO, OpenGL ES3.2. No isolated mockup is substituted for gameplay.

Final continuous60.255-second normal-speed gameplay:1806 frames,29.973 capturedFPS; frame median33.3ms/p95=34.4ms, render CPU p95=8.4ms; warm peaks frame p95=36.2ms/CPU p95=11.4ms;120draw calls,126,954triangles,79programs,26textures/169geometries,1.01% missed share, no browser errors/context loss. Heap40.8–102.9MB over this short run is not an endurance/leak guarantee. Film uses real frame timestamps, not a mislabeled time-lapse.

Video is a disposable copy of the protected native save. Only fictional lighting time is staged to night. Explicit Visit pond uses ordinary walking and already-owned rod; no water/tool/food/XP is injected. Dry campsite flag, bag, gear and appearance stay unchanged in that copy; normal fish settlement reached3 fish. Pack interaction, orbit and recenter occur during the film. Separate contact/camera tests use staged paused fishing fixtures; never native Profile1.

## Evidence (private, actual captures)

Canonical `work/p13-correction-evidence` contains:

- `p13-correction-comparison.png`: exact reference proportionally fitted beside corrected Blender environment render and actual460×240 game. Reference is square; it is letterboxed, never distorted. Blender source render contains the environment, while game supplies the existing traveler/equipment.
- `p13-correction-before-after.png`: rejected actual game vs corrected actual game.
- `p13-correction-scales.png`: Glance/Watch/Inspect, same saved identity/task.
- `p13-correction-orbits.png`: four real Watch orbit angles; `p13-undercroft-final.png` exposes lower geometry.
- `p13-watch-final.png` night, `p13-day-final.png` daylight, raw scale/orbit images and `p13-correction-gameplay.webm` normal-speed footage.
- Actual final test/build logs, performance JSON and native desktop capture. Evidence is not committed to Git or artificially painted.

## Preservation and observed desktop changes

Native P1.2 code was never overwritten/reloaded. One Profile1 native game remains460×240. Level23/150bag/30overflow, equipment/gear/appearance/imported journeys/progression/route match the new private pre-pass logical checkpoint. No save import, reset, new native test profile or native test reward was performed. Private backup `work/p13-correction-preservation`,0700 directory/0600 files:256 baseline files with validated hashes; logical save, deployed outputs, best-effort hot Profile1 storage/sessions and integration settings. A hot LevelDB copy is not asserted transaction-consistent; logical save is verified separately.

Five projector services remain active with zero restarts. During the pass, Sunshine's running log advanced and KWin appended one1920×1080 profile/layout; existing KWin records remain unchanged. Final native game position is(350,433), compared with(350,470)at checkpoint. Other desktop window snapshots changed too. This pass issued no monitor/reposition commands and did not revert these observed changes. Before/after KWin files are privately retained; other integration configuration files are unchanged. Do not claim byte-identical desktop configuration.

Fresh projector receiver capture is BLOCKED: known ADB target192.168.1.76:5555 is not connected, and adb devices is empty. Local native desktop capture succeeds. Services running is not end-to-end receiver proof. No projector repair/reconfiguration was attempted in this visual pass.

## Transparency: still blocked, no false claim

No new host was installed. Prior isolated Qt6/WebEngine test used storage-disabled transparent240×160 pass-through surface and a timed exit. It did not yield convincing sustained compositor animation evidence and emitted authorization warnings. That does not identify a proven root cause. Per-pixel interactive regions, clean sustained redraw and Moonlight capture remain unverified. A safe future path is a disposable Qt scene with separate repaint/input-region testing; the current Chrome window is opaque. Painted sky and CSS alpha are not native transparency.

## Remaining visual gaps / stop for owner review

This is a structural improvement, not a claim that the approved picture has been matched. Broadleaf foliage still reads too clumped; tree/rock repetition, copper craftsmanship, rich warm illumination, roof/interior detail and waterfall spray/reflections remain below the reference. Water does not reflect the full moving scene; clouds are mesh layers, not volumetrics. The existing8-angle2.5D traveler can show snapping/planarity on extreme orbits; full inside-house collision/navigation and every sleep/furniture contact are not newly proven. No decorative simulated weather, marketplace, new world or unrelated system was added.

Review the actual comparison before authorizing deployment or another pass. Keep native P1.2 intact. Source recovery is available through the baseline tag and a separate detached worktree; no live restoration is needed. Do not merge to main or deploy merely because regression checks pass.
