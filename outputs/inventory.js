(function (root) {
  "use strict";
  let defs = new Map(),
    data;
  const slots = ["weapon", "head", "outfit", "pack", "trinket", "rune"];
  function configure(d) {
    if (d.version !== 2 || !Array.isArray(d.items))
      throw Error("Invalid catalog");
    for (const i of d.items) {
      if (
        defs.has(i.id) ||
        !slots.includes(i.slot) ||
        !i.visual ||
        !i.pools.length
      )
        throw Error("Invalid catalog item " + i.id);
      defs.set(i.id, i);
    }
    data = d;
  }
  function view(i) {
    if (!i) return null;
    const d = defs.get(i.archetype);
    return d
      ? {
          ...d,
          ...i,
          key: d.id,
          power: d.power * (1 + i.r * 0.3),
          glow: d.glow.color,
          light: d.glow,
          perk: d.effect,
          visual: i.appearanceRecipe?.silhouette || d.visual,
          color: i.appearanceRecipe?.color || d.color,
          appearanceRecipe: i.appearanceRecipe || {version:1,silhouette:d.visual,color:d.color,material:d.tags?.[0]||"found"},
        }
      : {
          ...i,
          visual:i.visual||(!i.archetype&&Number.isInteger(i.n)?['staff','charm','bell','short-blade','compass','ring'][i.n]:undefined),
          color:i.color||(!i.archetype?['#b9c4b4','#79c986','#72bafa','#c296ee','#f2c365'][i.r]:undefined),
          name:
            i.name || (!i.archetype?['Ember wand','Moss charm','Moon bell','Glass thorn','Rain compass','Cinder ring'][i.n]:undefined) ||
            (i.archetype
              ? "Keepsake · " + i.archetype.replace(/-/g, " ")
              : undefined),
          power: i.power ?? (i.archetype ? 2 : undefined),
        };
  }
  function validateJourney(j) {
    for (const pool of Object.values(j.pools || {}))
      for (const row of pool)
        if (!defs.has(row.id)) throw Error("Unknown catalog item " + row.id);
    return j;
  }
  function roll(j, stage, rarity, id, rng, encounter = {}) {
    if (j.version === 1 && j.loot?.length) {
      const d = j.loot[Math.floor(rng() * j.loot.length)];
      return {
        ...d,
        id,
        n: 0,
        r: rarity,
        star: 1,
        origin: j.id,
        favorite: false,
        affixes: [],
      };
    }
    const pool = stage.pool || (stage.biome === "neon" ? "neon" : "woodland");
    const region = j.pools?.[pool];
    let eligible = [...defs.values()].filter(
      (d) =>
        (region ? region.some((i) => i.id === d.id) : d.pools.includes(pool)) &&
        d.rarityFloor <= rarity,
    );
    if (encounter.lootTags?.length) {
      const narrowed = eligible.filter((d) =>
        encounter.lootTags.includes(d.slot),
      );
      if (narrowed.length) eligible = narrowed;
    }
    const weight = (d) =>
      region?.find((i) => i.id === d.id)?.weight ?? d.weight;
    if (!eligible.length)
      eligible = [...defs.values()].filter((d) => d.rarityFloor <= rarity);
    let x = rng() * eligible.reduce((n, d) => n + weight(d), 0),
      d = eligible.at(-1);
    for (const a of eligible) {
      x -= weight(a);
      if (x <= 0) {
        d = a;
        break;
      }
    }
    const affixes =
      rarity >= 2
        ? [d.allowedAffixes[Math.floor(rng() * d.allowedAffixes.length)]]
        : [];
    if (rarity >= 4) {
      const second = d.allowedAffixes.find((a) => !affixes.includes(a));
      if (second) affixes.push(second);
    }
    return {
      id,
      archetype: d.id,
      appearanceRecipe: {version:1,silhouette:d.visual,color:d.color,material:d.tags?.[0]||"found"},
      origin: j.id,
      r: rarity,
      star: 1,
      seed: Math.floor(rng() * 4294967296),
      affixes,
      favorite: false,
    };
  }
  function add(s, i) {
    s.overflow ??= [];
    s.materials ??= { scrap: 0 };
    if (
      s.autoSalvage >= 0 &&
      i.r <= s.autoSalvage &&
      !protectedItem(s,i) &&
      !view(i).tags?.includes("artifact")
    ) {
      s.materials.scrap += 1 + i.r;
      return "salvaged";
    }
    if (s.bag.length < 150) {
      s.bag.push(i);
      return "bag";
    }
    if (s.overflow.length >= 30) {
      const oldest = s.overflow.shift();
      s.materials.scrap += 1 + oldest.r;
    }
    s.overflow.push(i);
    return "overflow";
  }
  function protectedItem(s, i) {
    return (
      i.favorite ||
      i.id === s.equipped ||
      i.id === s.rune ||
      Object.values(s.gear || {}).includes(i.id)
    );
  }
  function mergeCandidates(s) {
    const groups = new Map();
    for (const i of s.bag) {
      if (i.star >= 3 || protectedItem(s, i)) continue;
      const key = [
        i.archetype || i.key || i.n,
        i.origin || "legacy",
        i.r,
        i.star,
      ].join(":");
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(i);
    }
    return [...groups.values()]
      .filter((a) => a.length >= 3)
      .map((a) => a.slice(0, 3));
  }
  function merge(s, ids) {
    const group = mergeCandidates(s).find((a) =>
      a.every((i) => ids.includes(i.id)),
    );
    if (!group) return false;
    const base = group.slice().sort((a, b) => a.id - b.id)[0];
    s.bag = s.bag.filter((i) => !group.includes(i));
    s.bag.push({ ...base, id: s.next++, star: base.star + 1 });
    return true;
  }
  function attach(s, id, attachment) {
    const item=s.bag.find(i=>i.id===id), slot=view(item)?.slot;
    if(!item || !(slot==='weapon' ? ['ember','frost'] : slot==='pack' ? ['larder'] : []).includes(attachment) || (item.attachments||[]).includes(attachment) || (item.attachments||[]).length>=2 || (s.materials.scrap||0)<2 || (s.coins||0)<5)return false;
    s.materials.scrap-=2;s.coins-=5;item.attachments=[...(item.attachments||[]),attachment];return true;
  }
  function effects(s) {
    const active = new Set([
      s.equipped,
      s.rune,
      ...Object.values(s.gear || {}),
    ]);
    const result = {};
    for (const i of s.bag.filter((i) => active.has(i.id))) {
      const d = view(i);
      result[d.perk] = (result[d.perk] || 0) + i.star;
      for (const a of i.attachments || []) {
        const stat={ember:'lifesteal',frost:'ward',larder:'scavenger'}[a];
        if(stat)result[stat]=(result[stat]||0)+i.star;
      }
      for (const a of i.affixes || []) {
        const def = data?.affixes[a];
        if (def) result[def.stat] = (result[def.stat] || 0) + def.value;
      }
    }
    return result;
  }
  const api = {
    ready: () => defs.size > 0,
    configure,
    validateJourney,
    view,
    roll,
    add,
    mergeCandidates,
    merge,
    effects,
    attach,
    protectedItem,
    slots,
  };
  root.AcreInventory = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
