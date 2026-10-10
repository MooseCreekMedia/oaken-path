# Oaken Path — Lifelong Journey, Cinematic Chapters, Growing Home & Action Grammar
Date: 2026-10-10
Status: DESIGN STUDIO working synthesis. Not a controlling implementation assignment; examples are proposals unless explicitly marked decided.
Governing reference: docs/OAKEN-PATH-DESIGN-BIBLE.md. Companion: docs/DESIGN-STUDIO-PLAYDOH-EXPERIMENTS-2026-10-10.md.

## 1. The missing emotional center
The player observes and influences one persistent traveler through years of life. The initial automatic battle/loot/rest/rebuild loop is the compelling heartbeat, but each cinematic journey, remarkable item, accident, friendship, skilled craft, and mundane activity changes the character's identity and possessions. A home gradually becomes a visual autobiography. The traveler can leave that home to enter strange original/authorized worlds and return with stories, objects, habits and occasionally technologies (an old sword on the wall beside solar panels and a television). Their life does not end after a quest finale.
DECIDED: autonomous tiny desktop companion, high-quality meaningful activities, long-lived persistent traveler, magical-window camera showing current location, authored journeys with procedural variance, rare finds and progression. STRONG DIRECTION: a persistent personally growing home/homestead with souvenirs crossing world packs, multiple zoom distances, far richer movie/journey importer. PROPOSED: exact architecture below.

## 2. Three connected pillars, not three unrelated games
**PATH** = a journey with coherent destinations and fights, traversal, observations, companions, work, weather and surprises.
**PACK** = what the traveler takes, equips, uses, learns, trades and remembers; artifact/weapon affixes, utility, skill and provenance; portable selection constrains decisions.
**HOME** = what is preserved, grown, displayed and crafted; a persistent space that physically shows life history. New technology and architecture are earned/found/learned across different places and world packs. The home is useful (rest, storage, crafting, gardening, relationships) but should not become a mandatory chore UI.
Gameplay spine: expedition encounter → loot/progression → recovery/camp → optional player build change → next encounter → chapter advancement → lasting effect on equipment/personality/history/home → next chapter. Nonviolent careers (charisma/trader/crafter) use equally meaningful challenges and rewards without replacing default autobattle appeal.

## 3. Journey vs universe vs life
World/Universe Pack: biome palettes, environment props, characters/creatures and social systems, foods/clothing/tools/weapons, transport, hazards, object interactions, regional loot tables, event palettes, traversal accessibility tags and rights/provenance.
Journey/Chapter: authored or imported dramatic anchors, sequence constraints, open intervals, pacing, local goals, revisit flags, special consequences, gates and optional detours. The director adapts pacing and context without lying about world outcomes.
Personal Life: permanent traveler attributes/history, relationships, inventory ownership/provenance, growing house, earned preferences, money/materials/recipes, current commitments, autobiography.
In-world places have stable IDs and visit histories; travelling scene is a camera projection of a persistent region. Importing a new world must not erase old ownership/progress. The wider universe should be open to future world-pack expansion; avoid pretending the initial authored dataset is infinite.

## 4. Film-to-journey thought experiment — 60-hour fantasy pilgrimage
Use The Lord of the Rings / The Hobbit as **private structure analysis** only. Publishing or distributing protected characters, names, plot details, appearance, film scenes, scripts or signature artifacts requires applicable licensing/permissions. Middle-earth Enterprises offers licensing pathways; no authorization assumed. A release-ready proof should use wholly original, reviewed world packs.
What the importer extracts from authorized or original input:
1. Chapter beats: departure, refuge, crossing, danger, reveal, loss/recovery, relationship and destination.
2. Location grammar: rolling country, village, ancient forest, high pass, cavern, abandoned works, fortress, shore; scene-to-scene continuity; particular routes and biome transitions.
3. World behavior: climate, day cycles, travel and encounter density, weather, economy, supernatural rules and social tensions.
4. Cast/archetypes: helpers, travelers, traders, adversaries, negotiators, mentors; identity, dialogue/intention, relationships, outfit silhouettes and permissible actions.
5. Object ecosystem: found foods, clothing, currencies, craft materials, armor and weapons, regional creature drops, useful trinkets, home furniture, rare artifact pools; craft or pickup behaviors and cosmetic art tags.
6. Travel affordances: walking, crutches/chair/animal/cart, river vessel, train/ship etc when supported; route alternatives so travelers with different capabilities retain meaningful destinations.
7. Narrative constraints: important commitments/landmarks preserved, while who travels along, what weather hits, when a tool breaks, combat resolution and side finds can vary.
8. Director schedules: pacing envelopes, safe narrative intervals, event eligibility, cooldown/repetition guards, consequences and checkpoint/resumption state.
9. Rights/asset audit: what comes from an original/licensed source vs inspiration; what must be renamed, reauthored, modeled/animated, reviewed or removed before distribution.
10. Sim coverage report: story requires climb, boat, negotiation, siege, fire etc; engine must either support these action verbs or mark the scene unplayable. Never silently interpret unknown imported metadata as a real mechanic.
Conceptual 60-hour **active journey** (not 60 hours of empty walking):
- Departure and early countryside: acclimation, starter gear, companions, initial encounters, a meaningful destination.
- Settlements and borderlands: vendors, food, travel equipment, side jobs, varying interpersonal events and rare drops.
- Difficult forest/river: geographic obstacle, weather, negotiation/fight, different traversals and overnight camps.
- Mountain pass and underground stretch: constrained space, environmental hazards, equipment usefulness and surprising recoveries.
- City/war zone/guardian: higher stakes and a crafted authored major scene with legible automation and consequences.
- Return/aftermath: post-journey friendships, trophies, home furnishing, lifestyle changes; continue the life.
Each anchor is supported by generated **meaningful** segments, not duplicated generic filler. For a longer 1-week or 1-month wall-clock journey, distinguish visible active simulation time, in-world elapsed narrative time, and offline/calendar time. User-selectable journey intensity and time dilation should not silently skip unique encounters or produce unintended offline combat/loot. Tests must preserve partially completed journeys across saves.
If a player runs the game two hours/day, a 60-active-hour journey takes around a month; elapsed in-world days can be independent. Avoid hardcoding exact completion clock in the director.

## 5. The content importer should be an editor/validator, not a magical copyright vacuum
Authoring flow: developer-supplied original/authorized text, notes, script or licensed reference → optional offline/local parsing and structured extraction → editable Journey DNA board → mappings to existing verbs/objects/actors/art → warnings for unsupported systems or missing art → manual rights/provenance approval → validated JSON pack → disposable preview → human acceptance.
A robust schema contains worldPack, chapter/anchor graph, supported object categories, NPC archetypes and dialog flags, encounter pools and resolution variants, atmospheric recipes, activity lists, transportation/route capabilities, tiered drops, rarity, condition/affixes, provenance and return-home hooks.
AI can help at **authoring time**; running each travel tick should not need a paid model. Tool should be able to make a usable deterministic pack from a hand-edited data input even when no AI or internet is available. Existing v1 JSON route/importer, catalog and 10 Hz authoritative simulation are protected starting points; a true movie scanner and automatic NPC/art/mechanics generation are NOT currently implemented.

## 6. Home as physical autobiography
Early: no home or a small basic shelter and carrying kit. The player eventually acquires a stable home site or personal mobile space, then enlarges/adapts it gradually via actual learned skills, materials, rare finds, relationships and habits. It might become a weird A-frame/treehouse, greenhouse, raised deck, workshop, strange tent or mixed architectural collage. Needs authored coherent attachment rules, not unrestricted sandbox construction.
**Home slots/zones**: shelter/bed, hearth/kitchen, storage, energy/utilities, workshop/study, plants/garden, wall/shelf trophies, social/pet space, exterior and expansions. Pieces have physical model/sprite sockets with limited configurations, energy/space/utility requirements and visual continuity. House layout can follow the traveler’s preferences (tidy collector, eccentric scavenger, gardener, tinkerer), influenced by the player rather than fully hand-built.
Cross-world progression example: woodland adventure yields knife and carved whistle → fishing world yields rod and woven hammock → coastal world yields compass and ship fittings → contemporary/tech world yields microwave, TV and portable solar panel → strange sci-fi realm yields VR headset. These retain identity and history. They do not need to be equally useful in every world, but each should have some concrete use or souvenir appeal. Appliances require appropriate installed power and space; rare items need proper crafting and economy balance; no free technology leaps through metadata alone.
Visualized souvenirs may be duplicates of items stored at home (clearly distinct from portable ownership), or physical instances that must be stowed/placed. Choose one clear ownership model. Temporary camp is lighter than permanent home but should also reflect possessions. A tent can become much larger inside via a separate interior/cutaway camera without literally enlarging exterior footprint. Whether magical tent and permanent home are the SAME persistent space remains OPEN.

## 7. Backpack: build, capacity, art, and memory
A backpack is visible on the character throughout travel, camp and combat. Display tool attachments, bedroll, charms, trinkets and distinctive artifacts with animation anchors appropriate to body/transport. Full inventory is an expanded readable drawer/panel, not a tiny unreadable object hidden under the diorama.
Distinguish:
- active equipped slots and visible gear;
- quick-use tools and carried consumables;
- souvenirs/quest keepsakes with unique histories;
- home storage/display;
- barter/tradable quantities and protected/favorited items.
Every instance gets stable ID, world/journey provenance, rarity, rolled attributes/affixes, appearance recipe, condition, owner/transfer policy, collection history and place/usage links. A common sword dropped by a mountain guard is still different from a sword the traveler carried across three chapters and later mounted above their fireplace.
Wonderful goofy artifact possibilities are allowed but must have coherent rare mechanical effects; item stat combinations can be highly improbable without claiming global unique ownership. Truly numbered finite editions require later authenticated backend, audit and antifraud.

## 8. Camera and view language — tiny first
The magical-window scene looks like a miniature 3D/pixel-art world with the traveler generally around a stable on-screen anchor while terrain passes at a legible speed. Actor moves in authoritative world positions and can reverse, visit stations, approach NPCs and depart; visual centering is NOT a fake treadmill.
Proposed view distances using a SINGLE underlying simulation:
1. **GLANCE** (tiny): full floating world silhouette, obvious travel direction, distinctive gear colors, 1–2 nonintrusive indicators and monkey/window interplay.
2. **WATCH** (normal): readable full-body actor, combat, pack/weapon silhouette, item drops, foliage, contextual props and first camp scene; primary desktop mode.
3. **LOOK CLOSER**: zoomed activity view, more obvious facial/hand/tool pose, specific objects and injuries/work animations; may pan away from centered actor to focus on work.
4. **EXPLORE**: expanded/fullscreen detailed world, gear/inventory, Atlas, journal, house dollhouse, item comparisons and player policy controls. Information overlays are legible and accessible; opening them doesn't pause if unpaused.
Rotation can be constrained angle/virtual parallax or genuine 3D depending on tested character rig and performance. Change camera angle/zoom but preserve actual simulation scene and gear identity. No mandatory wheel rotation to access basic controls. During transport use appropriate camera rails, not walk animation on an ocean.
Three desktop surfaces from existing broader design: battler, circular habitat, monkey. Habitat can become synchronized camera/mode of the world; all share one authoritative traveler/inventory/event clock. The monkey can have local cosmetic animations but cannot independently grant duplicate rewards. Measure performance with all three surfaces; render hidden/redundant views at lower frequency. Preserve Steam Deck and projector setup.

## 9. The action grammar: make millions of situations from reusable beautiful movements
Purposeful high-quality behavior is NOT millions of individually hand-scripted animations. Build a composable library with authored strong primary poses and modular transitions:
- sense/notice → commit goal/turn body → approach/choose route → orient and reach with correct hand/tool → purposeful repeated work/attack/play loop → reactive variation/stumble/joy/cost → completion/result → stow/recover/admire → move on.
Reusable base verbs: walk/wheel/crutch/ride, climb/transfer, approach, pick up, equip, wield, swing, block, cast, flee, talk, hand over, write, eat/drink, sleep, kneel, fish, row, saw, chop, plant, cook/stir, wash, weave, carve/whittle, toss/catch, build/maintain, carry, inspect/admire, pet, laugh, worry, and rest.
Object affordance tags: cuttable, whittleable, edible, carryable, breakable, climbable, wheel-accessible, electrified, floating, rideable, heating, foldable, perishable etc. Only implemented affordances are selectable by planner.
Every new action should specify compatible tools, spatial station anchors, animation states, effective duration, costs, outputs, object state mutation, personal/social responses, interruption/recovery and save/load behavior. Resolution is simulation-authoritative, NOT based on animation frames; a pose must never double-credit loot, crafting or damage.
Environment/NPC/device supplies variation: weather wetness, light/time, skill, fatigue, relationships, item traits, unique location triggers and seeded chance. Use author-controlled motion curves, glances, facial expressions, hand contact, particles, squash/stretch where art permits. Scene-aware pacing allows slow attentive carving or sharp fast battle actions.
**Hammock example**: decide to relax → select trees/anchors → inspect rope/tool/material → assemble frame → lie down (with proper weight animation) → rare plausible rope slip/snap → tumble without always causing serious injury → get up embarrassed, seek repair or choose another rest → item condition decreases, journal may remember it, monkey reacts. This can emerge from assembly quality/weather/condition rather than being a scripted joke every time.
**Whittling example**: pick suitable stick → sit at safe station → draw tool, carve for sustained time with progressive shape change → complete whistle/totem/spear, with small quality variance → stow/display/equip/gift; skills and memories update once. Let the traveler choose a project when appropriate; player can favor a craft.
A handful of fully polished distinct verbs may be more convincing than 50 overlapping vague poses. But underlying architecture should support adding all those verbs and object families later without rewrite.

## 10. Personality, moods, and optional fourth-wall behavior
The traveler is a continuing person: excitement about rare finds, pride in crafts, curiosity about odd objects, reluctance to give away a meaningful artifact, embarrassment after hammock collapse, anxiety before a dangerous fight, affection toward the monkey. Animations and decisions should reflect mood but not become frantic emoting.
Optional fourth-wall micro-beats: traveler glances toward the player, dusts off the 'glass', poses when inspected, holds an item toward the camera, or leaves a little note asking for a preference. They can use game/window state (focus, zoom, idle duration), NOT covert webcam/microphone monitoring. No forced interactions; an ignored request has bounded automatic default.
Player chooses goals, policies, build, destination, favorites and high-stakes ownership decisions. Traveler chooses local methods, minor risks, social responses and opportunistic actions under those policies. Combat is default engaging mode, but exploration/trade/crafting/peaceful paths can be viable.

## 11. Time is a real design system
Three separate clocks:
- **Wall clock**: real calendar, holidays, anniversaries, birthdays and user presence.
- **Simulation clock**: authoritative progress only while applicable execution rules run; existing project currently does NOT resolve combat while hidden and offline time advances calendar only; preserve until deliberately changed.
- **Story clock**: in-fiction travel days, rests, chapter times and dramatic arcs, which may compress relative to watching time.
Activities have meaningful durations from actions/skills/equipment; combat feels brisk, cooking/rest feels intentional, travel has visible cadence. Avoid 'walk for three hours with zero interesting beats'; use recurring variation at different scales, rare major items and quiet mode. Frequent small wins must not erase meaningful scarcity. A 60-hour cinematic walk does NOT require literal 60 hours of repetitive walking sprites; budget its encounters, camps, landmarks, decisions and aesthetics across actual active playtime.
Save/resume exact event and activity clock boundaries without duplicate decisions, scene jumps or rewards. A meaningful passage of time is shown through seasons, home changes, aged materials, growing plants, milestones and relationships. Do not silently kill a traveler or deplete resources for weeks while game is closed.

## 12. Important risks and unresolved design knots
- A 3D toy-world can hide character/emotions/gear at small scale. Require readable actor silhouettes, contextual camera changes and tests.
- If home constantly evolves, will there be one stable place across worlds, or an expandable mobile magical tent that follows the traveler? Distinguish durable home vs camping.
- Which source and rights may be imported or distributed? Authoring licensed/original material is simpler than direct commercial Middle-earth recreation.
- How much of an exact author script must occur vs adaptive events? Director should preserve anchor causality but let individuals influence interstitial story and outcomes.
- How to ensure traveler mobility disability is part of personhood, not a 'condition to fix'; action/terrain affordances and alternative path discovery should be built together.
- What is the practical animation fidelity/amount in compact windows vs expanded? Build a small coherent pose and prop system with longer sequences; capture real performance before rewriting renderer.
- Ensure authentic online rarity and cross-player trade require server-side provenance and explicit user controls, not deceptive local RNG labels.
- Avoid huge overhead in procedural content authoring: data and animation/actor coverage checks on imported packs make unsupported stories evident.

## 13. Next interrogation question
**Is the home a fixed returning physical place in the world (you go home between journeys), a strange magical dwelling that travels with you and grows larger inside, or a hybrid where the portable tent eventually anchors to a permanent home?** This determines map logic, return-home frequency, display/storage, tent interiors and tech mixing. Only ask this one substantive question for now.

## 14. Status and implementation honesty
The existing private project documents report a plain JS/Canvas game with 10Hz sim, 30fps capped rendering, save schema version 2, real authored journeys, backpack and gear, basic camp/fishing/cooking, monkey appearance sharing, and a constrained import schema. They do NOT prove a procedural lifelong director, fully generated 3D rooms, advanced 3D camera, imported movie scenes, solar-powered homestead, universal accessibility, or online scarcity. This document updates the future design and does NOT authorize an automated execution pass on its own.
