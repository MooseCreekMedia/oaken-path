# Oaken Path — Design Studio: Play-Doh Experiments and Traveler Agency
Date: 2026-10-10
Status: live design synthesis. NOT a controlling implementation assignment or a claim of shipped features.
Canonical companion: docs/OAKEN-PATH-DESIGN-BIBLE.md

## Purpose
Capture Jeff's narrated design interrogation and repeatedly break down reference games into reusable ingredients, remix the ingredients into distinct Oaken Path experiments, then test each against tiny-desktop readability, years-long continuity, autonomy, rarity/economy, accessibility, technical efficiency and player agency.

## Explicit decisions from the latest design conversation
- DECIDED: Oaken Path is a **tiny desktop companion**, not a game demanding active play or a huge RTS screen. Detailed armor, equipment, grass, animation and distinct character identity remain readable at small sizes. Multiple viewing sizes or modes are desirable: walking, camp/habitat, focused/zoomed.
- DECIDED: The floating/rotating miniature is **a magical window onto an enormous world** (option B), not a physically literal tiny planet whose geography must contain everything. A drone-like camera follows the traveler's actual world position; scenery enters and exits as the authored/procedural journey advances. Miniature window may rotate/zoom with legibility safeguards.
- DECIDED: Keep **world simulation** (what is possible and true) separate from **journey director** (why and where the journey goes; continuity, narrative commitments).
- DECIDED: One persistent character, whose personality matters. The player **influences/tends rather than micromanages**. Autonomous behavior continues during the player's work. The traveler can sometimes ask for optional help, with nonblocking policy fallbacks.
- DECIDED: Their life lasts for years of real-world use: lifelong history, birthdays/holidays, evolving identity, keepsakes, relationships, different chapters and interludes. No forced reset or permadeath in ordinary/default play.
- STRONG DIRECTION: One of a few generated traveler candidates at the start; one persists. Initial abilities and tastes constrain natural behavior but should not forbid later personal growth. Different builds/life paths (combat, trade, charisma, crafting, peaceful exploration) must all be meaningful.
- STRONG DIRECTION: The on-screen world must reward attention *regularly*, not leave the user watching nothing for an hour. Events include loot, oddities, decisions, visually pleasing behavior and life moments, with a long tail of genuinely rare discoveries. Keep the quiet pastoral cadence too.
- STRONG DIRECTION: Lots of item variation, surprising and sometimes silly looks and affix effects (e.g. a chicken helmet that is visibly absurd but genuinely powerful), occasional statistically extraordinary combinations and provenance/history.
- STRONG DIRECTION: Potential asynchronous encounters with other players' travelers, camps, gifts, recipes, cooperative acts and trade, but without mandatory babysitting or consentless theft of valued objects.
- EXPLORATORY: Online globally numbered finite editions, live marketplace, player-to-player community, anonymous/passive crossroads, camera transitions into magically growing tent, geological cutaways, travel vehicles from relevant original/authorized journeys.
- NOT DECIDED: Pacing numbers, whether automatic trades can irrevocably execute, marketplace platform, item issuance quantities, specific UI mechanics, full 3D vs hybrid scene.

## Reference-game disassembly — ingredients, not copied content
- **Lootborne**: minute-scale idle autobattle loop; gear and elemental synergies; build refinement and asynchronous competition; tiny desktop footprint; market and bound/tradable classification. Beware market complexity, idle monotony and player overload. Reference: https://store.steampowered.com/app/4335620/Lootborne/ . Note: Steam community patch notes supersede older static market policies.
- **Lootun / Diablo**: escalating itemization, affixes, enemy families, enemy-specific drop pools, surprising set/skill builds, satisfying reward reveals. Beware numerical inflation and pure combat dependency.
- **Backpack Battles**: physical inventory composition matters; adjacency/synergy instead of simple highest-stat equipment. Borrow interpretable packing tradeoffs, not constant spatial micromanagement.
- **Loop Hero**: traveler acts independently; changing route context leads to different encounters and environmental consequences; repeats have purpose. Borrow contextual interactions, not an eternally repeating tiny road.
- **Ropuka's Idle Island**: miniature desktop habitat, simple persistent micro-behavior, low-demand companionship. Borrow immediacy of a living sculpture, not a static decorative world.
- **Rusty's Retirement / Tiny Pasture**: unobtrusive ambient work/life cycles, tending, small discoveries, companions and visual progress. Borrow reliable rhythms, not endless chores.
- **Desktop Heroes**: lightweight desktop-side character motion, low-contact adventuring, glanceable progression. Keep small-screen legibility.
- **Replaced**: layered cinematic 2.5D pixel art, striking environmental lighting, scene depth and silhouettes. Borrow craft principles, not assets/IP or AAA budgets.
- **Minecraft**: multiple valid player motivations in one ruleset, interactions from reusable materials/entities, replayability by agency.
- **Frieren** (story inspiration): the years after the epic; mundane relationships, time, memory and meaning between heroic milestones. Borrow cadence/themes, not characters/plot.
- **Oaken Path's own previous design**: meaningful camp, backpack/equipment visible, monkey, worlds from an importer, magical larger-inside tent, memories, original journeys, multiple windows and long-lived traveler.

## The recombination engine — general hypothesis
Rather than author millions of unique event scripts, compose a bounded number of trustworthy mechanisms:
1. World entities have location, properties, roles, affordances and persistent identities.
2. Actors have personality, traits, mobility/communication capabilities, preferences, goals, resources, equipment, and relationships.
3. World simulation resolves eligibility and outcomes of weather, logistics, combat, trade, crafting, meetings, disasters, caregiving and chances.
4. Journey director preserves the story's commitments, present scene context, suitable pacing and coherent consequences; it selects/weights eligible events without overturning world truths.
5. Presentation projects truth into the tiny animated traveling diorama, zoomed activity/camp scene, monkey surface, and optional inspection panels.
6. Memory records consequential changes, relationships and possession provenance so the biography can be browsed after years.
7. Data-driven journey and item authoring adds content by recipes, validated taxonomy, reusable mechanics and new art; no constant expensive generative-AI runtime dependency.
Combinatorial possibility is not sufficient by itself: state dependencies, continuity, pacing, tests and authored specificity turn combinations into memorable events.

## Four thought simulations — rival fusions
### SIM A — The Chicken Crown Journey (Lootborne × Diablo × Backpack Battles × Replaced)
A traveler walks through a luminous rainy forest. A small choice/encounter is handled autonomously. They find a comically large chicken helmet: poor for stealth but unusually strong against lightning, and it visually replaces their headgear in walk/camp/encounter animation. A feather charm in the pack complements the helmet, affecting a craft or interaction in addition to combat. They decide whether to wear it based on personality/policy, not automatically by highest score. If it is extraordinary, persist seed, source, roll, cosmetic recipe and acquisition event. The user can inspect when free. Test: interesting 3–5 minute attention cadence without forcing user input; visible meaningful gear; believable rolls; item balance; no unowned global scarcity claims.
### SIM B — The Gentle Caravan (Frieren × Rusty's Retirement × Loop Hero × Minecraft)
A nonviolent traveler finds a damaged merchant wagon on a mountain pass. Storm, wheel damage and route availability interact. They forage/build/find tools, lend help, earn a rare dye or recipe, and remember the merchant. A wheelchair user could choose a navigable service road, workable accessible cart route, lift or assisted option; no essential destination assumes a walk/climb ability. A later journey crosses the same merchant at a port; relationship changes terms. A rainy day becomes calm work and camp. Test: an equally rewarding path without combat; continuity of locations and relationships; no endless wheel-fixing loop.
### SIM C — The Little Living World (Ropuka × Desktop Heroes × Replaced × Oaken Path)
On desktop, a floating window shows a small path, nearby grass, distant mountains and tiny traveler always readable. Rotate or zoom to inspect a scene section, not spin a literal planet. The same game enters a recognizable camp when activity calls for it; a cutaway of the growing tent shows possessions and a half-finished tapestry. Monkey sits in a separate unobtrusive desktop surface and retains identity; no second reward clock. World scenery scrolls while position/seed and landmarks remain persistent. Test: legible at 460×240, low GPU burden, no conflicting travelers or double progression.
### SIM D — Crossroads and the Curious Market (Lootborne asynchronous systems × Diablo rarity × pastoral traveler autonomy)
The journey director schedules a social crossroads. Two players' travelers may appear as asynchronous verified snapshots with cosmetics, public biographies and opted-in market stalls; no requirement both be online. A traveling crafter offers an uncommon recipe and a rare piece of material. Trading policy: may propose items by category/value, never trade bound, equipped, favored, sentimental, unique, or real-money-valued items without explicit opt-in; use secure server authority and reversible offers/escrow where appropriate. For the first prototype, simulate local NPC-to-NPC offers; online ownership and finite minting only after a trusted backend exists. Test: feels organic while truly safe and abuse-resistant.

## The 'chicken helmet' item data thought experiment
An item can be funny-looking and genuinely useful: type=head; base_template=absurd-plumed-helm; provenance=original world/scene; appearance_recipe=helmet sprite/model anchors; rarity=rolled tier; quality=rolled values; affixes={storm-ward, flock-signal}; quirk={clumsy-stealth}; interaction_tags={feather, funny, ceremonial}; history={found_at, seed, journey_id, timestamp}; permissions={tradable policy and binding}; condition; serial if online authorized. This is an example schema, not live content.
Meaningful rarity tiers:
1. Common material/content baseline.
2. Uncommon craft/encounter/environment context.
3. Exceptional **stat and modifier combinations** with unique aesthetic or play consequences (not a fabricated global limited edition).
4. Provenance-rich finds valuable because of story/history or cosmetic uniqueness.
5. Truly globally scarce numbered editions require authenticated server issuance, transaction audit, bot defenses, fraud handling, backup/restore and policy. Never present a local RNG item as one of only N worldwide.
Let pacifists obtain interesting rewards by discovery, trade, social relationships, crafting and caretaking—not merely inferior versions of combat drops. Ensure no universal mandatory loot chase and no pay-to-win pressure.

## Attention without exhausting a working person (candidate tuning, NOT decisions)
Multiple layers of 'something happened':
- Micro animation/ambient world change visible almost constantly, low cognitive demand.
- A small legible activity beat or discoverable object perhaps every ~2–5 minutes of eligible play.
- A more significant outcome (new item, skill, relationship, obstacle, location) every ~10–30 minutes, varying with journey.
- Truly extraordinary objects and long-term events remain rare over weeks/months of ordinary use.
These are suggested tunable ranges, not promises or manipulative fixed reward schedules. Player-selected quiet/focus mode reduces notifications, not necessarily rewards. Avoid constant red alerts or fake pressure.

## Character agency and player role
The traveler is a person influenced by the player, not a remotely piloted avatar. Player controls policies such as safety appetite, combat avoidance, loot preferences, social willingness, trade constraints, gear goals, camp priority and expedition direction. The traveler makes local decisions using personality and context; they can ask for occasional optional help but always have a bounded autonomy fallback if ignored. No UI demand should block desktop work. Changes in lifestyle, skill and personality accrue slowly; initial identity does not rigidly lock a person into perpetual violence or disability-as-deficiency.

## Narrative/importer contract thought experiment
An offline-first developer authoring flow can ingest developer-written notes, owned documents or licensed source material (movie/anime/screenplay) with provenance; extract scenes, originalizable character archetypes, world rules, object categories, loot pools, foods, clothing, enemies, travel modes, social possibilities and story milestones; map them to currently supported mechanics; flag missing asset/actions/routes; build new original, rights-cleared structured journey packs; validate deterministically; preview; approve. No unlicensed film/script scraping or direct publishing. Avoid claiming today's route JSON can already automatically ingest movie/anime content.

## Visual and tech constraints
Small lightweight always-running desktop game built on Steam Deck. Existing fixed-step simulation, save IDs and equipment catalog are real; avoid a wholesale rewrite. Genuine 3D/2.5D is an optional visual strategy, not a second physics/simulation. Distinct walking/habitat/expanded modes can be projections of one authoritative simulation. The monkey may have independently animated ambient motions but no duplicate authoritatively progressing world. Zoom/rotate only if tiny sprite readability and measured hardware resource budgets remain good.

## Interrogation backlog — ask only ONE at a time
1. When lucky discovery grants a wildly powerful/absurd item, how much authority should the traveler have to equip it vs ask player? (default proposed: autonomous preference bounded by player filters, manual override anytime.)
2. What should count as a rewarding 'something happened' during a quiet hour? Should it be always collectible, or can a beautiful/meaningful character beat count equally?
3. Which nonviolent traveler fantasy most resonates: merchant, pilgrim, chef, chronicler, engineer, botanist, healer, social wanderer?
4. May travelers initiate local NPC trade autonomously under a value policy? For real player-to-player trades, what explicit permissions are needed?
5. Do you want drops that are **one-of-a-kind in your save**, ultra-rare rolls across users, or true numbered finite global items—or all three with separate labels?
6. What is the intended scale at standard tiny-window size: distinct silhouette and big equipment first, or smaller character with more world and richer zoom?
7. Is the tent a place entered by camera, a fold-out illustrated dollhouse view, or a deliberate hybrid?
8. How do real birthdays/holidays integrate with accelerated in-game time without unfairly penalizing infrequent users?

## Evidence status
Existing repository materials report 86 archetypes, 6 slots, 5 rarities, 12 effect families, item affixes, seeded journeys, catalog validation, cooking/fishing/camp, and protected local save/export. These do NOT validate live online trades, globally issued objects, movie ingestion, rich accessible traversal, a true shared simulation for multiple windows, or fully rotatable 3D.
No gameplay changes requested or authorized by this design note.


## Direction correction — Keep the autobattler's hook (October 10)
User feedback: Play-Doh concepts felt **lackluster** because they softened the high-energy Lootborne-like core into pleasant wandering and passive life events. This section supersedes any interpretation that pastoral atmosphere, peaceful playstyles, or grand world systems should displace the battle/loot/rebuild loop. This is DESIGN SYNTHESIS, not newly shipped code.

**Foreground core loop:** automatic adventurous traversal → frequent readable encounters/auto-battles and small finds → earned loot/progression → deliberate rest/camp/recovery → player checks upgrades, changes equipped gear and priorities → stronger/different performance → new regions, harder encounters and genuinely rare drops. The floating miniature is the visual language for this loop, not a separate idle walking game.

**Division of agency:**
- Traveler autonomous: movement, encounters, tactical attacks, retreat, consumable choices within budgets, rest, camp life, opportunistic pickups, contextual small decisions, sensible use of currently equipped gear.
- Player active *when desired*: evaluate loot, equip/replace gear, choose perks/build, set fighting/safety/social policies, assign goals, lock/protect favorites, inspect journal and open expanded inventory. Do not automatically consume/sell/trade ultra-rare, sentimental or unique items.
- Traveler personality may propose a favorite item/build change, give comments, or make small low-risk gear choices under explicit player preferences; high-impact gear choices belong to the player by default.
- Optional nonviolent paths are genuine but do not dilute the standard fast autobattle mode, which is central to the target experience.

**Reward philosophy:** frequent readable battles and tiny microdiscoveries, periodic meaningful build decisions and occasional impressive set-pieces/elite encounters, extremely uncommon artifacts with distinctive mechanical effects. Extraordinary finds have origin/roll/history, visible equip/cosmetic changes, and interesting tradeoffs. A chicken helmet may be both funny and strong, but quirky isn't synonymous with arbitrary absurdity. Very rare items must not be flooded into circulation. The current live 86-item catalog already supports rarity/affixes; enrich it incrementally and test balance rather than invent a replacement.

**Reference validation:** The public Lootborne Steam description says it automatically fights/loots while stamina holds, then rests, with the owner returning when ready to level/equip; it lists 424 items, six rarities, elemental synergies, forge, async PvP and marketplace. [Steam Lootborne](https://store.steampowered.com/app/4335620/Lootborne). Those are reference features, not Oaken Path implementation or permission to copy its assets. Ready Player One's OASIS artifacts are inspiration for unusually consequential scarce magical items; design original artifacts with meaningful effects and limits.

**Five-minute observation test (conceptual, not fixed timing):** traveler approaches ruined road → autonomously battles creatures with fully readable item/weapon animation → earns one ordinary drop and progress toward a goal → finds one interesting modifier item or contextual complication → retreats to camp and visibly prepares/rests → player can inspect a highlighted gear comparison or dismiss it while expedition proceeds. Exceptional artifact should be rare and NEVER hardcoded to drop every five minutes.

**Unresolved design interrogation:** What's missing in the *actual current prototype*: visceral battle feedback, spectacular gear outcomes, rarity anticipation, variety/direction, or something else? Ask the owner one question rather than adding systems indiscriminately.


## Design interrogation — individual lives, player-directed home, film as journey doorway, literal reference kitbashing (October 10, 2026)
User selected **C** for the moving home: a responsive, uncanny **magical in-between thing**, neither obviously creature nor plain structure. User wants radically individual travelers across the population, and more direct player influence over their homestead and selection/direction of cinematic journeys, while keeping autobattle/loot and ordinary life strongly autonomous. The player watches and guides; the traveler executes.

### Traveler individuality — proposed generative contract
Offer a few inspectable rolled starting candidates (number and reroll policy NOT locked) with visible anatomy/body variation, inclusive mobility and assistive equipment, physical style, gesture/animation temperament, talents, preferences, risk tolerance, social behavior, crafting taste, ambitions, clothing and home-architecture seed. Use independent compatible attributes rather than stereotyped bundles: wheelchair use must not determine intellect, personality, strength or role; a missing arm must not universally restrict adventures. Fully accessible traversals, adaptive poses/props and tools should be verified. Initial seed drives initial difference; experience, encounters, evolving relationships, injuries, skill development, selections and house artifacts create a continually diverging biography. Avoid guaranteeing literal globally unique random combinations without a registry; keep stable character IDs and deterministic generator seeds.
Choice remains influential, not a rigid locked class: default autonomous fighting/loot/rest, player sets priorities/builds/home style/destination/journey. Traveler may select low-risk actions under policy but player retains ultimate control of protected or valuable items and meaningful home design directions.

### Film-night doorway — an OPEN idea to interrogate
**Proposed experience**: traveler settles into growing home, selects a film or other narrative source, watches a little, dozes, and the magical shelter/doorway reveals a chapter-based **Journey Pack**. Cinematic media is a developer-owned, licensed or otherwise authorized source of inspiration and structured data; viewing an existing movie is not itself authorization to distribute its characters, scenes, art or script. A Journey Pack provides story anchors, creatures, NPC roles, equipment, food, clothing, behaviors, prop/animation requirements, transportation and event rules. Engine composes consequential unscripted activity around authored anchors.
Narrative alternatives still UNDECIDED:
- **Real worlds entered through a dreamlike film ritual:** object provenance and cross-world items are physically real; the traveler can remain in one chapter for weeks; sleep is the threshold.
- **Literal dreams:** require a specifically justified rule for how permanent loot/injuries/social relationships/home changes cross back to waking world.
- **Ambiguous liminal world:** emotionally dreamlike, operationally consistent; gateway rules ensure meaningful and predictable persistence.
Avoid a daily reset or forced teleport after ordinary sleep; default no permadeath. Distinguish ordinary restful sleep from intentionally beginning a cinematic journey. If the ritual is optional, it can coexist with spontaneous Path adventures.
The home can be a walking portable thing and/or unfoldable shelter with same stable rooms/ownership; architecture grows under player-selected direction and traveler-executed work. The project uses one authoritative state, not a second simulated dream copy.

### Literal visual remix — authorized experimental art workflow
User explicitly wants **visual kitbashing** that meaningfully recombines reference-game ingredients, not exclusively abstract high-level descriptions; private concept studies are a research tool and shouldn't be confused with the shipped game's original art.
1. **Reference board**: official screenshots/stills are preserved as external links/attributed design references for critique; document source and intended technique rather than rip assets and pretend we own them.
2. **Playable mockups**: use original/procedural work and permissively licensed placeholder models/sprites/animations, with a source/version/license record for each imported asset. Kenney official Nature Kit is CC0 (https://kenney.nl/assets/nature-kit); Poly Haven assets are CC0 (https://polyhaven.com/license). These are genuinely usable source candidates. Art can be kitbashed, recolored and adapted to test combined scene composition.
3. **Comparison pass**: produce explicit A/B scene variants (dense cinematic road combat; readable miniature world; cozy walking home and film-night cutaway) at target tiny window sizes. Verify readability, silhouette, controls, GPU/CPU cost and whether it still feels like Oaken Path.
4. **Originalization**: create cohesive original props, characters, creature poses, equipment anchors, dialogue and narrative identities before public distribution. Respect rights on individual media/assets, logos and trademarks even during private prototyping. Get permission for protected IP-derived content. AI concept images are visualization studies, not directly rigged or interactive game assets.
5. **Clearance review**: I can flag copyright/licensing/trademark concerns and review provenance, but no AI can guarantee legal clearance or replace professional legal advice; final product release requires properly authorized content and appropriate review.
Do not replace current deployed engine/asset pipeline merely to put reference assets next to each other. Use a disposable mockup/project branch that does not touch existing saves or live game. Larger 3D experiments only if technical evidence supports them.

### Emotional test
The ideal desktop scene stays tiny and enchanting: on-screen traveler with a rare fitted weapon fights automatically while a strange responsive portable house follows. They return to camp, rummage through the backpack, cook, unpack a cinematic souvenir, enter their familiar impossible interior, watch a movie, and cross into a different multi-week story whose loot and relationships follow them home. Player chooses the kind of life, the traveler performs its acts.

### Interrogation to ask NEXT — ONE question only
**When the traveler falls asleep during the film, is the new world physically real (cross-universe travel), a literal dream (with defined carry-over rules), or intentionally ambiguous dream-magic while retaining real consequences?** The answer controls injury, trade, loot, NPC persistence and story continuity. Do not declare chosen without user's answer.
