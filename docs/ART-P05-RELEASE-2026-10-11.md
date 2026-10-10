# Art-first P0.5 — 11 October 2026

## Delivered, with visual limitations
One existing Three.js game, simulation and catalog remain authoritative. Added original modeled stone courses, exposed branching roots, broadleaf groves, meadow planting, fence, footbridge and a thin animated waterfall. Existing camp shelter has a textured timber/slate presentation, warm window, chimney and greenhouse-like side lean-to. These are presentation details, not new earned housing mechanics.

Traveler uses the existing equipment/pose painter as a lit, extruded pixel silhouette with cloth/face detail. It remains an extruded pose rather than an articulated 3D character rig. Existing tool gates, camp actions, battles, rewards and all 88 item definitions are unchanged. This is a material improvement over P0, not a claim that the owner's reference-art target is complete.

Three scales show the same world: miniature, watch, close. Wheel zoom, drag pan, double-click/Home recenter, Settings follow and quiet view are view-only. A named Settings inspector receives a sanitized BroadcastChannel projection from the same browser profile/origin. It loads no simulation or save writer; camera is independent. Owner hidden-tab policy is unchanged; projection updates at 5 Hz. It pauses when multiple owners are detected.

## Verification
All nine test suites pass, including 1,800 simulated seconds and compiler/save/restore regressions. Actual game browser checks pass at 460×240, 360×240 and 920×480: native-save fixture preserved, live menus, three views/world identity, wheel/drag/recenter, context loss/recovery, Canvas fallback and visibility guard. Actual mesh sampling maximum route error 0.00219 world units. Read-only viewer performed zero storage writes under instrumented checks.

Continuous normal-speed actual game recording: 91.6-second run, 810 captured frames over approximately 84 seconds; camp → packing → travel → encounter → reward, zero page errors. AMD hardware WebGL2, settled frame interval p50 33.3 ms/p95 33.6 ms; measured render CPU p95 4.9 ms, 97 draw calls, 53,804 triangles, 11 textures, 40 geometries, ~19.5 MB JS heap. Startup p95 87.6 ms includes shader warmup. This is a short hardware run, not a long-term soak or full GPU/thermal benchmark.

Private evidence: work/p05-evidence/ (before tiny screenshot/recording, after continuous recording, three scales, camp/battle, inspector, JSON measurements). Test recordings use a disposable copy of native equipment/progress and an Oz route fixture; native progress is never reset.

## Scope cuts
Native Qt alpha probe successfully displayed a transparent primitive over desktop. A transparent live game, safe click-through and native shared-profile integration are NOT delivered. Ship normal Chrome and optional read-only inspector. No new worlds, mechanics, item catalog, engine rewrite or P1. Richer character rig, occlusion/composition polish, stronger architecture art and longer performance profiling remain future work, subject to owner visual review.

## Preservation and recovery
Baseline tag art-p05-baseline-20261011 points to 1388ad6. Private work/preservation-1791655877 contains deployed outputs, Profile 1 Local Storage, native logical save, Sunshine settings/units and KWin settings; parent permissions 0700, logical save 0600. Runtime data is excluded from Git. Do not restore raw LevelDB over running Chrome. Recover source by checking baseline into a separate worktree, reviewing changes, replacing only intended application assets and using the scoped Acre refresh. Never reset localStorage or projector configuration.

Native deployment and receiver checks are recorded in the final verification addendum below; automated fixture checks alone do not establish receiver operation.

## Native deployment verification
Safely fast-forwarded the clean canonical tree after fixture tests. Refreshed only the existing Acre app using the scoped graceful-close/relaunch helper. Exactly one 460×240 Acre window remains at (350,470), one monkey above, one Lootborne and one clock; independent before/after window-ID comparison found no geometry changes to surviving unrelated windows (the helper initially reported false during transient relaunch). Native capture shows the new camp art in the real game. Native level 23, 150 bag and 30 overflow items: bag, overflow, equipment, imported journeys unchanged; XP nondecreasing. All 190 baseline backup hashes validated; KWin output/rules byte-identical. hy300-sunshine.service active, restart count zero; virtual display and widget services unchanged. Generic sunshine.service is inactive and is not the configured streaming unit.

Continuous encoded after evidence is 460×240, 86.52 seconds, normal speed (actual game, not an isolated art demo). Native full-desktop evidence stays private. No native transparent game was deployed. Optional inspector is available through Settings, not opened as a duplicate game. Owner visual acceptance remains outstanding.

Receiver verification: configured Android serial matched; two receiver captures three seconds apart show the refreshed real game, monkey, clock and Lootborne, with changing frames. No projector service restart or configuration change was required.
