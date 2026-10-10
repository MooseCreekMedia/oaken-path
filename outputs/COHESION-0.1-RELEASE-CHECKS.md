# Oaken Path — Cohesion 0.1

10 October 2026. A bounded continuation of the existing prototype, deployed at the same URL and Chrome Profile 1. This is not a Steam release.

## 1. Reconciled baseline

The Design Studio folder contains handoffs, not the running game. Active source remains in the original Codex workspace's `outputs` directory. At the start of Cohesion 0.1, neither location was a Git repository; no branch or commit history existed to report. File hashes, source backups and dated release notes establish this baseline instead.

The latest authoritative implementation report is `VISUAL-PASS-RELEASE-CHECKS.md`, dated October 10, following the October 9 work. Its checks are historical evidence for that build, not new results. Current-state/specification notes and the Design Studio handoff were also reviewed. The visible chat inventory showed this as the sole active game implementation; design chats were idle. Six host/local source hashes matched before work, and deployment refused any intervening host change.

Already implemented: layered Canvas scenes, close camp, authored poses/gear continuity, station paths, energy/recovery, purposeful resource transactions, loot/perks/attachments, completed-route controls, version-2 save validation and one desktop companion. Partial: prop handling, animation variety and readable intent. Missing: visible-world inventory layout and an always-accessible current-activity explanation. Ordinary dialogs obscured the scene although the simulation already continued behind them.

## 2. Changes

Only six existing runtime files changed; no new worlds, catalog, engine, save version or desktop configuration.

- Productive camp work keeps its 12-second transaction boundary, with a 1.3-second preparation pose before sustained work. Rest/sleep/fire/companion activities now last 24 seconds. A brief held key pose varies repeated work without granting rewards or changing the simulation clock.
- Departing from a station first rises/turns for 0.8 seconds, then walks back to the pack and packs. This logical transition survives reload. Duplicate Continue remains inert. Re-entering camp clears stale packing presentation, fixing a packed-tent interruption bug.
- Inventory and non-pausing dialogs use a live side panel with the complete scene alongside. Opening a menu does not pause; only Pause does. Forge confirmation uses the same panel convention. Existing equipment icons, rarity accents, HP/energy meters and protected-item rules remain shared.
- A compact current-activity control shows preparation, station travel, sustained work, completion, packing or journey intent, with progress for timed work. Clicking opens its purpose and exact traveler stats. Essential pack/journey/camp/settings controls remain reachable.

Tradeoff: while a panel is open, the full scene is smaller. Closing it restores the normal close view. No additional world renderer or continuous desktop scanning was introduced.

## 3. Verification

- Focused camp tests: bounded movement; reward/cost once on completion; reload/cancel atomicity; tools/water/stock eligibility; existing plots; quilt/preparation; energy recovery; manual Stay; completed-route preservation; duplicate departure and packing reload. Passed.
- Restore regression: validated restored data survives the outgoing page's save callback. Passed with a disposable fixture; the live save was never restored or reset.
- 1,800 simulated seconds at normal 0.1-second steps: travel → encounter → reward → camp → packing repeatedly; 20 departures, cursor 78, level 8, max movement 3.4 pixels/step, valid bounded energy. Accelerated test execution, not 30 elapsed minutes.
- Real disposable-browser checks: inventory/statistics remain live, actual save/reload preserves IDs/progression, and preparation/departure transitions complete. Resizes at 460×240, 920×480 and 360×240 fit without horizontal overflow or clipped panels; primary controls remain at least 36×36. Explicit pause/resume, expand/return, forge cancellation and activity access passed.
- Final frozen-build browser observation passed after 180.077 real seconds with inventory open: simulated clock advanced 180 seconds, cursor 34→41, zero console errors, p95 update/render 1.20 ms across 1,800 sampled frames, JS heap 8 MB. Native comparison preserved level 21, 150 items, 30 overflow, equipment, XP, route cursor and ending choice. All four existing services were active with zero restarts at the check. Accompanying JSON files record the evidence. These checks use a separate headless Chrome profile and localhost:6094 origin, never the user's native profile.
- Native deployment used six matching hashes and a private source/Local Storage backup. The existing authorized scoped helper refreshed only Acre. Its transient launch geometry settled to the established x350/y470, 460×240 rule; unrelated window geometry was unchanged. Moonlight receiver capture confirms the updated native UI. Projector network/audio/display configuration was not changed.

## 4. Evidence and limits

`COHESION-0.1-BEFORE.png` / `AFTER.png`: real 460×240 headless-browser inventory comparison. `LIVE-MENU.png`: sustained live inventory. `PROJECTOR.png`: actual receiver view. `LOOP.mp4`: two-minute actual-simulation snapshot playback at normal sample speed. It schedules manual camp at 48 seconds, low energy at 70 and departure at 106; it is demonstration media, not an unattended elapsed playtest. Coverage JSON identifies shown actions.

Existing weaknesses remain: coarse tent compression/tool swaps; shared ambient body poses; limited facing/turn and creature-death art; simple outcome text rather than item-transfer animation. Preparation reuses unpack poses. Smaller menu-side scenes sacrifice detail for continuity. Supplies/XP/statistics inside some open detail panels are snapshots rather than continuously refreshed values. No physical trackpad/controller, reboot, projector power-cycle, audio-listening or Steam certification was exercised. The prior build's 15/30-minute elapsed reports are not claimed as tests of this pass.

## 5. Blocked work

No implementation blocker. The subsequent preservation addendum established Git and private GitHub source checkpoints; see the root README and docs/RECOVERY.md. Physical input/hardware checks remain unverified; unrelated desktop windows were left alone.

## 6. Next bounded pass

One activity-art pass: cook, sleep and equipped-item maintenance only. Author distinct tool take-out, contact, result and stow frames with shared actual gear anchors; improve the smaller side-panel scene's readability. Keep current transactions, world content and save format frozen. Add one measured loop review before expanding systems.
