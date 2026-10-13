# Blender-led living-world art pass — completed 14 October 2026

**Implemented and running in the existing 6099 companion. Reference fidelity remains PARTIAL; artistic acceptance belongs to Jeff.**

## Baseline and authority

Private `codex/living-v1-shell` at `290dfce`; read current main `74962a9` AGENTS, Product Manifest, Living V1 ledger §3M and Issue12. One coding/model owner; worktree initially clean and no overlapping active coding chat found. Existing old Blender wrapper was not terminated. No engine change, new gameplay system, journey, loot, AI or transparency experiment.

The actual editable `reference-island.blend` was opened in Blender5.2:8,259 objects/35materials at baseline. Approved original P13 SHA256 verified exactly `59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655`; original PNG and supplementary12-view kit retained. Contact board inspected. DECODED's creator article at BlenderNation was accessible through web tools; the full embedded video could not be independently viewed here (direct fetch403). No claim of watching it, copying its assets or reproducing its tutorial.

## Major changes

- **A real ground-reaching A-frame:** original roof began around3.1m. New eaves at0.65m, ridge7.25m, half-width3.65m, actual structural rafters and copper glazing purlins. Framed translucent gable, existing furnished rooms/loft, open entrance. Loft floors were trimmed where they protruded through the new slope. No camera deformation or enlarged picture substitute.
- **Usable circulation:** retained actual loft/cellar stair treads and room identities; added cellar handrails and exposed-side stone ribs. Removed wall-bound concrete branches. Weathered stepping stones now lead from camp to porch and around the pond via the existing dry dockLane to the actual dock. No new route system.
- **Found a real old obstruction:** the stove occupied the cellar-stair entry. Stove/flue/chimney were moved0.9m forward, counter shortened and moved0.4m. Kitchen task anchor moved0.75m forward; cooking fire, hand contact and smoke origin updated together. Exact legacy kitchen coordinates remain loadable; their one-node correction occurs in the existing simulation step, preserving activity index/elapsed/completed and all resources. Rendering remains read-only. Tests cover legacy active work/path and idempotency.
- **Original authored surfaces:** packed256px painted albedo and normal detail for wood, bark, rock/stone, soil, grass, copper and foliage. Generated in Blender and exported in the actual GLB. Existing oak leaf area expanded about individual leaf centers while retaining branches; selective smooth normals on needles/roots/pebbles. Added clustered bent grass geometry, excluded from rooms/water/major routes, driven by directional wind shader.
- **Warm inhabited light:** final shader now includes actual tone mapping, rather than clipping the intermediate linear render; reduced heavy purple ink/desaturation. Calibrated daylight/moon/fill, greenhouse glazing and loft light. Individual oak-lantern sources, cyan undercroft and a bounded512px shadow-casting porch spotlight. Directional shadow maps1024mini/2048TV. Actual PBR illumination, not halo planes alone. Blender source includes the corresponding lantern/porch lookdev rig.
- **Breathing air/water:**28 curling smoke layers and32 drifting cloudlets use original density texture and lit materials in physical depth. Old flattened background cloud ellipsoids suppressed for this island. Existing rain/snow kept. Water has animated normal highlights, downward flow/spray, activity ripples and a128px actual scene cubemap reflection refreshed every20s or night transition. These are bounded real-time approximations, not raymarched fluid/volumetric simulation.
- Versioned changed script/module/asset URLs and future launcher URL prevent stale cached kitchen/render modules from mixing. Same origin, profile and single simulation owner.

## Actual evidence and tests

**User folder: `~/Desktop/Oaken Path Living World Review/`.** Before/after moving footage from the same real6099 session at TCL1920×1080 and mini460×240, native screenshots and side-by-side `before-after.png`; editable-source Blender lookdev render, final room/inspection/orbit screenshots. No fixture was imported into live state. Naturally advancing light/activity means before/after are not a frozen identical simulation moment.

- Final real TCL recording:21.55s normal-speed, **29.50FPS**, frame P95 **34.4ms**, render CPU P95 **12.3ms**,178draw calls/~180,278triangles, no page errors/context loss. Mini:21.18s, **29.83FPS**. Baseline recordings ~29.85TV/~29.80mini.
- A concurrent GPU-test/recording run dropped to24.36FPS. Kept as engineering evidence; after stopping only our disposable test browser, repeat29.50FPS above. Do not imply unlimited concurrent render capacity.
- Separate staged1080p test:12 daylight/dusk/night/orbit captures, normal60s autonomous simulation, **29.98FPS**, frame P95 **33.7ms**, CPU P95 **10.3ms** before the final porch-light/station refinements. It is disposable fixture/lookdev evidence, not native progress or the final live measurement.
- **19 Node state/asset suites pass**, including real GLB eaves/ridge, exported paint/normal maps, retained stairs/paths, legacy kitchen save correction, original compiler/inventory/equipment/restore and30-minute home navigation.
-10 broad hardware-browser regressions passed; final targeted repeats passed for reference island,210 camera operations, studio art/three clothing LODs/downward spray/day-night orbits, and weather/demo-forward. Additional six-room home test passed: actual kitchen hand contact, body/tool framing, cellar/workshop/bed/pond/dock, non-pausing pack, repair+reload, duplicate-owner prevention. 13 distinct browser suites in total.
- Validation exposed stale browser scripts and fishing-tool clipping during bounds-cache animation. Tests now force the requested viewport/fresh resources; production URLs versioned. Camera bounds retain the100ms skin-bounds optimization but include a small animation envelope and invalidate on pose change. Assertions were not loosened to hide clipping. The old expected art17/six lights assertion was deliberately updated to art18/ten lights.

## Preservation

Cache-refreshed **only the one existing6099 page**; inventory, overflow, equipped IDs, gear, appearance, imported journeys, progression, route and home repair compared equal across refresh. Current level23 /150bag /30overflow. No old-save import, new profile or second live simulation. Existing TCL/Return to Mini actions preserved, TV window left visible.

**Native6090/Profile1 untouched:**215 deployed files byte-identical to backup. Three raw LevelDB files changed during browser activity; do not claim raw storage remained byte-identical. A scoped read-only SSTable+WAL comparison independently verified the native game's protected inventory/equipment/appearance/imports/progression/route state unchanged, and exported private native logical before/after JSON. No native page was opened/reset/reloaded. KWin display/rules configuration bytes matched the preservation checkpoint. No projector/Sunshine/Moonlight work, unrelated window changes or broad restarts. Only our disposable test-browser unit was stopped.

Private `work/art-quality-preservation/` (0700/0600) contains the original Blender/runtime baseline, hashed native deployed files/profile/settings and integration settings, native logical exports, pre-refresh protected preview snapshot and final full preview save. Hot profile copies are best effort; logical exports are preferred recovery data. Local backups are not off-device disaster recovery. Source tag **`art-quality-baseline-20261013` =290dfce**.

## Recovery without losing current progress

For source review, create a separate detached worktree at the baseline tag; do not reset this checkout or import a historical save. A full source rollback includes the kitchen-coordinate change: back up CURRENT preview JSON; pause the existing6099 owner; map only exact kitchen path/working-position coordinates `[-2.65,0.78,-0.3]` back to `[-2.65,0.78,-1.05]`, preserving every other field; save. Revert reviewed pass source as a new commit and cache-refresh that same page, then restore its prior pause flag and verify protected fields. This prevents baseline's strict route validation rejecting a newer kitchen path. Do not restore raw Chrome databases or touch native/projector files. No rollback was executed. Ordinary window recovery is still **Oaken Path — Return to Mini**.

## Incomplete / honest artistic limits

This is an architectural/material/lighting improvement, **not an exact P13 match or a finished premium art release**. Pines and several props remain stylized; cliff/roof/detail language and sophisticated water-edge/reflection treatment still need refinement. Glass sorting/visibility and occasional room occlusion need owner review. Whole-world indoor traveler can be occluded; Traveler inspection exposes the existing room. Cubemap reflections are low-resolution/periodic, not continuous planar ray tracing. Smoke/clouds are lit layered particles, not full volumetric transport; weather consequences are unchanged. True desktop alpha intentionally not pursued. Full DECODED video review was unavailable. No new phase is started automatically.

## Read-only swap/storage findings

At inventory: /home NVMe volume ~31GiB free. Active `/home/swapfile`: regular1GiB file (1,073,741,824bytes) on ext4 `/dev/nvme0n1p8`, almost fully used. Active `/dev/zram0`: nominal~7.23GiB compressed-RAM swap, almost fully used; freeing it would recover **no disk storage**. No Tarkov-specific swap partition/allocation was identified; inactive game files were not exhaustively searched. Theoretical disk reclaim from that exact swapfile is1GiB, but it is active under memory pressure and is **not safe to reclaim in this pass**. No deletion, swapoff, unmount, resize or formatting was performed.

**STOP for Jeff's artistic review.**
