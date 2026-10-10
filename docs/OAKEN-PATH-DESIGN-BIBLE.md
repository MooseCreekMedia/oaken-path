# Oaken Path — Game Design Bible v0.2
Date: 2026-10-10
Status: living design reference, not blanket authorization to implement
Owner: Jeff (creative direction); Codex (implementation and verification); ChatGPT Design Studio (design synthesis and bounded handoffs).

## 1. Vision
Oaken Path is a 2D side-on pixel-art autonomous expedition RPG and desktop companion. One persistent, recognizable traveler lives an extraordinary life across changing places. The player tends equipment, goals, priorities, collections and the home, but does not have to micromanage movement, camp, combat, or ordinary life. Discovery, companionship, misfortune, recovery, and crafted possessions accumulate into a visual biography. Delightful to observe, quick to inspect, respectful of other desktop activity.

Core principle: reason to act → preparation → sustained activity → occasional variation → useful result → deliberate transition. Animation, simulation clock, reward timing and user-interface interactions are distinct.

## 2. Status discipline
DECIDED: layered side-on pixel-art main perspective; purposeful behavior; live simulation behind menus; persistent visible equipment and camp; preservation of saves and existing browser/projector deployment; build a rewarding small loop before huge content expansion.
STRONG DIRECTION (not locked): three rolled traveler choices; one primary discovered companion; several window/view modes; growing tent and possible larger interior; Path of connected realms with roads and occasional doors; Atlas and personal memory objects.
EXPLORATORY: rare lifelong events, dynamic injuries and shortages, permanent homesteads, collectible artworks, event replay, vehicles and transport, multiplayer visits, verified global scarcity, marketplace, optional camp snow globe, 1,000 long-term achievements, original movie-inspired journey packs.
VERIFIED BY REPO DOCUMENTS: Cohesion 0.1 report states native game deployed with live side-panel inventory/dialogs, activity status, deliberate camp transitions, 10 Hz fixed-step simulation and 30 FPS canvas render; saves/projector preserved, tests performed. This Studio did not locally verify those runtime claims.
DO NOT infer absent features from an idea or confuse source commits with backups of browser saves.

## 3. Player's two-level experience
At a glance: a little world continues operating while the player works. The traveler fishes, cooks, sharpens equipment, moves through an environment, fights, prepares camp, rests, or enjoys a companion. UI occupies little space; animation and effects remain legible in a small window.
On demand: backpack, equipment, journal, Atlas, current intent, stats, skills, crafting, milestones, behavior policies. Opening panels does not pause simulation unless the player explicitly chooses Pause. Actions that need physical time (heavy armor change mid-battle) queue or require a safe window; information access should always be immediate.
Potential view modes: Desktop Strip (long and unobtrusive), Habitat/Companion Window (square or rectangular miniature camp like a desktop island), Expanded Journey (larger scenic side view), and optionally a separate pet surface. They are synchronized views of the SAME simulation, not separately simulated characters. A snow-globe-like presentation can use layered 2D/parallax or pre-rendered depth; a true 3D game is not authorized or necessary.
Potential speed modes: Normal, Focus (quiet and low effects), Slow, 2×, Pause. Accelerated modes must preserve event ordering/reward integrity. Focus mode is not merely hidden UI; it avoids CPU waste and disruptive notifications.

## 4. Travelers and accessibility
Proposed start: offer three procedural traveler candidates selected from authored compatible body archetypes, ages, appearances, personalities, starting traits, and habits, with a thoughtful reroll policy. Keep one persistent person rather than forcing character creation. Appearance and behavior change naturally with clothing, equipment, experience and stories.
All travelers can be heroes. Mobility aids, prosthetics, wheelchair use, deaf/hard-of-hearing people, non-speaking people and blind/low-vision people may be represented as enduring identities and lived experiences, never as ailments to cure or jokes. Identity is separate from temporary injury. They need credible equipment fitting, traversal rules, scene interactions, communication and assistive options. Avoid implying all disabilities have one universal behavior or that disabilities define personality. Do participatory design/review with relevant people before committing to final mechanics and depictions.
Player accessibility: scalable readable HUD; keyboard/controller and touch-friendly controls; reduced motion/flashes; color-independent status cues; captions, visual sound indicators, adjustable pacing; screen-reader-friendly non-canvas menus where technically feasible; remapping and pause. Avoid inaccessible mandatory timed input. Establish core accessibility foundations in architecture early; don't falsely claim full support before testing.

## 5. Decision engine and sustained activities
Each activity has: intent, eligibility (tools, terrain, skills, materials, safety), setup state, sustained animation state, simulation transaction points, optional contextual beats, outcomes/costs, completion/cleanup, interruption and resumption rules. The traveler must understand why the current action is being performed and can show the player a short reason.
Priorities: imminent danger; critical survival; explicit player policy; committed goal; useful opportunity; personality-driven leisure. Use hysteresis/minimum commitments and cooldowns to prevent random thrashing.
Example cooking: hungry → get supplies and cookware → make food with proper animation and time → possible small accident or monkey interference (not constant) → food stored/eaten, costs deducted once → clean up. Opening inventory never stops the pan animation or doubles the reward. Separate visual duration from resource settlement timing.

## 6. Fortune and adversity — the unexpected life system (NEW)
Oaken Path should contain occasional meaningful surprises. Examples: weather strands traveler; pack tears; water runs low; a boat springs a leak; a tool breaks; a traveler gets lost; a fall causes a sprain or broken leg; a friendly stranger offers a lift; a location becomes unexpectedly beautiful; a small discovery changes a quest. These outcomes must respond to actual biome, activities, weather, equipment, skills, and prior state. They must not feel like arbitrary punishment every five minutes.
Event candidate contract: event_id, context conditions, severity category, base frequency/weight, modifying factors, probability guardrails, cooldown, repetition cap, recovery route(s), effect on current plan, story/journal payload, and safety fallback. Use a seeded PRNG and recorded event identifiers where practical for reproducible tests and memories.
The first playable version should have only a handful of LOW-STAKES contextual events, such as rain, damaged equipment, temporary fatigue, food shortage, finding shelter, and a helpful passerby. Major injury simulation follows after accessibility and recovery design. Tune from observed playtime, not invented final probability claims.
Adversity design principles: meaningful but infrequent; player-configurable; legible cause and remedy; no permanent unresolvable softlocks; no high-risk surprise while minimized unless explicitly enabled; no needless survival micromanagement; every stalled route offers alternatives. Challenge settings can include Cozy (no serious injuries/critical shortages), Balanced, and Harsh, with control to disable specific adverse events or let the traveler recover automatically.
Nonfatal continuity: character should not die permanently in default play. Injuries impose practical limitations and new goals (seek aid, fashion crutches, change route, rest, buy supplies), with time and environmental differences. If an injury restricts mobility, replan activities and transportation instead of playing a perpetual failed walk animation. Always give a viable path to progress, whether self-supported, social, magical or technological as appropriate to that world. A recovery story might take in-game days but never require real-world days of unavoidable watching.

## 7. One world, changing contexts
World recipes describe palette, climate, terrain, architecture, sounds, activities, resources, technology/magic rules, enemy/character families, available transport, events, authored narrative beats, encounter density and item affordances. First create an original cohesive region and a full loop before multiplying worlds.
"The Path" is a proposed network of roads, thresholds and doors connecting different places and possibly realities. Each change needs a discoverable reason and consistent departure/return rules. Stable location IDs and seeds let players revisit a remembered lake or later construct a homestead there. Worlds may force different build choices (scarce gun ammunition, weather, water, traversal barriers) without arbitrarily taking possessions.
World progression should alternate travel, exploration, danger, safe rest, purposeful longer stay, and occasional extraordinary transition rather than constant portals or random fights.

## 8. Movie and media influence / developer journey importer
We want original journeys that evoke story grammars and aesthetic qualities of cinematic works (e.g. isolation and architecture, zany comedy, farming and cosmic distance, unusual hospitality), NOT unlicensed reproduction of copyrighted scripts, characters, costumes, distinctive props or film locations. Real landmarks can inspire original worlds subject to their own rights and restrictions.
Proposed developer-only content pipeline: permitted source (licensed script or user-authored synopsis/notes or legally available metadata) → extract abstract themes, color relationships, story beats, activity affordances, hazards, costume/prop categories, traversal options → editable Journey DNA draft → rights/provenance review → coherent original names/assets and rules → simulation validity/coverage tests → content-pack preview and manual approval → publish. Do not build an automatic unauthorized full-movie downloader, script scraper, or an unreviewed AI-to-production publishing pipeline.
Early scope is a JSON schema and one hand-written Journey DNA example, not live AI ingestion. Palette sampling from owned/licensed stills can be explored later; derived atmosphere is not license to recreate protected designs.

## 9. Items, loot and builds
One item definition system covers armor, weapons, tools, collectibles, furniture, vehicles, ingredients, companions' objects and historical artifacts. Separate rarity from power, quality, historical significance, condition and provenance. Fields: stable ID, category/slot, materials, quality, rarity, condition/durability, affixes, attachment slots, traits/effects, look/sprite binding, world source, owner/creator, crafting recipe and optional history reference.
Visual equipment is fitted modularly to consistent body/pose rigs. Cloth, leather, armor, shield, belt, boots and helmets should visibly differ. Balance choices around the skills and circumstances of a traveler, not a universal highest number. Resource consumption/crafting rewards occur exactly once per successful simulation outcome. Introduce tiny, coherent loot sets first, expand systematically.
Rare globally numbered objects and player trading would require verified online issuance, authoritative ownership, antifraud, policies and platform review; not in prototype scope.

## 10. Camp, habitat, homestead, companionship
Camp has a physical setup/pack-up process with a stable camera and readable stations. The world continues while UI is open; players can take quick control of inventory or use quick rest. The fire, pot, bedroll, crafting tools, plants, trophies and furnishings are persistent and upgradeable. The player can recognize the traveler's past by looking around.
Potential magical larger-inside tent grows with travel and collections; exterior and interior are synced views, not simultaneous independent timelines. Future homestead mode lets the traveler elect to settle and autonomously garden, cook, craft, invite visitors, and maintain a home without losing the ability to leave.
The primary pet should be individually encountered and memorable. The monkey is an early prototype concept; some players may befriend other species. Companion expressions and multi-minute activities matter more than constant bouncing. A separate desktop island/pet view must use shared state; do not duplicate pet inventory or simulation clocks.

## 11. Memories, trophies, map and achievement history
Persist Atlas routes, biome/elevation metadata where available, camp locations, discoveries, encounters, travel distance, relationships, useful events, crafted artwork and item provenance. Record curated event snippets (seed, time, positions, equipment, outcome, and optional snapshot reference) rather than full continuous video.
A trophy can show a still/small encounter recap; deterministic replay of real fights requires later, explicitly recorded events and replay-compatible simulation. Do not claim it is just a cheap UI button.
Long-term creative objects (tapestry, paintings, souvenirs) can accumulate visual progress over visits. Preserve the user's and traveler's history across years with versioned save migrations and backup/export. 1,000 achievements is an aspirational lifetime content target; design category taxonomy, counter/event hooks and notification restraint early, not 1,000 handcrafted achievements during alpha.

## 12. Social life and online future
Occasionally encounter helpful or memorable NPCs. Potential later options: visit another player's selected public camp, inspect builds, friends and relationships, asynchronous battle and market. Everything requires privacy controls, moderation, secure ownership and opt-in. Prioritize an excellent offline-capable single-player product first.

## 13. Simulation and data architecture contracts
Keep engine technology and existing deployment intact until evidence justifies a rewrite. Maintain distinct layers for:
- authoritative sim state and fixed-step clock;
- decision/goal/activity state machine;
- world/travel/encounter definitions;
- inventory, equipment and resource transactions;
- contextual events and seeded randomness;
- history/Atlas/achievements;
- rendering, sprite layering, effects and UI projections;
- persistence, schema versions, migration, export/restore.
Use stable entity and event IDs; deterministic tests and fixtures; event/cooldown guards; bounded queues; idempotent rewards; save/reload halfway through activities; never double-settle resource costs or outcomes. Modes and windows read projections of common state. Persistent game save separate from developer scenario files and private account secrets.
Mathematical tuning: define in-game tick rate, bounded needs/regen, probability per eligible interval, encounter pacing, reward economies, injury recovery limits, travel time, and item affix budgets as DATA with tests and observable diagnostics. Do not embed undocumented magic values across many modules. Avoid offline risk/consumption simulation until explicitly defined.
Design for low resource usage with visibility-based rendering throttling, focus profile, bounded scene assets and no mandatory continuous remote AI calls.

## 14. Visual research takeaways
Lootborne: unobtrusive corner autobattle and item-synergy depth. Lootun: rich management is useful when expanded, too visually dense for a permanent companion view. Backpack Battles: let physical item layout and interactions matter. Loop Hero: autonomy succeeds when player choices stay consequential. Desktop Heroes: side-on taskbar adventure with immediate inspection and click-through/virtual-mode ideas; avoid obligatory party of four. Ropuka's Idle Island: tiny floating habitat, legible at a glance and charming after a glance away. Rusty's Retirement: gentle recurring tasks in a work-friendly strip. Tiny Pasture: low-attention companions and a separate deeper management interface.
Adopt a small "living habitat" view plus richer expandable journey/inventory views, not three disconnected games. All borrowed designs must be original. Steam pages are references for product research, not licensed art assets.

## 15. Phased implementation and release gates
PASS 0 — State reconciliation. Inspect actual current branch, saves, deployed runtime, open Codex tasks, window config and existing tests. Never clobber concurrent edits. Maintain private Git backups and separate local native save/environment backups.
PASS 1 — Architecture contracts and vertical slice. Codify a small set of data schemas/interfaces, event journal, activity eligibility/transitions, view projections, placeholder art asset contract and one complete tested travel→chance→response→reward→camp→continue loop. Keep actual game playable and low resource. One bounded chance event and optional disable switch; no severe injury yet.
PASS 2 — Character and activity art. Improve cooking, sleeping and equipped-item maintenance poses; shared gear anchors, animation transitions and close/small-window readability; test with established sim rewards unchanged.
PASS 3 — Limited progression package. One differentiated armor/weapon subset, two related crafting paths, meaningful loot comparisons, affixes if underlying item model supports them; save/reload and visual continuity.
PASS 4 — Habitat + memory. One pet, camp object growth, Atlas event card/snapshot, one evolving tapestry/artwork path, unobtrusive presentation.
PASS 5 — Authoring pipeline. First importer schema and editor for original developer-owned notes, original Journey DNA pack, simulated world variations, rights check and preview; never unauthorized film-script scraping.
FUTURE — severe and accessible injury/recovery, lifelong event history and long-term saves, homesteads, transport, social/cross-player and marketplace.
These are dependencies and goals, not a single Codex job. Acceptance of each pass requires tests, real saved-state recovery, before/after visual evidence, performance observation, commit/push and local-backup status.

## 16. Current repo baseline and protection
Private GitHub: https://github.com/MooseCreekMedia/oaken-path
Known last verified remote main before this Bible: 4fc688a02863d6450755018998c044dea1f05c95.
Project as documented by Codex: /home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300. Native game uses Chrome Profile 1 at http://127.0.0.1:6090 with save key oaken-path-v1. Git does not back up the native Chrome profile, Sunshine/Moonlight settings, local services, sessions, or installation. Consult docs/RECOVERY.md, docs/WORKFLOW.md, and outputs/COHESION-0.1-RELEASE-CHECKS.md for authoritative tested-state evidence.
Never force-push/reset/clean shared worktrees, broadly restart browsers, rewrite projector settings, or expose private save backups to GitHub. Design Studio notes in this document do not imply local Deck deployment or feature completion.

## 17. Decisions requiring future refinement
Traveler candidate count/rerolls; precise character art rigs and disabled protagonist representation; travel destination/door rules; severity and frequency/event toggles; resource and healing economy; encounter retreat/defeat rules; three viewing modes and true native floating-window feasibility; integration of native accessibility and controllers; save format for years of history; later trade/market security, rights model and online permissions.

## 18. Definition of success
Run Oaken Path for 30 minutes while working; understand what the character wants; enjoy their cooking/fishing/fighting and contextual surprises; inspect a sword without halting them; meaningfully choose a policy; return to a persistent, personally meaningful camp and Atlas; safely close/restart/recover. A traveler who encounters a problem finds a reasoned path through it. No feature should make the little life feel more random, fragile or demanding.

## Studio notes — October 10, 2026 (ongoing interrogation)
See [Play-Doh Experiments and Traveler Agency](DESIGN-STUDIO-PLAYDOH-EXPERIMENTS-2026-10-10.md) for the recent decisions on a tiny desktop scale, magical-window traveling diorama (option B), two cooperating simulation/director layers, traveler autonomy, nonviolent progression, rarity/economic taxonomy, player encounters, and four reference-game recombination thought experiments. This companion document is exploratory; its questions and examples are **not automatically decisions or approved implementation work**.


## Studio update — Lifelong cinematic journeys and physical autobiography (October 10)
DECIDED direction: Oaken Path's satisfying autobattle/loot/camp loop remains the engine of attention, within a tiny, beautiful, observer-first magical window to a very large authored/procedural world. Each persistent traveler carries artifacts and other possessions across themed journeys, and retains accumulated history long after any chapter ends. Proposed long-term progression culminates in a visually evolving personal home/homestead full of collectibles, skills and cross-world technology. View modes should include tiny glance, normal watch, close detail and expanded/fullscreen inspection on one simulation. Long journeys need pacing and authored landmarks as well as dynamic encounters—not hours of meaningless repeated walking. Beautiful action grammar is central: explicit approach/tool/body pose, sustained activity, context-sensitive response and lasting result. Privacy-aware optional fourth-wall antics can add personality.
See [Lifelong Journey, Homestead, Action Grammar & Camera](LIFE-CHAPTERS-HOMESTEAD-ACTIONS-CAMERA-2026-10-10.md) for the detailed 60-hour fantasy-journey/importer thought experiment, three-clock model, camera distances, prop interactions, backpack provenance, house expansion, and unresolved design decision about permanent versus mobile home. This is a working design, not a delivered feature or instructions to reproduce licensed fiction.


## Studio decision — Connected homestead and traveling shelter (October 10)
DECIDED: The traveler may have BOTH a permanent evolving homestead and a magical expandable portable tent/camp, and these spaces are meaningfully connected (Option C). See [Hearth & Waytent Relationship](HEARTH-WAYTENT-RELATIONSHIP-2026-10-10.md). Provisional concept: a fixed memory-filled home, a smaller portable extension with a bounded field stash and familiar interior, and possibly an earned conditional connection/door. Exactly how freely one can reach the other remains undecided. Nothing in this entry authorizes new gameplay code or invalidates the existing save/preservation controls.

## Studio update — Individual travelers, cinematic entry ritual and reference kitbashing (October 10)
STRONG DIRECTION: initial traveler candidates should feel radically individual through independent randomized appearance, temperament, mobility/assistive configuration, life goals, talents and home aesthetic, with distinct history-based identity developing over years. Player influence should emphasize build priorities, home direction and selection of long-form cinematic journeys, while the traveler autonomously fights, loots, rests, works and grows. Living home identity: magical in-between structure/companion, neither simply creature nor pure machine (C). OPEN: film-night/falling-asleep as a journey-selection ritual and whether visited worlds are physically real, dreamed or intentionally liminal; respect existing progression continuity. The Play-Doh design notebook now includes a **literal visual study workflow** using external attributed reference boards and original/CC0 placeholders, with provenance/rights tracking before public use. See [Play-Doh Experiments & Traveler Agency](DESIGN-STUDIO-PLAYDOH-EXPERIMENTS-2026-10-10.md). AI copyright review cannot guarantee clearance.
