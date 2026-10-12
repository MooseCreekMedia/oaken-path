# Companion miniature pass — 13 October 2026

Status: **IMPLEMENTED product-shape preview; PARTIAL premium art; owner visual acceptance pending.**

## Baseline and scope

Continued `codex/living-v1-shell` at `9cb9b45`, without merging newer main documentation or replacing native P1.2. Read the owner's complete Companion Miniature attachment. One coding owner; no overlapping implementation found. Preserved the live 6099 preview, native 6090/Profile1, original equipment/imports and working desktop. No new worlds, items, Blender packs or simulation systems were added.

## Implemented

- Opt-in `?living-preview&companion` presentation: the existing real 3D world, restrained solid dark backdrop, no permanent HUD, badges, bottom navigation or browser decoration. Existing urgent danger warning remains available. The original browser/native presentation is unaffected without this query.
- Whole-world framing includes the roof, island, undercroft and waterfall at 460×240. Default world view keeps the physical house roof intact; traveler inspection retains the existing room cutaway. Original geometry, water, foliage, smoke, lighting and autonomous activities are reused, not a screenshot scene.
- Clicking the world reveals four original SVG petals: Journey, Pack/home, Traveler and Companion. Dragging orbits; wheel zooms. Menus are temporary and preserve the existing non-pausing simulation. Escape collapses; idle bloom collapses after nine seconds except an active panel or keyboard focus.
- Companion controls use a small scoped loopback helper: Move, Resize, smaller/larger, pin/unpin, Hide; Recenter, home life, pause and settings reuse existing game handlers. Move/Resize invokes KDE's interactive placement: move the pointer and click to finish. Recenter affects the scene, not display configuration.
- Existing **Oaken Path Living Preview** desktop shortcut restores the one existing preview, including from minimized state. It opens the same isolated profile only when absent, refuses duplicate pages, and applies frameless presentation to exactly one matching Chrome preview window. Native Acre and unrelated windows are never targeted.
- Private position/size/pin memory at `~/.local/state/oaken-companion/geometry.json`, sampled every 15 seconds and after controls. Restores remembered geometry when its center still belongs to a connected display. Move between displays using the same KDE move control. No monitor reconfiguration.
- Helper binds only 127.0.0.1:6107, restricts browser Origin to 6099, validates a per-process nonce and a fixed action list. No arbitrary URLs, commands or save endpoints. Cross-process locking prevents simultaneous KWin helper scripts from colliding. Tokens/configuration are not committed. Single original 10Hz simulation writer remains unchanged.

## Transparency: blocked / honestly bounded fallback

Actual game capture can produce an RGBA PNG in an isolated test, but Chrome's normal streaming frames were RGB and flattened. QtQuick experiments did **not** establish a reliable live compositor-transparent game host. No alpha host, color-keying, wallpaper matching, second simulator or frame-copy pipeline was deployed. The running companion is **frameless and opaque**; the owner's explicitly allowed fallback. Transparent desktop/click-through is still BLOCKED as a shipped feature. This pass did not revisit the risky QtWebEngine host or alter KDE settings.

## Verification

- 17 Node state/simulation suites pass, including 30-minute simulated home navigation without deadlock, legal rewards, terrain memory, restore, equipment and compiler behavior.
- 10 hardware-browser regression suites pass: reference island, skinned avatar, life day, functional art, physical contacts, world rules, memory inspector, haunted art, rig calibration and demo forward.
- New `tests/browser-companion.cjs`: four petals, quiet HUD, non-pausing pack, scene recenter, 300×180 / 690×360 / 460×240 resizing, exact saved bag/equipment/appearance/imports after reload, no page errors, continuous 60-second normal-speed autonomous operation. Final repeat **29.91 FPS**, interval P95 **34.4ms**, CPU rendering P95 **14.7ms**, 177 draw calls / 177,798 triangles, no WebGL context loss. Disposable copied fixture, never live storage.
- Additional classic six-room/home browser test passed: hand contact, interior framing, non-pausing pack, paid one-time repair and reload, and duplicate-writer prevention. Four launcher regression tests passed, including CDP outage with an existing window and duplicate-page/window refusal.
- Actual single 6099 preview: pin toggle, settled resize round-trip, hide/restore, invalid authorization rejection verified. KWin's immediate geometry response can precede Chrome's resize acknowledgement; tests wait for settled geometry. Interactive mouse placement and arbitrary multi-monitor arrangements are implemented via KDE but not exhaustively exercised.
- Actual existing preview recorded continuously at 460×240: **23.49 seconds**, 706 captured frames, renderer **29.97 FPS**, CPU P95 **14.5ms**, no page errors. Native-size quiet/bloom and temporary traveler inspection are shown. This footage uses real current preview state, not an imported fixture or accelerated simulation.
- Existing preview was saved and cache-reloaded in place: exactly one page; protected inventory, overflow, equipped IDs, gear, appearance, progression, imported journeys, home repair and route compared equal before/after. No restore/import performed.
- Native Profile1 remains level23 / 150 bag / 30 overflow, equipment, appearance and imports exactly preserved. All native deployed files match baseline. Native window remains 460×240 at (350,433); unrelated windows added/removed/moved: **0/0/0** at final preservation check. Integration configuration changes: **none**. Five projector units active; Sunshine at 0 restarts at final check. Receiver `192.168.1.76:5555` unavailable, so end-to-end receiver image remains UNVERIFIED.

## Evidence and preservation

Deck-local review: `~/Desktop/Oaken Path Companion Review/` contains `baseline-before.png`, `live-quiet.png`, `live-bloom.png`, and `companion-normal-speed.mp4`. Full private evidence: canonical project `work/companion-miniature-evidence/`; captures are excluded from Git.

Private backup: canonical project `work/companion-miniature-preservation/`, baseline manifest verified (255 files), final manifest 260 files before final preview snapshot additions. Restricted 0700 directories / 0600 files. Includes native deployed source, logical native save, integration settings, best-effort hot Profile1 storage/settings/session copies, and logical preview backup. Hot database copies are best effort, not atomic restore payloads; prefer logical save export. Backups are local-only, not off-device disaster recovery.

Source checkpoint: `companion-miniature-baseline-20261013` at `9cb9b45`. To recover, inspect that tag in a separate worktree; revert only this pass's reviewed presentation/helper changes as a new commit. Preserve current saves/profile/origin. Stop only `oaken-companion-desktop.service` if removing the optional helper; do not stop native or projector units. Classic preview remains available at the same 6099 origin without `&companion`; use an in-place URL change/reload, never a second simulation page. No backup import or browser database replacement is required for source rollback.

## Partial / future

The underlying art is curated here, not remade. It is still below the approved premium reference: thin foliage, modest material depth and reflections, small traveler in whole-world view, and indoor traveler can be occluded until inspected. No claim of artistic completion. Opaque rectangular bounds remain visible against desktop wallpaper. Ordinary Chrome visibility throttling applies when hidden/minimized; no unattended hidden-window progression rewrite was introduced. Preview startup is one-click rather than new login autostart. Geometry sampled every15s can miss the very last move on a sudden crash. World-transform camera state is not persisted.

Future bounded pass: achieve a proven single-owner native alpha presentation OR improve one daylight/night silhouette/material/readability scene after owner review. Long-duration snow/rain consequences and expanded life systems remain future work. Do not begin them automatically.
