# Visual pass art direction — 10 October 2026

Chosen composition: wide lakeside camp, fixed camera, warm inhabited foreground against cool expansive scenery. Left tent is seen side-on and cropped by the edge; its entrance frames the bedroll. Seat/fire are the visual center. A small workbench, two portable planters and water access sit to the right. Character paths connect real station anchors. Alternative rejected: centered triangular tent with radial stations; it repeats the current visual obstruction and makes the traveler secondary.

## Reference observations

| Reference | Directly observed | Adopt/change |
|---|---|---|
| Lootborne saved camp/inventory screenshot and official animated store presentation | Central fire and seated figure, purple distant silhouettes, stable lower stat strip, independent gear panel; successive browser captures show changing fire frames and equipment panel contents | Compact hierarchy and warm/cool depth; original Acre palette/frame/body art. No claim to have observed complete walk/attack cycles from these captures. |
| Rusty's Retirement official store description | Plant/water/harvest → resources → upgrades described; screenshot baseline is supplemental | Productive actions have visible objects and useful outputs. |
| Ropuka's Idle Island official store description | Small inhabitant, tool upgrades and decoration described | Calm long activities, readable silhouette; no constant scene switching. |
| Acre renderer and saved comparison/playback | Standing body reused for several actions, action-position teleport, front tent, letterboxed scene | Authored articulated key poses, station movement state, wide camp composition. |

Sources: https://store.steampowered.com/app/4335620/Lootborne/ ; https://store.steampowered.com/app/2666510/Rustys_Retirement/ ; https://store.steampowered.com/app/3416070/Ropukas_Idle_Island/ . Browser presentation was visually inspected; no downloaded media/assets are incorporated.

## Asset and pixel decisions

Keep Canvas. Author source-controlled pose definitions and export a small original body atlas plus frame anchors/timings. Gear remains layered using existing catalog silhouettes/appearance recipes. No art purchase or engine dependency. Camp is authored at 460×180, displayed at 1× in the compact window; travel retains the existing 320×180 scenery centered in a matching wide matte for this pass. This preserves crisp pixel scale without stretching old backgrounds. Expanded rendering uses integer scale.

Palette ramps: ink #101d29 → blue shadow #213546 → teal #38585d; moss #536d5a → sage #829279; canvas #805d43 → ochre #b58c5f → cream #e8c799; fire #b94738 → orange #ed9253 → pale gold #ffe3a0. Use a one-pixel silhouette border selectively, two-step material shading and a common upper-left ambient light. Fire adds lower-right warmth. Character/gear are brighter than distant scenery; rarity colors remain catalog-defined.

Actor roughly 76–88 pixels standing at compact scale. Seated/kneeling/lying poses change hips, torso and limbs. Hand/head/back anchors attach actual gear per frame. Walk at 8 frames/sec; work at 6–8; anticipation/contact/recovery use unequal durations. Background and camera remain calm; reduced motion freezes ambient drift without changing simulation.

## Organization

Top compact HUD: traveler/rank/level, currency, HP and energy; exact details available by clicking. Bottom: contextual expedition, pack, camp, menu. Scene labels remain terse. No fake PvP rank. Rank titles derive from existing level: Trailhand, Wayfinder, Hearthkeeper, Farwalker, Starfarer.

Station anchors: entrance/bedroll left, seat near center-left, cook/fire center, maintain/weave right, planters far right, water behind-right. Arrival and packing stage props logically; movement precedes work. Productive output commits once at task completion; interrupted work has no input/output transaction.

## Work and reward map

Sleep → energy/recovery; cook/roast → meal or ration benefit/cooking XP; water+rod → fish/fishing XP; ripe existing plot → food/gardening XP; actual equipped item+scrap → three-encounter preparation; learned field stitching+materials → one persistent quilt. No livestock or large farming economy. Ambient pet/rest/fire gestures need not pay XP.

## Final asset checklist

New: body pose source/atlas, wide camp scene, sideways tent, station paths, connected task transitions, compact stat HUD, layered ambient weather. Reused: actual catalog equipment, head/pack identity, companion, travel scenery and creature silhouettes. Creature wind-up/lunge, hit flash and brief defeat silhouette were reviewed; blade/staff motion uses event contact, with ranged presentation still limited to existing generic glyph support. ASSET-PIPELINE.md names remaining coarse transitions and reused poses. The body atlas contains 85 tagged frames including aliases/holds, 45 unique pose rows. It is not 85 separately painted character drawings.

Final review repairs: sleeping head orientation; seated log contact; leftward station walking; continuous walk-to-tent departure; actual weapon stowage while fishing; anchor-following held/stowed glow; owned bedroll visibility; preserved keepsake rack and fictional lunar clock. The compact browser provider downsamples screenshots to 307×160 despite a measured 460×240 CSS viewport; the separate native-grid composition/pose/lighting sheets supply unscaled renderer evidence.
