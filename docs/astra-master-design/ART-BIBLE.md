# Master art bible — the lantern greenhouse island
SPEC ONLY production directions • exact approved PNG verified • Astra, 12 October 2026

## 1. Composition before decoration

Use an orthographic Watch camera initially; no forced perspective painted into assets. Match the approved front three-quarter view before authoring the unseen rear. Establish a normalized composition board with x,y in [0,1] of the square reference: home mass center (.54,.32), lantern oak (.22,.36), traveler (.30,.47), fire (.37,.50), pond (.65,.55), windmill (.85,.38), main waterfall (.76,.70), cyan engine (.49,.80), moon (.86,.14). These are manual art-direction estimates, not extracted survey coordinates. The house's roof is a broad diagonal glass plane, not a narrow upright triangle. The cliff tapers in broken lobes around a substantial mechanical belly, not a shallow pancake with repeated portholes.

At native landscape Watch, allocate roughly 70–80% width to the island, leave tool space in the margins, and let the waterfall/core descend below the ground plane. Keep the traveler/fire and porch readable against quieter surfaces. No permanent large bottom HUD. Do not make every surface equally contrasty. Most fine flowers become grouped color accents; repeated evenly spaced trees, windows, stones and rivets are a failure even when the count increases.

Produce three approval boards: grayscale silhouette/values; broad color/light; fully shaded geometry. If the first two do not clearly suggest the approved place, stop adding detail and repair them. Native 460×240 is the acceptance view; a large Blender render is a construction aid.

## 2. Blender production contract

One meter is the source unit. Adult reference height 1.75m, door opening at least2.05×0.9m; chair seat0.43m, table0.72m, bed1.95×0.85m. Body variants adjust reach/seat anchors rather than scaling all furniture. Island home region initially around18×14m, elevations authored in meters. Visual Glance transform is separate from simulation coordinates.

Editable collections: LAND/CLIFF/ROOTS; HOME/SHELL/INTERIOR/GLASS; POND/SHORE/FALL; OAK/CONIFERS/UNDERGROWTH; ENGINE/PIPEWORK; FURNITURE/STATIONS; LIGHTS; ANCHORS/COLLISION; FX_GUIDES. Each asset has persistent name, pivot, real size, LODs, collision proxy, bounds, provenance and export revision. Make visual, collision and navigation layers explicit. Export anchors alongside GLB; avoid guessing positions again in JS.

**Cliff:** hand-sculpt 5–7 interlocking rock volumes with different strata angles; broad eroded faces, soil cap, root penetrations, negative spaces and occasional slab breaks. Author one coherent underside silhouette from front/side/rear. Bake larger fracture and soil normals to a modest atlas; geometry supplies silhouettes. Roots originate at actual trees and spread into cracks. Avoid identical vertical cylinders or randomized rocks floating beside a smooth disk.

**Home:** heavy timber A-frame with stone footing, deliberately uneven shingles, capped joints, copper flashing and glass framed by structural ribs. Greenhouse pane spacing follows roof rafters. Plant shelves are behind glass with depth and warm illumination. Author a real door, porch, stairs with tread/riser rhythm, loft bed and accessible kitchen, keeping a clear continuous route. Roof cutaway is optional view occlusion, never teleportation through the roof. Keep bright glass from hiding every plant silhouette.

**Oak:** one expressive trunk with large branch gestures, two or three subordinate masses and leaf clusters shaped around lantern negative space. Bent twigs carry leaf cards with painted opacity; branch/leaf motion uses coherent shared wind, not independent shaking. Conifers need layered boughs and softened asymmetry, not cones. Grass grows in patches with a silhouette hierarchy; paths and tree roots remove it physically.

**Pond/fall:** an irregular shoreline, shallow shelf, dark center, lilies rooted in plausible patches; feeder and outlet have connected water elevations. Waterfall has a curved lip, several ribbons, broken foam and tapered mist, not a flat blue rectangular banner. A small screen-space reflection or planar pass is optional and measured; until implemented, call moving light glints “specular highlights,” not reflections. No fake image of a house in the water that ignores orbit.

**Undercroft:** copper service pipes follow actual supports and bends into a few unequal lit chambers. One central cyan engine with cage and hanging support, surrounding darker housings, amber maintenance hatch and chains. Space between structures matters. Home utilities can eventually attach to these named nodes. The rear has a repair landing, pipe access and cliff continuity, not copied front windows.

## 3. Materials and color script

| Role | Palette anchors | Surface and light rule |
|---|---|---|
| Night depth | #10182B #25253D #465274 | Blue-violet readable shadow; reserve near-black for crevices. |
| Living green | #263D32 #536746 #93A65A | Hue shifts across light ramps; no one solid green material for all plants. |
| Soil/stone | #443A43 #75635A #A6967E | Broad painted planes plus sparse fine detail; warm lit edges, cool shade. |
| Timber/copper | #4B302C #976047 #C79462 | Grain follows structure, oxidized recesses, restrained bevel highlights. |
| Lantern/fire | #D96B35 #FFB85C #FFE2A0 | Hot core small; amber light changes nearby wood, skin and leaves. |
| Machinery | #17464C #3BAEB7 #A0F4EA | Cyan concentrated below; nature remains dominant above. |
| Neon district | #111B28 #614567 #DA7694 #69D9D0 | Wet ceramic/copper; two accent hues per block, quiet human skin. |

Target approximate scene distribution: 65% quiet mid/dark masses, 25% readable lit planes, 8% saturated accents, 2% near-white cores. These are composition targets, not shader clamps. Day shifts ambient toward muted slate/cream; lamps remain warm but less dominant. Rain darkens absorbent surfaces and adds selected edge/specular responses. Snow rests on upward surfaces with local occlusion and tracked displacement; a white overlay alone is not snow ecology.

Author 512–1024px shared atlases first; reserve higher resolution for demonstrably useful Inspect detail. Albedo must not bake a permanent bright lamp onto an unlit opposite wall. Roughness distinguishes cloth, patinated copper, wet stone, glass and glazed ceramic. Use restrained 3–5-band light shaping while preserving smooth skin/fabric gradients where needed. “Stained glass” means controlled faceted hue and transmitted color accents, not triangulating every face.

Begin with one shadowed sun/moon key plus hemispheric fill and a small measured pool of local lights. Keep existing six-light cost as baseline; prefer clustered emissive props with shared actual illumination where spatially defensible. Update distant flicker below render rate. Bloom radius must not swallow the hand, plant or lantern frame at native size. Contact shadows under feet/seat/pot establish weight. Clouds are moving volumetric-looking cards or low-cost layered meshes with depth and soft opacity, never proof of desktop alpha. Stars/moon are optional atmosphere mode; desktop mode ultimately has true transparent surroundings.

## 4. Character: one body, all angles

| Candidate | Strength | Failure / decision |
|---|---|---|
| Current live skinned render-to-texture impostor | Reuses rig/clips and equipment, economical far rendering | Eight-angle snapping, planar contact and hard orbit intersections; retain only where hidden by small scale. |
| Directional hand-painted clothing layers | Excellent controlled pixel silhouettes | Explodes with outfit×pose×angle; weak arbitrary orbit and hand contact. Use for icons/portraits, not primary actor. |
| Prerendered Blender sprite atlas | Consistent art, cheap runtime | New gear/lighting need rebakes; no true continuous rotation. Good distant NPCs and limited companion states. |
| **Selected hybrid** | Same skinned source for Inspect/Watch, optional impostor at Glance; pixel treatment after shading | Prototype pose-preserving transition; require measured benefit before adding complexity. Do not replace the rig or build a second actor. |

Keep source skin/hair/body identity saved. Gear mesh resolves from actual instance definition and socket; unknown item → small neutral appropriate placeholder with diagnostic, never a giant default staff. Skin coverage masks prevent chest/legs showing through armor. Layer order: skin → base cloth → fitted armor → coat/cape → belts/backpack → held/stowed equipment → tiny charms. A cloak and pack need fitted variants or explicit occlusion zones, not two intersecting meshes.

Slots: hair/head/face/neck; shoulders/chest/back cloak; sleeves/left+right forearms; hands; left+right wrist; two gameplay rings; belt/pouches; trousers/knees/shins/boots; main/off hand; back pack, bedroll, tool rail, bow and quiver. Extra cosmetic rings may be visual only. Equipment defines grip transform, stow transform, reach envelope, draw clip, sheath volume and body coverage. Two-handed tools reserve both hands during use. Fishing does not leave a sword held through the rod. A necklace can be invisible behind a collar; Inspect inventory offers a truthful magnified item view instead of drawing it over armor.

Glance: enlarged actor plus active station contact group, simplified foliage; micro jewelry represented by a restrained clasp accent. Watch: full gesture, hat/pack/weapon and camp details. Inspect: actual fingers, cuffs, stitches, engraved metal, tools and interior. No bright pixel for every trinket at far zoom. Transition scales continuously; stop zoom at geometry limits, don't move hands away from the rod to satisfy a screen ratio. Provide eight cardinal/diagonal and continuous orbit checks for each hero outfit.

## 5. Acting, not bouncing

Pose library: plant-foot walk/turn, reach/grasp/stow, sit/stand, cast/wait/reel/land, stir/taste/serve/wash, read/turn page/close, sharpen/inspect, lie/sleep/wake, strike/recover/guard/parry/recoil. Use anticipation, held contact, follow-through and settle. Subtle breaths do not move the pelvis through furniture. Hands follow tool sockets; feet contact terrain; tool impacts coincide with simulation event markers.

Premium 55–75s cooking study: notice hunger → walk to stocked station → set pack aside → take owned pot and food → place pot, check flame → stir with varying wrist/shoulder rhythm → lean back from steam → taste → serve and legally settle once → eat → rinse/stow → look toward next goal. The same loop may sustain longer; do not repeat tasting every second. Chair, pot, ladle and flame positions must all agree. No resources means select another eligible action, not imaginary cooking.

Combat telegraphs: silhouette windup, clear attack arc, contact flash below2frames brightness, recoil/stagger in body, recover/stow. Shields rotate to cover; dodges move feet without crossing cliff/obstacle. A miss changes body follow-through and produces no hit spark. Ranged arrows originate at bow/string and land at selected surface; state does not depend on variable render frames.

## 6. Interface and three desktop presences

Default shows world, one small intent glyph and an optional critical-warning bead. Hover/tap opens original copper hinge instruments for Journey / Pack / Home with accessible text labels and ≥28px targets. Drawers grow inward from window edges, never off-screen. Status rings use shape plus color, actual values on request. Mouse-only return/recenter always reachable; Escape closes the top drawer. Menus do not pause actions unless labeled Pause is used. Reduced motion eliminates flourish, not information.

Battler view owns sim; circular home view subscribes read-only and sends commands to owner; monkey overlay subscribes similarly. If owner absent, viewers show asleep/disconnected rather than becoming a writer. Native desktop alpha needs an isolated host rendering over two changing backgrounds with no trails, focus theft or rectangular input interception. Verify transparent pixels pass clicks through and visible controls receive them. Moonlight shows the composed desktop, not a separate alpha transport promise. Until proof, show honest framed windows; do not deploy experimental host.

Monkey: idle five-to-ten-minute popcorn/hammock routines; individual kernels create a bounded triangular pile; cleanup is a deliberate click/task with cosmetic state. No automatic OS clicks or screen-text reading. Window bounds can guide perching with permission; “peeking behind” uses an overlay mask and is described as visual occlusion, not secretly rearranging windows. Costume derives from earned pet gear; at most one desktop pet instance by default, optional second explicitly enabled. In-game pet and desktop pet share identity, not independent rewards.

## 7. Production budgets and acceptance

Proposed starting limits: native frame p95≤40ms and median near33.3ms over ten minutes; CPU p95≤10ms; ≤160 draws, ≤220k visible triangles, ≤128MB resident art textures. These are targets requiring measurement, not known hardware guarantees. Keep background window throttling and 10Hz state separate. Warm load and 60min memory slope must be reported; no extrapolating a one-minute capture to years.

Ten repeat failures and falsification tests:
1. Pancake island → silhouette compare front/side/rear; underside has real depth and asymmetrical inhabited mass.
2. Generic A-frame → owner identifies greenhouse from460×240 unlabeled crop; broad glazed roof/porch/rose window retained.
3. Cone forest → tree silhouette crop clearly separates oak from conifers with branch rhythm.
4. Blue banner fall → continuous video shows outlet, downward variation, splash/mist; no disconnected rectangle at orbit.
5. Unreadable darkness → grayscale capture preserves actor/steps/door in night; glare doesn't obscure them.
6. Wrong gear/sign → every visible held asset resolves to saved equipped/active-tool instance; unknown charm never becomes staff.
7. Furniture clipping → seated pelvis/feet and doorway clearance verified at8angles and three scales.
8. Animation without purpose → legal owned-input activity logs one outcome, exits safely and keeps running with Pack open.
9. Copy-preview rewards → native before/after IDs unchanged; fixture rewards clearly labeled in footage and report.
10. False desktop object → compositor over two live backgrounds plus hit-test proof; otherwise BLOCKED.

Premium asset approval requires editable source, provenance, preview at three scales, full orbit, exact socket/anchor contract, runtime perf and owner review. Do not count a GLB import as artistic acceptance. The existing licensed traveler remains in its restricted lane; no new raw redistribution rights are asserted here. Original catalog designs need their own source authorship records once modeled.
