# Original pixel assets and rebuild

This pass stays in Canvas. No art purchase, Blender project, engine migration or downloaded reference artwork is required.

- `actor-poses.js`: editable logical joint/ground/head/hand/back poses. 21 tags, 85 exported frames including aliases/repeated holds; 45 unique pose rows. These counts describe the source, not 85 separately illustrated animation drawings.
- `actor-art.js`: original body shading/limb painter, bounded color-variant cache and equipment attachment controller. Existing catalog head/pack/item glyphs remain in `renderer.js`.
- `assets/traveler-body.png` and `.json`: 64×64 body cells, nominal tag timings and anchors. Runtime action phases/contact events select/hold frames; the atlas does not contain baked player gear or dictate simulation timing.
- `camp-layout.js`: station anchors and path links. `visual-camp.js`: original wide scenery, sideways tent, props, world-only water highlights, weather/light masks.

Run from any directory on this Deck:

```sh
/home/deck/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300/outputs/build-actor-atlas.cjs
```

The exporter uses the installed `@napi-rs/canvas` library in the bundled Codex runtime. On another development machine, change that require path to an installed copy. No running game or save is needed to export assets. It rewrites only the two atlas files; deploy deliberately after rebuilding. The runtime falls back to the same source painter if atlas loading fails and recolors body cells per equipped outfit.

## Asset audit

New authored poses: walking, seated rest, stirring, bent/kneeling tending, fishing, maintenance, attack, block, hit, sit/rise, unpack and horizontal sleeping. Actual catalog gear is layered at the pose anchors; a working/sleeping traveler stows the equipped weapon nearby. Leftward body/head orientation changes without mirroring equipment artwork/attachments. Sleeping quilt and camp bedroll use the owned crafted-cover state.

New scenery: lake framing, blue-stone shelter, neon comparison, cropped side tent, bench, dock, planters, cloud/star/rain/firefly/bird accents. These are code-authored pixel scenes, not a hand-painted commercial asset set.

Reused: catalog equipment silhouettes/appearance recipes, item attachments, head/pack art, travel backgrounds, existing wolf/wraith/golem art and the existing desktop companion.

Still simple: tent compression rather than cloth-by-cloth folding; bag/tool appearance swaps rather than a fully illustrated take-out/stow sequence; shared rest/roast/pet body poses; limited front/rear turn variation; basic creature recoil/defeat and no separate bespoke death sheets. Fishing uses cast/wait/reel arm frames with a simple line; gardening uses one watering/bending interaction. Food/XP feedback is text, not a fully animated inventory-transfer particle. Neon and water highlights are stylized, not physically accurate reflection passes. Further pixel polish remains appropriate before a commercial release.
