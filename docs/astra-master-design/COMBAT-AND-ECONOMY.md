# Combat, buildcraft and economy specification
PROPOSED model v0.1 • design arithmetic only; not wired into current combat

## Simulation contract

Keep existing 10Hz owner. All durations are integer100ms ticks. Simulation RNG uses separate named streams for encounter/action/loot, derived from saved seed and monotonically increasing event counters. Cosmetic variation never consumes combat rolls. Store the action's chosen target/rolls/commit ID once; restore does not reroll. Event phases: intent→windup→active→recovery→ready. Render interpolation changes poses, not results. Settle an attack once on its active tick; canceled windup causes no attack/reward. Death/retreat cancels uncommitted actions. Simultaneous active events use start-of-tick eligibility, apply damage together, then resolve deaths/rewards once, avoiding arbitrary actor-ID first-hit advantage.

A new combatRulesV1 adapter is opt-in until migrations and saved old encounters are tested. Do not reinterpret existing88 item stats or replace native combat in place. Catalog numbers refer to this proposed adapter, not current runtime stats.

## Action legality and defense order

Attack eligible only if target alive, same encounter/region, reachable in range, sufficient energy, cooldown ready and line-of-effect valid. Melee facing error≤70°, ranged≤45°. Turning/pathing takes time; actors never strike through house walls. Melee range by family1.0–2.8m; cover blocks line or contributes evasion+15, never both without explicit cover type.

1. Snapshot eligibility and pay energy at windup start; interruption refunds half rounded down before active, none after.
2. Roll accuracy. `P_hit = clamp(.60,.97,.85 + (accuracy-evasion)/200)`. Ineligible attacks do not roll. Dodge is a deliberate movement action costing18 energy with6tick cooldown and2tick evade window; it multiplies this attack's hit chance by.45 if safe landing exists. No passive second dodge roll.
3. Defender guarding and facing incoming source within80° may parry or block. Parry requires an eligible tool, scheduled guard during final2ticks of attacker windup, reaction budget available, and one roll. `P_parry=clamp(0,.35,.10+parryRating/200)`. Max one attempt per8ticks, cost12 energy. No guaranteed parry even at perfect AI timing. Success negates damage, inflicts12 stagger on attacker and grants one counter token for10ticks. Token boosts next attack raw damage×1.20, never stacks and cannot create another counter token.
4. Failed/unavailable parry can block if guard active, shield/guard tool owned and energy≥8. Block multiplies post-mitigation damage by.45 for shield, .70 for weapon guard. Spend8 energy. Energy shortage removes block; no negative-energy free defense.
5. Crit then armor/resist, then block, then round once. `P_crit=clamp(0,.45,.05+critRating/250)`; crit multiplier `1.50+min(.50,critBonus)` (≤2.00). Crit applies to direct damage only, not statuses. Parried attacks never crit/trigger hit effects.

Damage by channel: raw physical = family base × power scale × optional counter × crit. Effective armor `max(0, armor-flatPen)*(1-clamp(0,.5,percentPen))`. Physical factor `100/(100+effectiveArmor)`. Element factor `1-clamp(-.25,.65,resist)` for heat/frost/spark/rot; individual resist may be negative but never below−25%. Pure damage bypasses these only when explicitly authored and has strict budget. Sum channels, apply block, round to nearest0.1HP (ties upward); min damage0.1 only if positive incoming raw damage. No hidden random±damage spread initially.

Base tier scaling `S(t)=1+0.06*min(t,20)` for t≥0. Above20, unlock sidegrades/mastery, not endless exponential damage. Player level grants skill choices and small bounded HP/energy upgrades, not automatic multiplication of every stat. Rarity adds build opportunities within a budget, not another multiplicative damage ladder.

Stagger: target meter0–100; unblocked hit adds weapon stagger, block adds25%, parry reflects12. Decay10/sec after1sec without hit. At100, interrupt windup and stagger6ticks, reset to0, then immune to new stagger for30ticks. Bosses use threshold160 and3tick stagger with50tick immunity. No infinite stun. Bleed/rot do not stagger or crit.

## Resource and status bounds

Starting proposed fixture traveler120HP,100energy; out-of-combat energy+12/sec, in combat+5/sec after a5tick spend delay. Health recovery requires time/rest or legal consumable. At25%HP, default AI retreat intent; route fallback protects unattended traveler, costs expedition time and carried unprotected common salvage at most, never gear, quest items or sentimental keepsakes. Initial slice should have no item-loss penalty.

Status instances indexed by source/channel, max3 damaging stacks total per target; each stack2damage/sec for4sec, refresh duration≤6sec, mitigation applies, cannot crit, lifesteal or proc other statuses. Frost gives−10% move/action rate per stack to max−30%, lasts3sec; action durations round up to ticks and never drop below family minimum. Spark adds a single next-hit bonus3 within3sec, no recursive chain. Exposed gives+10% direct damage for2sec, cannot stack. Ward absorbs up to12HP, expires5sec, refresh replaces rather than adds. Lifesteal ≤8% actual direct HP damage, excluding overkill/shields/DoT/reflection; max4HP/sec. Every triggered effect carries `origin=direct|trigger`; triggers cannot trigger triggers.

Affinities are tags granting options, not automatic damage. Wet can enable spark conduction but does not arbitrarily electrocute every water NPC. Explicit authored area effects check allegiance, radius, line and one-hit-per-target ledger.

## Battle AI

Policy per archetype chosen before encounter, no twitch requirement. Guarder holds near cover, attacks after enemy recovery; duelist spends energy on one dodge then flanks; heavy bait-and-parries but accepts slow recoveries; channeler builds charge while companion ward covers; peaceful traveler avoids tagged threats via provisions/routes. Behavior observes telegraphs, not future random rolls. Evaluate at5Hz within10Hz sim. Minimum commitment3ticks prevents stance jitter. Boss phase changes at70/35%HP telegraph a new pattern; safe recovery windows remain. No input puzzle requiring a tiny cursor to save an idle run.

Enemy examples: Bramble Bailiff (guard frontal, exposes side after8tick root slam); Porcelain Auditor (marks a conductive tile, fires after12ticks; dry stone is safe); Hollow Bell Keeper (two slow strikes then3sec cooling). Loot probabilities come from encounter definition, not how quickly the player clicked.

## Tactical backpack

Keep native bag150 + overflow30 as storage. Proposed 6×5 tactical layout is a separate optional equipment board referencing owned instance IDs. It does NOT delete or shrink storage. Two hand credits: one-hand costs1, two-hand2, offhand1. Armor slots limit bodies independently of board. Each active combat item has a footprint; rotate90° when permitted. Passive supplies occupy board cells if their synergy is enabled. Equipped items must fit declared slots/hand limit even if grid fits.

Orthogonal edge adjacency only, corners excluded. Synergy tags: edge (weapon handling), ward (defense), spark (charge), hearth (recovery), root (sustain), tide (condition), echo (counter). Each receiver accepts at most2 distinct source links; one source contributes once. Same-tag duplication uses full first bonus and half second. Total additive damage synergy capped+15%, recovery bonus+20%, rate bonus+10%. No adjacency multiplies adjacency. Preview shows valid edges and exact before/after stats. Example: weapon next to spark charm(+8% direct elemental component) and another spark source(+4%) gives+12%, not16%; a third gives0. No moving items while attack active to snapshot contradictory builds; commands apply at safe encounter boundary.

Auto-sort is deterministic layout-only, stable IDs, never sell/merge/equip automatically. Locked cells and protected items remain. If no legal packing, leave prior layout intact and explain overflow. Endangered legacy equipped items remain usable under legacy rules until user explicitly converts a loadout; migration must not unequip everything.

## Rarity, power and loot

Seven proposed rarity labels with shape/icons: Plain(dot), Uncommon(leaf), Rare(triangle), Relic(diamond), Mythic(star), Singular(crown), Heirloom(knot). **Heirloom is provenance/attachment, not a random power tier**; six roll bands plus a sentimental display designation. Catalog rarity ceilings use first six only. Quality0–100 affects repair/material value within±5% budget; progression tier, affixes, cosmetic finish, sentimental history and rarity remain distinct fields.

Conditional rarity probabilities per eligible equipment drop: Plain60%, Uncommon27%, Rare10%, Relic2.5%, Mythic.45%, Singular.05% (sum100%). These are initial proposals, not monetization odds or guarantees. Encounter has equipment-drop chance35%; otherwise resource bundle, with quest drops deterministic separately. Expected Singular equipment per ordinary encounter .000175, roughly1/5714; therefore never require Singular for a build. Named family pity: after12 eligible encounters without chosen family's item, next equipment result guarantees that family, rarity remains rolled. Pity advances only on committed encounter, persists, cannot be farmed by reload. Bosses guarantee one Rare-or-better using a separately normalized published table; no hidden claim the ordinary table applies.

At level t, power budget `B=20+2*min(t,20)`. Common base family consumes it; higher rarity reallocates up to20% to conditional affixes/utility instead of unlimited extra raw power. Affix cost units: +1% directdamage=1, +1%crit=2, +1armor=0.5, +1%resist=1.5, conditional proc=measured expectedvalue plus reliability premium. Rates/defenses subject to global caps regardless budget. Compare effective DPS and survival across target sets, not one dummy. Catalog entries are archetype recipes requiring later individual budget review.

## Merge, enchant, craft, repair

Three identical definition+star items → one next-star instance, max3stars. Stars0→1→2→3 grant utility/visual refinement and +3% base damage per star, additive(max9%), charged against high-tier budget. Never merge dissimilar heirlooms automatically. User selects survivor identity; consume other two with ancestry retained in compact provenance, preserve survivor appearance/locks, choose affix inheritance explicitly. All3 must be owned, unequipped, unreserved, unprotected unless individually confirmed. Cost10*(newStar)^2 salvage units. No rarity lottery from merging; same rarity and family required. Example3 plain0star swords +10salvage→one1star sword; 2swords or9salvage does nothing.

Enchant replaces one affix, with preview of permitted pool/cost and protection rules. Reroll cost escalates within session then cools by play milestones, never paid-money pressure. Max2 mechanical sockets; cosmetic tassels don't spend stat budget or secretly boost damage. Socket accepts tag/interface, not arbitrary scope-on-wand compatibility. Repair spends real material and work time, restores condition;0condition disables bonus rather than deleting treasured item. Craft recipes reserve inputs at start; interruption releases unused reservations. Finish atomically validates version/inputs, writes output+consumption+ledger in one save transaction. Duplicate completion token is a no-op; restore during prepare cannot double grant. No auto-sell/dismantle by default; explicit policies exclude equipped/locked/quest/sentimental/unique/provenance-first finds.

## Worked design cases (fixtures; not current-game results)

A: Sword/shield vs40armor,20evasion. Accuracy30→90%hit. Base24, critRating25→15%crit, multiplier1.5. Noncrit17.1429; crit25.7143. Expected direct per swing16.5857 before rounding, interval2sec→8.2929DPS. Incoming30 vs player20armor gives25HP, shield block11.25→11.3HP. Guard costs8; it is not permanent invulnerability.

B: Risky dagger. Base12, interval.8sec, accuracy10/evasion20→80%hit, critRating75→35%crit, multiplier1.75, enemy20armor. Expected10.1per swing→12.625DPS, but no shield and low stagger. Damage improves at the cost of exposure/energy; against armor100 it falls to7.575DPS. The model does not assert parity across encounters.

C: Parry hammer. Base34,3sec interval, accuracy30/evasion20→90%hit,5%crit, enemy40armor→7.4679DPS without counters. ParryRating40→30% success on eligible attempts. On successful parry, next hammer counter raw40.8; noncrit29.1429. A failed parry still requires a legal guard and costs resources. “Reliable” means readable planned opportunities, not guaranteed30% survival.

D: Coil/arcane staff. Physical10 againstarmor40 plus spark18 against25%resist gives20.6429noncrit;90%hit and10%crit at1.5→19.5075expected/2.4sec=8.1281DPS. Spark-resistant60% enemy reduces DPS to5.6475; dry-world physical sidearm becomes useful. No elemental rainbow that defeats all resistance.

E: Peaceful detour. Same quest gate offers a battle for35%equipment chance or owned2rations+45sec repair labor for guaranteed3salvage and route access. No combat XP for avoidance; craft XP8, map progress once. Crafting needs inputs and actual work. A pacifist build can progress without pretending an animation fought the boss.

Design arithmetic in `catalog/math-checks.json` checks these numbers, clamp extremes, probability totals, expected drop interval and example synergy cap. Not a combat simulation or playtest. Required future seeded tests:1000 encounters each of8builds against armor/evasion/resistance/telegraph sets; report survival/time/energy/loot distribution and seeds. Add10000 transaction replay/restore attempts and malformed-loadout fuzz cases. Test immortal block loops, attack-speed floors, parrycounter recursion, lifestealoverkill, DoTprocs, rare pity replay, merge races and exhausted pack. Do not call this balance complete until those engine tests and real observation exist.

A separate seeded100,000-swing Bernoulli sample per build checks the analytic direct-DPS expectation within2%. See `catalog/sampling-checks.json`. It deliberately excludes AI, energy, positions, defense, statuses and per-hit rounding; it is not a battle balance test.
