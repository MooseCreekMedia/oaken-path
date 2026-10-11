# P1.0 — world rules and memory

Alder, 11 October 2026. Controlling brief P10 / Issue #5. Baseline `e62cede`, isolated branch `codex/world-p10`. **Engineering delivery is not owner artistic acceptance. Stop for visual review.** No new assets, renderer replacement, alpha host, services, inventory definitions or imported-world rewrites.

## Diagnosis and bounded corrections

Native pre-pass state: level23,150 bag,30 overflow, equipped **legacy ID4 / n1**, appearance skin `#d1af87`, hair `#715842`, empty armor slots. Exact item name is **Moss charm**. Its fallback inventory view omitted visual/name; the 96px held canvas defaulted to `staff`. This was the sign-like object, not an unknown new loot drop. The rectangular held plane was 2.4m before presentation scale (captured projected/posed world bounds about5.66×5.89m in the baseline maintain fixture); its painted pole was enlarged and offset above the hand. Native and copied-save captures establish the issue. New explicit legacy visual mapping leaves item IDs/stats untouched and renders this charm as a small ring/token at the hand or stowed spine socket. Other non-blade tools still use the existing fallback painter; this is not a complete equipment model library.

The previous Ranger source texture multiplied the saved skin tint, darkening it, and stock costume coloring/bracers remained despite empty armor slots. The same skinned rig now uses saved skin/hair directly and the original teal/gray/brown base clothing palette; unowned bracer/pauldron layers are hidden. This preserves identity data, not a claim to reproduce the old hand-modeled face exactly.

The old stool was .32×.26×.28m, with a separately offset root and independently lowered actor, and only some resting poses aligned it. New rest seat is **.52×.42×.46m**, fixed at the rest station. Pelvis target is seat plane +.065m; leg IK places ankle joints .06m above the source floor. Sit/rise blend to/from that anchor. No chair is teleported to each next task; hearth/companion poses no longer borrow the chair. The oversized far hero and an actively used chair share the same presentation frame, leaving logical metre sizes unchanged. The in-world 2D companion proxy is reduced to a stable .756m canvas footprint with corrected ground-origin placement; the separate desktop monkey/service is untouched.

## Persistent ground memory — implemented

`ground-memory.js` is written only from the existing 10Hz owner's walking positions. A .28m stride accumulator emits source-coordinate planted-contact samples; stationary animation, zoom, orbit, rendering, inspector and pauses cannot write wear. This is simulation-stride contact, not a new rigid-body foot collision engine. .35m sparse cells cap one heat increment per fictional day and20 heat total. Grass progressively flattens and green pressed patches become dirt; weather is a future separate overlay, never a path eraser.

`environmentMemoryV1` is optional/versioned and strictly validated. At most8 regions ×384 cells are retained; first home region is pinned, seven other regions and low-wear/old cells are bounded/pruned. Existing constructed/owned items live outside this traffic map and are unchanged; no stone surface or construction economy was invented. Analytical regrowth is .01 heat per unused fictional day (a well-worn path remains visible after365 days). Returning to the same region and changing camera/origin reuse fixed source cells. The read-only inspector receives the owner's memory snapshot without its own clock/ticks/writes.

Actual simulation home→pond tests record21 visible cells: five trips total wear about5.06, twenty about20.35. Screenshots label these as **accelerated fictional-day tests**, not organic twenty-day native play. They use actual camp walking through `tick(.1)`, never paint a predetermined trail or import test memory into Profile1. Bag/overflow/equipment/progression remain unchanged in that test. The native world starts with its own newly accumulated traffic; it is not pre-filled with the test's dirt path.

## Calendar — implemented kernel, limited art hooks

`worldClock` version1 extends the existing v2 save without resetting it. Standard =2 real hours/day; Slow=12h; Preview=12min. The settings clock button cycles presets without changing the current fictional date. A365-day non-leap year, four deterministic season indices and region/day/six-hour weather slots provide hour, wind, wetness, snow and daylight-length query state. Existing lighting uses the fictional hour; the optional legacy12-minute Home Day retains its independent clock and task scheduler.

The same10Hz owner advances calendar math once; acceleration does not change battle/camp durations or replay production. On actual load, non-paused calendar drift is capped at seven real days; no offline loot/XP/food or replayed chores. Pause freezes fictional time. Save stamping prevents double counting a live interval across refresh.

Optional real-date holiday **hooks** are off by default, use an editable validated IANA timezone, and currently recognize Halloween and winter holiday. Real-date/event keys plus a date high-water mark prevent replay on speed changes, DST or backward clock jumps. They record an eligible real-date hook only; no visitor, birthday collection, holiday rewards or finished seasonal art is claimed. Settings show year/day/hour/season/weather for inspection. Full rain/snow accumulation, biome ecology and seasonal assets are deferred.

## Interaction contracts — small implemented registry; broader system partial

`interactions.js` defines stable source-object IDs, metre dimensions, seat/source/approach anchors, single-traveler occupancy, phases, owned-tool eligibility and the existing transaction owner for rest seat, hearth, pond and walking. `AcreCamp` rejects unsupported/tool-ineligible defined actions and retains its original exactly-once `act` settlement. Existing camp navigation/task phases provide approach→align/use→finish/leave; fishing and rest are the demonstrated contacts. This is **not** generalized furniture collision/navigation, a full interior/door solver or arbitrary interaction with every object. No fake crafting or renderer-issued rewards.

## Verification and evidence

Fourteen Node suites (13 previous + world-rules) and actual hardware browser checks cover365 days, preset math/switching, pause, bounded offline drift, timezone/DST, holiday idempotency, invalid data,0/5/20 trips, daily caps/regrowth/pruning, pinned-home retention, save/reload, camera no-writes, old-save integration and identical gameplay rewards at Standard/Preview. Physical browser assertions inspect actual skinned bones/materials: exact saved skin, no unowned bracer/pauldron, item4 still equipped/charm, no legacy held plane, pelvis error <.001m and ankle height0–.15m in all three views.

Existing browser suites cover geometry LOD, hand/rod contact, rigid house/ground projection, wheel/orbit/recenter, fish settlement once, home return, live menus,360/460/920 resizing, save restore, WebGL context recovery, missing-model fallback and inspector ownership. The actual inspector renders clock/memory snapshots with zero localStorage writes. Overlay relay security/expiry/one-owner tests pass; no experimental host was launched.

Private evidence is under canonical `work/p10-evidence/`: comparison sheet; before/native captures; rest watch/close/glance; zero/five/twenty-trip and reloaded path screenshots; JSON/logs; continuous460×240 recordings. Recordings are normal-speed actual game in a **disposable hardware browser profile**, not a Blender mockup; native Profile1 host/receiver captures are separate preservation proof. Accelerated path fixtures are clearly separate from organic gameplay footage. Exact recording/performance and final native results are appended below after completion.

## Preservation and recovery

Canonical repository/deployment: `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300`, private `MooseCreekMedia/oaken-path`. No overlapping implementation owner found; remote main inspected before merge. Source checkpoint `world-p10-baseline-20261011` =`e62cede` (same deployed P0.9.1 runtime). Private `work/p10-preservation/`0700 contains deployed outputs, validated logical native JSON, best-effort live Profile1 storage/preferences/sessions, Sunshine/KWin/service files and hashed manifest; files0600. A live LevelDB copy is not an atomic database backup; prefer the logical save for deliberate recovery. Local backup is not off-device disaster recovery.

To recover source, inspect the baseline in a detached worktree and revert only this pass's reviewed game-source changes as a new commit. Keep live profile and new optional memory/clock fields, which older code ignores; do not import an older save merely to roll back visuals. Never overwrite a running Chrome database or restore service configuration broadly. Only the scoped one-window refresh helper may reopen the same6090/Profile1 game when needed. No rollback was performed. Git excludes all private backups, credentials and evidence.

## Remaining / recommended next bounded pass

Owner must review native-size appearance/contact and trail readability. More complex terrain can still expose boot/interior intersections; non-charm/non-blade equipment models and rich facial/cloth animation remain incomplete. No native compositor alpha work. Calendar/weather are state hooks, not completed seasons; holidays are hooks, not arrivals. The registry covers a few real interactions, not universal pathfinding or persistent movable furniture. Next pass should polish owner-selected contact/terrain issues or one coherent weather visual layer on this tested substrate, without adding packs or a second simulation.

## Final hardware recording

The final 65.118-second normal-speed 460×240 gameplay capture recorded 1,934 renderer frames, approximately 30 FPS. Frame interval p50=33.3ms, p95=33.9ms; missed-frame share 0.44%; final render CPU p95=4.4ms. Final scene:106 draw calls,120,532 triangles,22 textures,130 geometries; no context loss or browser errors. A separate65-second recording demonstrates approach, chair rest, deliberate departure and subsequent activities. Videos and individual frames remain in private work/p10-evidence. These measurements describe the disposable hardware browser under capture, not an unmeasured projector network latency.

## Native deployment verification

Fast-forwarded canonical main to the tested source checkpoint and used the existing scoped one-window refresh helper. Exactly one original Profile1 Acre window remained at(350,470),460×240; the helper confirmed unrelated window geometry unchanged. A fresh trusted Android receiver screencap shows the actual game, clock and Lootborne. Sunshine(hy300-sunshine), wall server, display, reconnect and monkey services remain active; Sunshine NRestarts remains1. All250 original private backup hashes validated and18 configuration/unit hashes matched before refresh.

The read-only LevelDB-log extraction retains matching bag150/overflow30, equipped item, gear, appearance, progression(level23), and route. A later live autosave exposed both new version1 clock and terrain-memory fields in the readable log; core continuity was rechecked against that current record and the private logical backup updated. Full new-field save/reload was also verified in the disposable real-game browser. No save was restored or overwritten. Native and receiver screenshots are private work/p10-evidence/native-after-desktop.png and receiver-after.png.
