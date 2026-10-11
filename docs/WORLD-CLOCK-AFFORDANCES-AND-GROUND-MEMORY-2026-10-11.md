# OAKEN PATH — WORLD CLOCK, AFFORDANCES AND GROUND MEMORY
**11 October 2026 • Morow Design Studio. PROPOSED system contracts, NOT implemented.** Owner direct visual review of P0.9.1: the imported traveler no longer resembles his original appearance/armor, seems to carry a mysterious sign, appears to sit under an extremely tiny chair or outhouse, moves too little and feels visually mixed between 2D monkey/3D traveler/2.5D world. Coherent math, interactions, memory and 365-day calendar now take priority over more art asset packs.

## 1 — What exists (source verified) vs what does not
- P0.9.1 actual Quaternius 65-bone rig, six clips, some mapped gear, three LODs, pond/shore/waterfall, level23/150bag/30overflow and imported journeys preserved, 13 suites. Full modular clothing continuity is incomplete; original identity may look different. Exact visual diagnosis of the "sign"/chair requires live captured still and mesh/socket inspection; do NOT guess the object from words.
- outputs/life-day.js is a 720-second (12 real-minute) optional two-day home-preview with in-world phases and legitimate camp work. It is NOT a durable 365-day year/weather calendar. outputs/environment-life.js has wind, ripples and up to 16 fleeting foot-trace samples (~2 seconds); it does NOT persist ground traffic. outputs/camp-layout.js uses fixed station points and simplified routing, NOT full 3D collision/room/seat/door affordances. outputs/skinned-traveler.js uses custom procedural sitting/sleep transformations and generic Ranger visual layers. These are functional early prototypes, not world physics.

## 2 — THREE DISTINCT CLOCK RESPONSIBILITIES, but ONE simulation
**Oaken World Calendar** — fictional day 1–365, four world seasons, world weather, vegetation/daylight, gradual footprints/ground regrowth, home history. World age and fictional time are persistent, deterministic and configurable. All world positions and persistence use stable source coordinates; changing zoom/orbit is presentation only.

**Real Calendar/Holidays** — optional user-selected locale and IANA timezone for Christmas, Halloween, birthdays or visitor deliveries when chosen. Real holidays fire ONCE on the real-world date, not 13 times in a fast in-world month. Key rare event triggers by (local_real_date,event_id,locale) to prevent replay. Fictional Oaken festivals can repeat every world year. Do not force December snow when fictional biome/season is hot. No need to collect birthday or location without user choice.

**Single 10Hz gameplay clock** — existing battle/camp/loot/inventory transaction owner. World time scale must NEVER multiply combat ticks or grant 365 days of fish/items/XP during fast-forward/offline catch-up. Pause and migration policies explicitly defined; the old 12-minute home preview remains test-compatible until deliberately unified.

### Acceleration tradeoffs (approximate non-leap year)
| One fictional 365-day year in ... | Real duration of each fictional day | Real duration of each fictional season | Assessment |
|---|---:|---:|---|
| 1 real day | 3.95 minutes | 6 hours | Only visual time-lapse/test |
| 1 real week | 27.6 minutes | 1.75 days | Too fast for slow-growth default |
| **1 real month (30 days)** | **1 hour 58 minutes** | **7.5 days** | **RECOMMENDED standard** |
| 6 real months | ~12 hours | 45.6 days | Optional slow/cozy |
| 1 real year | 24 hours | 91.25 days | Real-calendar mode |

**Proposed preset math:** Standard = 1 fictional day every **2 real hours** (1 game year ~30.42 real days; one season ~7.6 real days; 1 fictional hour = 5 real minutes). Slow = 12 real hours/fictional day (~182.5 real days/year). Preview = 12 real minutes/day (365 fictional days in ~3 real days; separate high-speed instant date scrub/365-day test also supported). Changing speed should not jump backward in fictional date, reset save age or move the sun discontinuously. Two clocks never accidentally become two game simulations.

**Time of a real holiday:** real local midnight determines the holiday; world calendar seasonal weather stays as simulated. Optional special decor/visitor uses actual weather and the real holiday context, but no fabricated loot or guaranteed event if saved conditions prevent it.

**Offline proposal:** when the game is closed, compute bounded wall-clock world-calendar drift and analytical deterministic weather/regrowth (a configurable cap). Do NOT settle offscreen encounters, gather loot, XP or foods through a giant replay of 10Hz ticks. Any offline production/crafting/quest completion needs later owner-approved explicit causal policies. Save stable anchors and handle timezone/DST/device-clock jumps carefully; changing system clock cannot dupe events.

## 3 — Weather as one source-world ecology
Temperate test homestead first. Season and local biome/latitude drive base leaf state, daylight angle/length, ambient temperature. Weather front from seeded region, fictional day and sub-day slot determines CLEAR/CLOUDY/RAIN/SNOW/WINDY and interpolated wind, wetness, precipitation and visibility (not per-frame randomness).
- Spring: buds and new grass, thaw, rain and bees; summer: leaves, fruit and insects; autumn: warm gold, dropping leaves, harvested trees, shortening light; winter: **falling and accumulating snow**, frost and footprints, lamplight, snow on roof, colder fire/gear choices.
- Rain makes soil/mud darker and water ripples and splashes; wet footsteps differ from dusty steps; wind moves leaves and grass. Snow is a weather/material layer OVER the persistent underlying trail; melting does not erase source-world memory.
- This contract is math/data for the next pass; actual four-season art/snow accumulation/biome ecology belong to next art-weather pass after persistence is stable. No fake appearance of four-season engine implemented now.
- Weather modifiers to fish/fire/garden/wood only when a legitimate gameplay transaction/weather law is tested; do not mint resources in renderer.

## 4 — Ground memory belongs to the world, not to a shader
Persistent, bounded, versioned environmentMemoryV1 keyed by (regionID, sourceChunkX, sourceChunkZ, cell), e.g. 8m chunk with 0.25–0.5m cells and sparse traffic heat, lastVisitWorldDay and optional constructedSurface. Camera orientation, view recenter, imported route scroll and graphics LOD NEVER mutate this map.
- TRUE foot contact recorded at most once per planted step and minimum ~0.2–0.3m travel, not from actor animation bob, sitting, sleeping or zoom; one daily heat cap stops the traveler dancing in place from instantly making roads.
- Immediately: crush a few blades / kick up dust / leave temporary mud or snowy footprint. After actual repeated trips over **multiple distinct fictional days**: grass presses low, faint earth line appears, later recognizable bare/dirt desire path. Abandonment and regrowth slowly reduce foot-heat; wetness/mud and snow overlay are separate layers.
- Later, if legitimate owned stone/material and construction action exists, traveler can construct **stone pavers/cobblestone** over high-traffic dirt, consuming inventory once with real time/labor. Rendering a stone texture without spending materials does NOT count as building.
- Prototype ONE home-to-pond route. Small 8m spatial tiles bounded and compressed; save/migrate carefully. No save data wiped when source region leaves viewport. Footfall heat doesn't erase saved built paths. Test with 5/20/365 simulated days, 0/5/20 route traversals, weather and zoom change, reload and travel away/back. Show real native before/after path at same camera scale.
- Trail state from actual steps, vegetation from season, temporary snow/water from weather, intentional stone from real construction are separate visually composited layers.

## 5 — Unified object + affordance + actor interaction contract
One logical metre-coordinate frame governs actor actual physical body, chair/seat, door/outhouse, house, monkey proxy and pond. The oversized far storybook traveler is a VIEW-only scale cheat and MUST NOT make a chair or door half his physical size during activities.

For every interaction-capable object store stable ID, physical dimensions/bounds, anchor/transforms, ground/height source, usable sockets/approach points, collision volume, affordance tags, required owned tools/material, usage slots, state/event log and visual LOD. The actor uses:
NOTICE/CHOOSE → FIND eligible target → RESERVE approach → WALK/COLLISION ROUTE → FACE → ALIGN root/pelvis/feet → HAND+TOOL CONTACT → ANIMATE PHASES → commit ONE lawful gameplay transaction → visibly move/save target/world state → REACT/STOW.

**Owner's current P0.9.1 bug report is top priority:**
- Examine real character appearance and gear mapping against saved prior identity, not simply the stock Quaternius Ranger costume. No hidden wardrobe rewrite; sword stays sword at all zooms. Identify the mystery “sign” by actual attachment/socket/draw calls before renaming or replacing it.
- Diagnose whether tiny chair vs outhouse vs another prop; physically correct scale and seat height in metres. Pelvis touches seat plane and feet don't tunnel through the ground; chair MUST NOT hover over the head or swallow the actor. Outhouse is recognizable and human-sized with walkable entrance, or defer it; don't fake bodily needs meter.
- Monkey can remain 2D for now but must share grounding, lighting/shadows, consistent world/metre-based relative scale and coherent orbit/occlusion. 2D/3D distinction is a style choice only when physically coherent.
- Door is a true scene portal/approach that leads indoors, not simply a decorative mesh hiding clip. A seated/sleeping actor and current task object must stay together through all camera LOD changes and save/restores.
- General interactions are generated from small truthful verb/affordance/object-tool animation recipes, NOT arbitrary "everything" affordances or hundreds of unique if-branches. Current fishing/cooking/tending real transactions remain authoritative; unsupported combinations explicitly rejected.

First implemented affordance families should be chair SIT/STAND, house DOOR/ENTER, pond FISH, hearth COOK and walking GROUND FOOTFALL. Expand only when a physical action has eligible object, socket, collision/approach, real state effect and interruption/no-dupe test. No 10k fake emotes.

## 6 — Small, rigorous next implementation slice (P1.0 candidate)
**A. Debug first:** actual saved appearance/armor, held item sign mystery, chair/seat/outhouse identity+size, physical stations and rig contact; owner sees a coherent traveler again. Correct with minimal renderer fixes, no more third-party packs.
**B. Calendar kernel:** versioned worldClock; one day per 2 real hours preset + slow/test alternatives; seasons index, hour, daylight/weather deterministic query; optional real-world holiday hook via chosen locale; 365-day pure simulation test (fast date advancement, NOT 365 gameplay replays), no offscreen loot. Don't require full season art yet.
**C. Ground memory:** bounded versioned source-cell footfall heat and lightweight rendered grass-to-dirt progression on ONE original home↔pond trail, safe reload/restore; no fake stone-path construction yet.
**D. One physical interaction:** seat/pelvis/foot + actor/prop contract and safe route, or if seat blocked solve DOOR or clear gear identification with explicit objective proof. Keep one animation actor, real task, present camp transactions. General affordance registry for only implemented objects, with missing behaviors inventoried separately.
**E. Proof:** 13+ existing regressions, new 365-day/weather/real-holiday deterministic tests, footfalls tied to real movement vs idle, path survives reload and zoom/region, no reward duplication, valid physical chair/prop scale, real 460x240 game footage with behavior and path before/after, ~30FPS, versioned save backup/rollback, preserve level23/150bag/30overflow+88 item defs/imported journeys/Profile1/Deck/Moonlight/Sunshine/KWin/monkey/clock. No alpha-host rewrite, no mass asset downloads, no swap deletion.
Stop after one pass for OWNER visual review. Future: full four-season falling snow/rain weather visual pass; generalized navigation/interiors; stone-path construction, habits/hobbies, visitors; proper fully composited desktop world remains blocked native research separate.

## 7 — Decision statuses
**OWNER-DECIDED:** prioritize math/actions/coherent physical contact over next art pack; ground/spaces retain memory; seasonal 365-day world progression with faster-than-real-time possibilities; real-date holidays should connect; character must be recognizable and cause real visible world change.
**MOROW-RECOMMENDED, NOT OWNER FINAL:** default day = 2h real, year ~month real; season ~one week; two calendars with holiday independent; one home-to-pond persistent source-world trail first.
**IMPLEMENTED ALREADY:** 12-minute optional preview; fleeting 16-foot-trace/wind/ripple; some skinned rig+actual camp transactions/pond; local outing. NOT a saved year/season/weather/world-traffic/affordance system yet.
**BLOCKED:** native composited desktop transparency; raw Quaternius asset-publication legal conflict; owner specific mystery carried sign/prop exact appearance not diagnosable from Git alone.
