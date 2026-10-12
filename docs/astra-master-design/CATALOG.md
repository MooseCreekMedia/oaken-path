# Concept item factory and production library

**1,024 weapons + 1,024 additional items are present as actual JSON and CSV records. All are SPEC ONLY.** No runtime item was added, no model was produced, no player owns these items. `validation.json` records counts and checks. Existing88 definitions remain authoritative for the current game.

## How the library is authored

Weapons =32 functional families ×8 original world craft schools ×4 tactical patterns. Each family specifies a core silhouette, grip/action, range, hand cost, footprint, base damage and timing. World school supplies construction, functional mechanism and affinity. Pattern changes geometry, timing/damage tradeoff and a bounded conditional effect. Result records include ID, acquisition, lore, parts, material/glow, sockets, affix pool, repair, protection, icon LOD and initial stat budget. These are combinatorial concepts—not 1,024 independently hand-written quests or 1,024 unique engine effects. Reusing behavior is deliberate; silhouette + source + role distinguishes the design. Individual fun and balance remain untested.

Other items =64 functional families ×8 schools ×2 uses (portable Field / home-oriented Hearth). Families cover head/face/neck/chest/shoulders/arms/forearms/hands/wrists/rings/waist/legs/knees/shins/feet, packs/rolls/quivers/sheaths, tools, food, ingredients, seeds, plants, runes/materials, knowledge, furniture/utilities, pet equipment and vehicle modules. A Field version trades stable comfort for setup efficiency; a Hearth version supports sustained use. Some repeated generic verbs need family-specific implementation before acceptance—this catalog is a design library, not directly executable content.

Field/Hearth does not mean all cloth and food are made literally from metal. `materials` describes the world's palette/construction vocabulary; per-family material compatibility overrides it: apparel uses matching dyed fiber with small hardware, food uses local ingredients packaged in that material, plants use species/planter associations, blades use suitable metal/ceramic, vehicles use structural materials. Never export the textual palette as a recipe requiring a copper shirt or iron soup. Craft ingredient quantities and economy values require authoring; current records describe recipe components, not a settled economy.

## Slot and compatibility contract

Two hand credits. One head item, face layer if compatible, one torso armor over base cloth, shoulders, cloak, forearms, hands, wrists, two rings, waist, legs, knees/shins, feet, neck jewel, back pack and attachable roll/quiver/tool rail. Paired bracers/greaves are one item unless explicitly authored separate left/right variants. Sheaths/charms can decorate compatible mounts without creating extra attack channels. Containers have capacity and attachment tags; assigning an item both stored and installed is invalid. Pet gear has pet slots and no free player combat buff. Vehicle modules are components, not a spawned functional vehicle until assembled and route-eligible.

All item instances later need `instanceId, definitionId, conceptId?, schemaVersion, ownedLocation, tier, rarity, affixes, sockets, stars, condition, appearanceOverrides, lineage, acquiredEvent, protectedFlags`. Concepts have no instanceId. Never collide concept namespaces with numeric legacy IDs. A legacy item may map to a new visual archetype without becoming a new item or losing provenance.

Quality gates for promoting a concept: legal ownership/recipe and loot source → balanced definition → original/licensed physical asset → sockets/coverage → three LODs/icons → action test → save/restore → owner artistic review. Status changes individually, never mark the entire catalog implemented because a generator ran.

## Premium production selection

`premium-exemplars.json` selects32 concepts (four per world), each with an explicit physical brief/contact/tiny-size proof. First production focus: Lantern Vigil Longsword, Lantern Field Bracers, Lantern Field Backpack, Lantern Hearth Kettle. The sword must read as a blade, guard and grip; bracers flex at wrist/elbow; pack straps support the roll; kettle has a lid, spout, handle and legal pour/stow animation. Next carefully selected foreign exemplars are ceramic carbine, archive longbow, counterweight hammer, tide spear, felt-lined greatblade, sealed spore wand and orbit coil lance. Do not produce all32 in the next pass.

The eight loadout records specify real concept IDs, tactical purpose, weakness and front/side/back visual recipes. They are build designs, not ready-to-equip runtime presets. Their complete wardrobes may exceed the tactical grid because body apparel occupies body slots, while only declared combat modifiers occupy the board. Future solver must validate exact board arrangements before labeling a loadout executable.

## Distinct identity without unlimited noise

Art variants use authorized modular parts: blade/limb/barrel, guard/receiver, grip/stock, socket mechanism, world craft inlay, wear and personal charm. Reject impossible combinations and preserve visual family cues. Limit mechanical affixes to2, meaningful attachments to2, cosmetic mounts by geometry. Rarity uses one frame shape and small accent, never turns every item into a particle emitter. Better rarity is not automatically better for every build.

Catalog browse filters: weapon/item, world, family, text. Each record's detail shows its status and actual designed function. CSV supports editorial audit; JSON keeps structured fields. The showroom is an offline design document with embedded catalog, not a game editor and not a save writer. Its abstract landmark drawing is not reference replacement or gameplay evidence.

Validation performed:2048 records,1024each, unique IDs and family/world/role signatures, all32 exemplar references and all8 loadout references resolve, all records SPEC ONLY. This detects authoring mistakes; it does not certify legality of every name globally, gameplay balance or production readiness.
