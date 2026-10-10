# Journey authoring — v1 candidate

Use the atlas icon to import or export journey JSON. Definitions contain data, never executable code. Imports are validated and stored in the current browser profile; the projector Chrome profile and in-app preview profile are separate. Export saves to back up both progress and imported routes.

Copy fellowship-echo.json or neon-tidelands.json. Use a unique lowercase hyphenated id, version 2, a title and a stable seed. Ordered stages specify name, biome, steps, palette and weighted encounters. The final authored landmark ends each stage. Supported biomes are meadow, village, ruins, alpine, snow, cavern, goldwood, river, city and neon. Encounter kinds include battle, pursuit, gather, shrine, sanctuary, discovery and landmark. Names render as text. Each stage can select lake-edge, ridge and/or grove templates and an authored palette. Combat encounters can specify family wolf, wraith or golem; identity remains tied to encounter data. Seed, stage and segment determine stable scenery. Recent repeated encounter identities are avoided where the pool provides alternatives; final landmarks remain ordered.

Schema 2 adds catalogVersion, regional pools and catalog references. Follow the sample pool structure and use stable IDs from item-catalog.json. Unknown references and malformed weights are rejected. The legacy loot array remains required for compatibility: retain valid sample definitions when authoring catalog routes. Schema 1 routes still import. Files are limited to 200 KB, 64 stages and 100 legacy loot definitions.

The seed and zero-based cursor determine encounters. Routes remember unfinished combat and ending choices independently. Gear, resources and progression persist across routes. The woodland route has 288 steps; neon has 72. Encounters begin after seven seconds of travel, with automatic recovery camps; duration varies with the build. Quiet encounters get short visible scene beats. Requested manual camp remains indefinite across reload; completed routes remain complete. Hidden pages suspend combat. Pause freezes simulation and the fictional clock. Offline time advances the calendar only.

The pack supports six equipment slots, favorites, protected three-item merges with preview, filters and comparison. Inventory is capped at 150 with 30 overflow slots; further overflow converts the oldest overflow item to scrap. Salvage is opt-in. XP and player-assigned, refundable perks persist across routes. Three build fixtures are verification examples, not classes.

The displayed woodland story is The Misfiled Heirloom. Its old route ID and seed remain to preserve saves. See STORY-OUTLINE.md. Rich scene scripts, transport and hazards are later work documented in NEXT-PHASE-TRAVEL.md; importing a route does not generate screenplay art or animations.

Companion appearance is shared with the local desktop companion service. Recall it from the atlas if lost. Desktop and in-game pets share appearance but are separate activity simulations. New food gains cap at 999 and wood at 9999; existing excess survives. The first four favorited items decorate camp; recent keepsakes are the fallback.

## Current assignment additions

See WORLD-PACK-WORKSHEET.md for the current optional world-pack metadata, camp-site and boss contract, a worked original route and explicit unsupported extensions. A completed expedition opens a next-expedition choice; explicit repeat preserves possessions and archives its ending. Camp departure now packs the tent before travel. Discovery tools, fishing/cooking XP, attachment recipes and currency persist between expeditions. New imports reject unsupported top-level/stage fields rather than silently accepting planned transport controls.
