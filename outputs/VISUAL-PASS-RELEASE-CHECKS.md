# Visual camp pass — release checks

10 October 2026. Implemented at the existing `oaken-path.html` URL. The improved camp/animation slice is a prototype, not an accepted Steam v1. Elapsed engine/browser checks and native service soak are complete.

## Completed implementation

- Wide 460×180 camp, close articulated traveler, cropped side tent, seat/fire, owned bedroll, supported workbench/water station and existing planters. A bounded rack preserves owned favorite keepsakes, with recent trophies as fallback. The camera stays fixed; tasks move through station paths rather than choosing an action-position teleport.
- Original shaded body source and exported PNG/JSON atlas: 21 tags, 85 frames including aliases/holds, 45 unique pose rows. Walk/leftward walk, sit/rise, stir, roast, fish, bend/tend, maintain, unpack, horizontal sleep, strike/block/hit. Shared actual head/hair/pack, custom item recipes, colors and attachments remain layered. Equipped gear stays visible when stowed, including fishing and sleep; weapon light uses the same authored pose/event anchor.
- Arrival → movement → timed work → finishing; walking back to the tent → four-second packing → travel. Repeated Continue is inert during departure; cancellation preserves uncommitted inputs; logical work/packing resumes after save/reload.
- Real HP/energy/coins/level/rank in a compact clickable strip. Original rank titles derive from level. Primary controls are at least 36 CSS pixels. Exact values and recipe/skill explanations are click-accessible; optional panels dismiss back to the scene. Expanded canvas uses integer scale.
- Bounded energy and autonomous recovery, fish/cook/roast skill outputs, harvesting existing plots/gardening XP, one useful field quilt recipe and three-encounter current-item preparation. Existing loot, perk, attachment, sale, forge and story systems remain in place.
- Lake/shelter/neon comparisons, foreground/background value separation, contact shadows, cached light masks, sparse weather/wildlife, clock-driven moon position/phase and world-only water highlights. Calmer motion lowers ambient movement without changing rewards.
- A restore reliability fix discovered in the isolated UI test: the outgoing page now suppresses its old pagehide/interval save after writing a validated restored state. The corrected restore survived two reloads. No restore/reset was performed on the live save.

## Milestone disposition

| Milestone | Result | Evidence/limits |
|---|---|---|
| Reference and organization | Complete; motion reference limited | VISUAL-PASS-ART-DIRECTION.md. Official store presentation/screenshots inspected; complete reference walk/attack trailer cycles are not claimed. |
| Camp composition and HUD | Complete | Native-grid compact comparison, real browser geometry/stress fixture, actual receiver capture. |
| Character acting/transitions | Implemented; polish partial | Authored poses, path/packing tests, contact sheet and silent clips. Tent folding, tool take-out/stow, turning and creature death remain simple. |
| Purposeful work/autonomy | Complete | Atomic reward/cost and resource tests pass; 900.042-second normal-speed engine run passed. |
| Layers/light/atmosphere | Complete prototype slice | Lake/cave/neon day/night sheet. Reflections are stylized world-only highlights, not a physically accurate optical system. |
| Release verification/deployment | Complete within stated scope | Hash/save/window/UI evidence below; 15-minute engine/browser checks and 30-minute host soak passed. |

## Focused verification

VISUAL-PASS-FOCUSED-CHECKS.json records nine passing checks on the frozen runtime:

1. Existing save validation/rejection, overflow/IDs/imported refs, completion/manual-stay controls, ending effects, skill/tool/attachment continuity and a 15-minute normal-step simulation.
2. Station motion bounded to 3.4 pixels per 0.1-second step; work completion/reload/cancel atomicity; stock/tool/site eligibility; existing crop harvest; quilt/preparation; recovery/departure; completed-route preservation. Packing walks back, duplicate Continue does not restart it or consume another meal, and packing reload completes.
3. Valid restore remains the stored state when the outgoing page tries to save.
4. Custom staff/attachments preserved across all 21 pose tags; unarmed state stays unarmed; held/stowed light follows the changed hand side; body cache remains bounded.
5. Finite renderer geometry across ten existing biomes, day/night and actions, with bounded caches.
6. Six complete route/build simulations. The 288-encounter route took 6,509.6–7,037.9 simulated seconds; 0/4/6 retreats for striker/warden/hearth. The 72-encounter route took 1,621.5–1,643.1 seconds, no retreats. Equipped IDs remained intact. These are accelerated isolated simulations, not live playtime.
7. Saved appearance/attachment/merge inheritance and independence from later catalog color changes.

Final targeted redraw checks also passed dry/wet camp-site cache separation and bounded backgrounds across 40 sites, plus finite renderer geometry after the final drawing changes. Atlas rebuild was byte-identical.

UI verification: mouse-only statistics, backpack open/close, departure, settings, calmer motion and expand/return were exercised. The 460×240 CSS stress fixture contained 150 items plus 30 overflow, level 50, HP/energy 1, a long name and 999,999,999,999 coins. It fit without page overflow; exact values remained available. The test used an isolated localhost:6093 origin; the temporary tab/server were closed. Expanded canvas measured approximately 920×360 at 2× scale and all primary controls measured at least 36×36. Tiny decimal layout rounding in the provider was below one CSS pixel.

The browser provider downsamples its screenshot payload to 307×160 despite a measured 460×240 CSS viewport. VISUAL-PASS-BROWSER-COMPARISON.png labels that limitation. VISUAL-PASS-COMPACT-COMPARISON.png uses unscaled 1× renderer scenes with schematic UI framing; it is not presented as a browser screenshot. The separate pose/lighting sheets also use native renderer pixels.

## Timed checks and performance

The real-time engine fixture passed after 900.042 elapsed seconds: cursor 0→40, level 1→5, five tools acquired, automatic recovery/departure and bounded HP/energy. The real browser fixture also passed after 1,001.722 elapsed seconds, reaching level 6 with 27 pack items, no console errors, 2.20 ms p95 over 1,800 sampled frames and a 7 MB JS heap. The native soak passed: 1,800 elapsed seconds and 31 samples, all four services active with zero restarts. Required distinction: the 15-minute real-time engine fixture uses a stubbed DOM and normal 0.1-second steps. The 30-minute host soak observed the user's completed camp and existing Chrome/QML/services, preserving the live completed route. It is not a 30-minute active native expedition test. The separate memory-only real browser fixture ran normally from one initial departure click, without debug rewards or camp commands.

VISUAL-PASS-SOAK.json records aggregate Chrome RSS of 2523.5–4350.0 MB and QML RSS of 36.0–36.8 MB across the native soak. Chrome includes unrelated user pages; no isolated game-memory conclusion is drawn.

Compact in-app samples before final freeze ranged about 0.8–3.4 ms p95 update+render, below the practical 8-ms target; final-build measurement was 2.20 ms p95 and 7 MB JS heap. Browser JS heap must be reported separately from aggregate host Chrome/QML RSS. Native-window JS heap and isolated GPU utilization are not available through the current controls.

## Deployment and preservation

Only 13 owned runtime/atlas files were deployed. VISUAL-PASS-DEPLOYMENT-HASHES.json records matching local/host SHA-256 values. Original Chrome Profile 1, URL, save key/version and IDs remain in use. Private pre-pass local/host backups are retained under work/.

Final comparison preserved level 21, 150 items, 30 overflow, equipped gear, XP, route cursor and ending choice. Final read-only comparison after the timed checks passed. Food, wood, scrap, camp skills and the clock may change through authorized autonomous camp work; these are not reset.

The scoped, previously authorized Acre-refresh helper gracefully refreshed only the game. Unrelated geometry remained unchanged. Read-only KWin audit confirmed one Acre, clock, Lootborne widget and companion; the final audit found no Greenhouse Loop window, so it was left alone; Acre settled at x350/y470, 460×240, and companion remained above. The initial launch snapshot can precede layout-rule settling; the settled audit is authoritative. No network, audio, monitor layout, Sunshine/Moonlight configuration or unrelated video/window was changed. Native receiver capture confirms the new camp reaches Moonlight.

## Review media and remaining work

- VISUAL-PASS-CAMP-2MIN.mp4: uncut two-minute camp fixture, cooking five meals and catching fish/skill XP. It stays in camp with the same actor/gear.
- VISUAL-PASS-JOURNEY-2MIN.mp4: travel, combat/loot, unpacking, useful cooking, low-energy sleep demonstration, walking back and packing/departure. Manual camp, low energy and departure are scheduled fixture inputs. Both clips are captured faster than real time from actual simulation snapshots and played at normal 10-frame/second sample speed; they are not elapsed playtest evidence. Calendar advances one game minute per simulated second. VISUAL-PASS-PLAYBACK-COVERAGE.json records the action coverage.
- ASSET-PIPELINE.md describes editable sources/export and names placeholders. Shared rest/roast/pet poses, coarse prop folding/stowage, limited front/rear turns and basic creature recoil/defeat remain. Fine tent occlusion, richer per-family acting and commercial pixel-art detail are later polish. Existing desktop companion behavior/customization/recall is preserved; no second overlay or new scanning was added.

No implementation blocker is known. Physical reboot, projector power-cycle/reconnect, audio-listening and controller certification were intentionally not exercised. Movie imports, new transport systems, marketplace/multiplayer and native Steam packaging are outside this visual assignment. Existing finite original journeys remain the content baseline.
