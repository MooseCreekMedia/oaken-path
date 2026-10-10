# Wayfarer’s Acre — current implementation

Updated 10 October 2026 after Cohesion 0.1. Local automatic journey game and one shared desktop companion. Original URL http://127.0.0.1:6090/oaken-path.html and Chrome Profile 1 remain in use.

## Runtime and recovery

Plain JavaScript/Canvas modules: game-state, simulation, renderer, UI, persistence, inventory, progression and journey engine. Camp renders at 460×180, with a 24-pixel HUD and 36-pixel compact navigation row. Existing 320×180 travel scenery is centered at native pixel scale in the wider canvas. Rendering remains capped at 30 fps; simulation runs at 10 Hz. No hidden combat/rewards or drawing. Pause freezes simulation/calendar; offline time advances the calendar only.

Save key oaken-path-v1, document version 2. Validation occurs after the item catalog is available. Load primary then rolling backup; both invalid enters recovery without overwriting storage. Restore validates before replacement. Export includes imported routes; recovery can export raw primary data. A separate pre-polish raw copy and private host backup preserve the prior state.

Each route owns seed, zero-based encounter cursor, timer, pending encounter, state, ending choice and automatic-camp policy. Only resolved encounters advance; the finale pays before completion. Route switch/reload preserve unfinished scenes. Manual camp stays indefinite until the player leaves. Completed routes rest until another route is chosen.

Ending effects are route-specific: keep +4 damage and ×0.7 passive recovery; release ×1.35 recovery. Same constants drive text and gameplay.

## Art and scenery

Editable actor-poses/actor-art source and a PNG/JSON body atlas share appearance/gear across travel, battle, camp and camera views. Actions include walk, attack, hit, rest/sleep, cook, fire, maintain and pet interaction. Camp stations have corresponding poses. First-person is optional; shoulder view is primary.

Stage palettes/templates are active. Lakeshore, ridge and grove compositions use seeded props, distant/mid/foreground depth and cached layers. Creature identity selects wolf, wraith or golem. Pursuit runs; quiet encounter types pause for a short readable action. Recent encounter identities are avoided deterministically where alternatives exist; named landmarks remain ordered.

Day/night tint, fictional moon phase, source-following item glow and bounded water reflection are implemented. UI never enters the reflection buffer. Travel scene cache is capped at 24 sets of four layers and travel light masks at 24. Wide camp backgrounds are capped at 16, camp light masks at 12, and recolored actor cells at 96. This is functional prototype art, not a finished commercial asset library.

## Gear, builds and camp

86 archetypes (72 base, 14 artifacts), 47 visual identifiers, five rarities, three star ranks, up to two compatible affixes. Six slots: weapon, head, outfit, pack, trinket, rune. Catalog instances retain stable IDs/rolls/origin. Legacy and unknown keepsakes survive migration. Catalog IDs/route metadata are validated on import/restore.

Twelve effects: damage, healing, guard, lifesteal, poison, chain, recovery, conversion, crafting yield, thorns, haste and scavenging. Fifty levels, manual/refundable perks and an eight-encounter bad-luck guarantee. Test builds are examples, not classes.

Inventory 150 plus overflow 30. Further overflow converts oldest overflow to scrap. Salvage off by default. Favorites/equipment protected from merge. Forge selection and preview retain oldest affixes. Inventory shows glyphs, effect hints and power comparison. First four favorites decorate camp; recent keepsakes are the fallback.

Camp uses food/wood/scrap, gardens and stations. New food gains cap at 999, wood at 9999; existing excess survives and can be spent. Gardens wait at capacity. New games start with catalog gear; existing equipment remains intact.

## Journeys and desktop

Minimal original story The Misfiled Heirloom: nine regions, 288 encounters. Neon proof route: three regions, 72. Legacy woodland ID/seed retained. Imported routes are declarative data. Rich scripts, terrain, transport and hazards are future work in NEXT-PHASE-TRAVEL.md.

Owned launcher/layout, Lootborne inspect/back bridge, projector settings and virtual monitor arrangement are preserved. One monkey/fox companion shares appearance with the game. Desktop activities last 5–10 minutes; mess capped at four. Unreliable X11 proximity stays disabled.

## Verification artifacts

VISUAL-PASS-RELEASE-CHECKS.md is the current release report; ASSIGNMENT-RELEASE-CHECKS.md covers the preceding build. POLISH-RELEASE-CHECKS.md covers the previous build. V1-RELEASE-CHECKS.md retains evidence from the earlier candidate. POLISH-SLICE-60S.mp4, POLISH-SLICE.mp4 and visual-preview.html are isolated fixtures; sequence-preview.html is accelerated actual-simulation sampling. ?demo=fresh runs the real UI with disposable memory-only state that resets on reload. It does not access the main save. Temporary test tabs are removed after verification.

## Current idle-expedition assignment

This remains a prototype. Prior idle-expedition evidence: ASSIGNMENT-RELEASE-CHECKS.md. Catalog: 86 archetypes, including two useful discovery additions; five rarity tiers and three stars remain. New items persist appearance recipes. Compatible attachments (ember/frost weapon, larder pack) cost five coins and two scrap and survive appearance-preserving merges. Equipped/favorite items are protected from sale and auto-salvage.

Expedition, pack and camp are primary controls; the menu holds optional tools. Completed routes offer a next choice or an explicit repeat with history. Manual stay persists; automatic recovery departs when ready. Departure visibly packs the tent. Encounter-time camp requests wait for resolution. Existing completed runs and rewards are not reset.

Camp has a fixed close composition, location-specific shelter/water and readable tool stations. Discover flint, bedroll, rod, pot and lamp; rod plus water enables fishing, pot plus flint enables cooking. Fishing/cooking gain persistent XP and improve yields/recovery. Meals, fish and effects remain bounded. Existing possessions can unlock corresponding tools without discarding anything.

Original world packs now include provenance, compatible camp sites, a pulse guardian and a small neon job. WORLD-PACK-WORKSHEET.md documents supported authoring and extensions. Seeded repeats preserve landmark order, with compatible variation. This is finite authored content, not infinite procedural storytelling or a movie-to-game importer.

The separate desktop companion keeps one overlay, long activities, bounded popcorn piles, brief simulated peeking and recall. A leaf badge unlocks at ten wins. Settings offers an optional developer preview panel; previews do not grant accessories or progress. Several poses reuse simple joint animation; bespoke animation, richer terrain, transport, multiplayer, trading and Steam packaging remain later work.

## Visual camp and purposeful work

A fixed wide camp replaces action-position teleporting. The side tent is cropped by the left edge; seat/fire, an owned bedroll, workbench, two existing planters, water access and a bounded four-keepsake display occupy stable anchors. Shelter excludes rain/gardening; a water site enables the fishing station. Actual item recipes and attachments stay visible in held or stowed layers, including while fishing. Head/hair/gear identity persists between actions. Night sky and lunar position/phase use the fictional game clock.

Camp logical tasks persist arrival → movement → 12-second work → finishing. Inputs and rewards commit together at the work boundary. Departure cancels uncommitted work safely, walks back to the tent and packs for four seconds. Repeated Continue does not restart packing or consume another meal; reload resumes the logical task. Animation is renderer-only and grants nothing. Sleep/rest, stir, fish, kneel/tend, maintain, sit/rise, unpack, attack, block and hit have authored silhouettes; aliases and coarse prop transitions remain documented in ASSET-PIPELINE.md.

Energy is a bounded 0–100 saved resource; old saves receive 100 when initialized. Travel drains 0.25/second, battle 0.34/second. Rest restores 2.2/second, bedroll sleep 2.8, and a field quilt multiplies recovery by 1.15. Productive work drains 0.12/second. Recovery starts at a safe encounter boundary at energy ≤20, after retreats, or at the existing four-encounter stop. Automatic camp stays at least 20 seconds and finishes a task before departing at energy ≥85/HP ≥90. A fallback at 80 seconds allows departure at energy ≥30/HP ≥50. Manual Stay and completed routes never auto-depart/repeat.

Purpose order: recover → cook supplies → fish where supported → harvest ripe existing plots → stitch a quilt → prepare current gear → ambient fire/pet/rest. Fishing/meals cap at five. Existing plant creation costs one food; ripe plot harvest returns two food (three after 50 gardening XP) and five gardening XP. Fish/cook grant five skill XP. Roast spends one food for eight energy/five HP/three cooking XP. One learned field quilt requires a bedroll, 20 cooking XP, three wood and two scrap; it is visible at the bedroll and improves rest. Maintenance spends one scrap for +2 damage with that equipped item for up to three resolved encounters, including noncombat encounters in the count. No forced durability chore or new farming economy.

The HUD shows the real traveler name, derived rank, level, coins, HP and energy. Rank titles begin at levels 1/11/21/31/41: Trailhand/Wayfinder/Hearthkeeper/Farwalker/Starfarer. Exact values, skills and recipe explanation open by clicking the strip. Primary controls have at least 36-pixel hit areas in compact and expanded layouts. Calmer motion reduces ambient drift/weather without changing rewards. Existing perk/gear/route panels and developer previews remain optional and dismissible.

Restore now suppresses outgoing pagehide/interval saves after a validated replacement has been written. This prevents the old page from overwriting the newly restored save during reload. The separate-origin UI fixture verified restoration and a second reload; the live Profile 1 save was never restored/reset for testing.

## Cohesion 0.1

Camp work retains a 12-second commit boundary with 1.3 seconds of preparation; ambient rest/sleep/fire/pet lasts 24 seconds. Animation holds never change rewards. Departure rises/turns for 0.8 seconds before walking to the pack; returning to camp clears stale packing presentation. Inventory and ordinary dialogs share a non-pausing side panel with the complete smaller scene alongside. The current-activity control exposes intent/progress and exact stats. Explicit Pause remains the sole menu control that freezes the world. Save version, existing IDs, world content and deployment topology are unchanged.
