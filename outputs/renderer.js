/* Pixel-frame actors and cached scenery. All world effects precede the UI. */
(function (root) {
  "use strict";
  const W = 320,
    H = 180,
    scenes = new Map(),
    masks = new Map();
  const P = {
    meadow: ["#adc7c0", "#789770", "#294e43"],
    village: ["#b9c7b2", "#829366", "#354e40"],
    ruins: ["#9aaeb3", "#738778", "#314c4e"],
    alpine: ["#b8d3d6", "#759ca5", "#324e62"],
    snow: ["#c7dae0", "#a0b8bd", "#526a7c"],
    cavern: ["#232e43", "#3a555b", "#182936"],
    goldwood: ["#c6c89e", "#9b985e", "#455c43"],
    river: ["#acd0cb", "#719f8e", "#2e5358"],
    city: ["#b8c8c0", "#7a9490", "#364e59"],
    neon: ["#202c49", "#345462", "#152936"],
  };
  const INK = "#162c34",
    GOLD = "#d6b879";
  function rect(g, x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  // Integer scanlines preserve hard pixel edges even on diagonal silhouettes.
  function poly(g, points, color) {
    g.fillStyle = color;
    const ymin = Math.ceil(Math.min(...points.map((p) => p[1]))),
      ymax = Math.floor(Math.max(...points.map((p) => p[1])));
    for (let y = ymin; y < ymax; y++) {
      const crossings = [];
      for (let i = 0; i < points.length; i++) {
        const a = points[i],
          b = points[(i + 1) % points.length];
        if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y))
          crossings.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
      }
      crossings.sort((a, b) => a - b);
      for (let i = 0; i + 1 < crossings.length; i += 2)
        g.fillRect(
          Math.ceil(crossings[i]),
          y,
          Math.max(
            1,
            Math.floor(crossings[i + 1]) - Math.ceil(crossings[i]) + 1,
          ),
          1,
        );
    }
  }
  function canvas(w = W, h = H) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }
  function bounded(map, key, value, max) {
    if (map.size >= max) map.delete(map.keys().next().value);
    map.set(key, value);
    return value;
  }
  function tree(g, x, y, size, p, seed) {
    rect(g, x - 2, y - size * 0.55, 5, size * 0.55, "#4c5142");
    rect(g, x, y - size * 0.55, 2, size * 0.55, "#787451");
    const b = Math.floor(size * 0.3);
    for (let k = 0; k < 4; k++) {
      const yy = y - size + k * b * 0.48,
        ww = b + k * 2;
      rect(g, x - ww, yy, ww * 2, 6, p);
      rect(g, x - ww + 4, yy - 3, ww * 2 - 8, 5, p);
      rect(g, x - ww + 3, yy + 1, 6, 2, seed % 2 ? "#63826a" : "#769176");
    }
    rect(g, x - 4, y - 1, 9, 2, "#3b5f4b");
  }
  function scene(stage, template, seed) {
    const key = JSON.stringify([stage.biome, stage.palette, template, seed]);
    if (scenes.has(key)) return scenes.get(key);
    const biome = stage.biome || "meadow",
      palette = P[biome] || P.meadow,
      sky = stage.palette?.[1] || palette[0],
      ground = stage.palette?.[0] || palette[1];
    const far = canvas(),
      mid = canvas(),
      base = canvas(),
      front = canvas();
    let g = far.getContext("2d");
    // Stair-stepped ridgelines give the distant layer a pixel silhouette.
    for (let layer = 0; layer < 2; layer++)
      for (let x = -8; x < 330; x += 4) {
        const y =
          52 +
          layer * 15 +
          Math.sin((x + layer * 39) / 45) * 12 +
          Math.sin(x / 18) * 4;
        rect(g, x, y, 4, 112 - y, layer ? palette[1] : "#66888d");
        if (biome === "snow" || biome === "alpine")
          rect(g, x, y, 4, 3, "#d3e0d8");
      }
    if (biome === "cavern") {
      g.clearRect(0, 0, W, H);
      for (let x = 0; x < W; x += 12) {
        rect(g, x, 0, 12, 35 + JourneyEngine.random(seed, x) * 45, INK);
        rect(g, x, 90, 12, 40, "#344951");
      }
    }
    g = base.getContext("2d");
    rect(g, 0, 90, W, 90, ground);
    for (let i = 0; i < 160; i++) {
      const x = JourneyEngine.random(seed, i) * 320,
        y = 96 + JourneyEngine.random(seed, i + 300) * 84;
      rect(g, x, y, 2 + (i % 3), 1, i % 3 ? "#799176" : "#b0aa77");
    }
    const lake = template === "lake-edge" || biome === "river";
    const water = lake
      ? [
          [0, 119],
          [49, 113],
          [92, 124],
          [113, 145],
          [151, 180],
          [0, 180],
        ]
      : null;
    if (template === "ridge") {
      for (let k = 0; k < 6; k++) {
        rect(g, 0, 100 + k * 13, 40 + k * 10, 8, palette[2]);
        rect(g, 242 - k * 5, 98 + k * 13, 90, 6, "#577065");
      }
      poly(
        g,
        [
          [167, 91],
          [182, 91],
          [246, 180],
          [100, 180],
        ],
        "#b2a77a",
      );
    } else if (template === "grove") {
      poly(
        g,
        [
          [145, 92],
          [162, 92],
          [224, 180],
          [106, 180],
        ],
        "#9a986c",
      );
    } else {
      poly(
        g,
        [
          [106, 99],
          [123, 98],
          [245, 180],
          [170, 180],
        ],
        "#a9a77b",
      );
    }
    if (water) {
      poly(g, water, biome === "neon" ? "#244d66" : "#3d7b8a");
      for (let i = 0; i < 8; i++)
        rect(g, 4 + i * 9, 121 + i * 6, 15, 1, "#74a9ad");
      poly(
        g,
        [
          [56, 116],
          [62, 115],
          [110, 144],
          [151, 180],
          [144, 180],
          [104, 147],
        ],
        "#cfbd87",
      );
    }
    g = mid.getContext("2d");
    for (let i = 0; i < 18; i++) {
      const x = Math.floor(JourneyEngine.random(seed, i + 600) * 320),
        y = 96 + Math.floor(JourneyEngine.random(seed, i + 700) * 23);
      if (x > 98 && x < 228) continue;
      if (water && x < 100 && y > 106) continue;
      if (biome === "neon" || biome === "city") {
        const h = 32 + Math.floor(JourneyEngine.random(seed, i + 800) * 50);
        rect(g, x, y - h, 18, h, palette[2]);
        rect(g, x + 2, y - h + 4, 2, h - 6, "#466875");
        for (let q = 0; q < 5; q++) {
          rect(
            g,
            x + 7,
            y - h + 6 + q * 9,
            6,
            3,
            q % 2 ? "#8ac1bd" : "#b69dc4",
          );
        }
        rect(g, x - 2, y - h, 22, 2, "#6e899b");
      } else if (biome === "ruins" || biome === "cavern") {
        rect(g, x, y - 24, 9, 25, "#536b68");
        rect(g, x + 1, y - 23, 3, 23, "#9aa99a");
        rect(g, x - 3, y - 26, 15, 4, "#b0b39b");
        if (biome === "cavern")
          poly(
            g,
            [
              [x - 5, y],
              [x - 1, y - 16],
              [x + 5, y - 4],
            ],
            "#69a5b1",
          );
      } else if (biome === "village") {
        poly(
          g,
          [
            [x - 12, y - 22],
            [x + 7, y - 38],
            [x + 24, y - 22],
          ],
          "#645f4a",
        );
        rect(g, x - 8, y - 22, 28, 24, "#bbb48c");
        rect(g, x + 2, y - 13, 7, 15, "#455649");
        rect(g, x - 4, y - 16, 4, 5, "#e0cd8a");
      } else tree(g, x, y, template === "grove" ? 58 : 40, palette[2], i);
    }
    g = front.getContext("2d");
    for (let side = 0; side < 2; side++) {
      const x = side ? 304 : 8;
      tree(g, x, 185, template === "grove" ? 95 : 55, INK, side);
      for (let q = 0; q < 7; q++)
        rect(g, x - 12 + q * 4, 174 - (q % 3) * 3, 2, 8, "#466c57");
    }
    return bounded(
      scenes,
      key,
      { far, mid, base, front, water, sky, palette, template },
      24,
    );
  }
  function weapon(g, x, y, item = {}, frame = 0) {
    if(!item)return;
    const k = item.visual || item.kind || "staff",
      c = item.color || item.glow?.color || item.glow || "#c6d9cf";
    g.save();
    g.translate(Math.round(x), Math.round(y));
    for(const [j,a] of (item.attachments||[]).entries()) {
      const c={ember:"#ef9e61",frost:"#8ed1e5",larder:"#b8c97b"}[a];
      rect(g,-5-j*3,-8,3,9,c);rect(g,-6-j*3,-1,5,3,c);
    }
    if (k === "silver-road-staff") {
      rect(g,-1,-32,3,36,"#665c53");rect(g,0,-30,1,32,c);rect(g,-5,-35,11,5,"#637f85");rect(g,-3,-38,7,7,c);rect(g,0,-37,2,3,"#fff3b6");rect(g,-5,-15,9,3,"#bb9565");rect(g,4,-13,2,11,"#81988c");
    } else if (k === "orchard-crown") {
      rect(g,-9,-5,18,5,"#77634b");rect(g,-8,-10,3,7,c);rect(g,-2,-14,4,11,c);rect(g,5,-10,3,7,c);rect(g,-2,-10,4,3,"#a8d9b4");rect(g,-5,-3,2,2,"#eee0a7");
    } else if (k === "fishing-rod") {
      rect(g,0,-34,2,38,"#b89665");rect(g,2,-34,12,1,"#d5c7a0");rect(g,13,-33,1,27,"#c3d7d0");rect(g,11,-7,3,2,"#d1e1cf");
    } else if (k.includes("blade")) {
      const len = k === "long-blade" ? 26 : k === "short-blade" ? 12 : 19;
      rect(g, -1, -len, 4, len, INK);
      rect(g, 0, -len, 2, len, c);
      if (k === "cleaver-blade") rect(g, -4, -len, 4, len - 3, c);
      if (k === "crown-blade")
        for (let q = 0; q < 3; q++) rect(g, -4 + q * 4, -5, 2, 6, GOLD);
      rect(g, -3, 0, 8, 2, GOLD);
      rect(g, 0, 2, 2, 5, "#5b493e");
      if (k === "curved-blade") {
        rect(g, 2, -len, 3, 7, c);
        rect(g, 4, -len - 2, 2, 4, c);
      }
    } else if (k === "bracers") {
      rect(g, -7, -9, 5, 11, INK);
      rect(g, -6, -8, 3, 8, c);
      rect(g, 3, -9, 5, 11, INK);
      rect(g, 4, -8, 3, 8, c);
      for (const a of [-6, 4])
        poly(
          g,
          [
            [a, -8],
            [a - 2, -18],
            [a + 2, -12],
          ],
          c,
        );
    } else if (k === "axe" || k === "hammer") {
      rect(g, 0, -21, 2, 27, "#987952");
      if (k === "axe")
        poly(
          g,
          [
            [-7, -22],
            [5, -19],
            [6, -11],
            [-6, -10],
            [-4, -16],
          ],
          c,
        );
      else {
        rect(g, -7, -21, 16, 8, INK);
        rect(g, -6, -20, 14, 6, c);
        rect(g, -4, -19, 3, 4, "#f1e0b8");
      }
    } else if (k === "bow") {
      poly(
        g,
        [
          [0, -24],
          [8, -18],
          [10, -9],
          [7, 0],
          [0, 5],
          [4, -4],
          [6, -10],
          [4, -18],
        ],
        "#c4a477",
      );
      rect(g, 0, -23, 1, 28, "#dad2ae");
      rect(g, -4, -8, 16, 1, c);
    } else if (k === "shield") {
      poly(
        g,
        [
          [-7, -20],
          [8, -20],
          [8, -5],
          [0, 4],
          [-7, -5],
        ],
        INK,
      );
      poly(
        g,
        [
          [-5, -18],
          [6, -18],
          [6, -6],
          [0, 1],
          [-5, -6],
        ],
        c,
      );
      rect(g, -1, -16, 2, 12, GOLD);
      rect(g, -4, -11, 8, 2, GOLD);
    } else if (
      [
        "tooth",
        "beetle",
        "thimble",
        "kettle",
        "token",
        "acorn",
        "spool",
        "coil",
        "hearthstone",
      ].includes(k)
    ) {
      if (k === "tooth")
        poly(
          g,
          [
            [-4, -15],
            [4, -15],
            [2, -7],
            [-3, 0],
          ],
          c,
        );
      if (k === "beetle") {
        rect(g, -4, -12, 9, 10, c);
        rect(g, 0, -12, 1, 10, INK);
        for (let a = 0; a < 3; a++) rect(g, -7, -10 + a * 3, 15, 1, c);
      }
      if (k === "thimble") {
        poly(
          g,
          [
            [-5, 0],
            [-4, -12],
            [4, -12],
            [5, 0],
          ],
          c,
        );
        for (let a = 0; a < 3; a++) rect(g, -2, -10 + a * 3, 1, 1, INK);
      }
      if (k === "kettle") {
        rect(g, -6, -11, 12, 10, c);
        rect(g, -3, -16, 6, 2, c);
        rect(g, -5, -15, 2, 5, c);
        rect(g, 3, -15, 2, 5, c);
        poly(
          g,
          [
            [5, -10],
            [10, -14],
            [9, -6],
            [5, -3],
          ],
          c,
        );
      }
      if (k === "token") {
        poly(
          g,
          [
            [0, -15],
            [6, -12],
            [8, -6],
            [4, 0],
            [-4, 0],
            [-8, -6],
            [-6, -12],
          ],
          GOLD,
        );
        rect(g, -2, -11, 3, 8, c);
      }
      if (k === "acorn") {
        poly(
          g,
          [
            [-5, -9],
            [5, -9],
            [4, -3],
            [0, 1],
            [-4, -3],
          ],
          c,
        );
        rect(g, -6, -12, 12, 4, GOLD);
        rect(g, -1, -16, 2, 5, c);
      }
      if (k === "spool") {
        rect(g, -4, -12, 8, 12, c);
        rect(g, -6, -14, 12, 3, GOLD);
        rect(g, -6, 0, 12, 3, GOLD);
        for (let a = 0; a < 4; a++) rect(g, -4, -10 + a * 3, 8, 1, INK);
      }
      if (k === "coil") {
        for (let a = 0; a < 4; a++) {
          rect(g, -7, -17 + a * 5, 14, 2, c);
          rect(g, a % 2 ? -7 : 5, -17 + a * 5, 2, 6, c);
        }
      }
      if (k === "hearthstone") {
        poly(
          g,
          [
            [-7, 0],
            [-8, -9],
            [-3, -15],
            [5, -14],
            [9, -7],
            [6, 0],
          ],
          c,
        );
        rect(g, -3, -10, 6, 6, GOLD);
      }
    } else if (["charm", "bell", "compass", "rune", "lantern"].includes(k)) {
      if (k === "bell") {
        poly(
          g,
          [
            [-5, 0],
            [-3, -10],
            [3, -10],
            [5, 0],
          ],
          GOLD,
        );
        rect(g, -6, 0, 13, 2, c);
        rect(g, 0, 2, 2, 2, c);
      }
      if (k === "compass") {
        poly(
          g,
          [
            [0, -13],
            [7, -7],
            [0, 0],
            [-7, -7],
          ],
          GOLD,
        );
        poly(
          g,
          [
            [0, -12],
            [3, -7],
            [0, -3],
            [-2, -7],
          ],
          c,
        );
      }
      if (k === "charm") {
        rect(g, -1, -17, 1, 8, GOLD);
        poly(
          g,
          [
            [0, -10],
            [5, -5],
            [0, 0],
            [-5, -5],
          ],
          c,
        );
        rect(g, -1, -7, 2, 3, "#eef1ce");
      }
      if (k === "rune") {
        rect(g, -5, -14, 10, 14, "#738e95");
        rect(g, -4, -13, 8, 12, INK);
        rect(g, -2, -11, 2, 8, c);
        rect(g, 0, -7, 3, 2, c);
        rect(g, 2, -11, 1, 4, c);
      }
      if (k === "lantern") {
        rect(g, -6, -15, 12, 15, INK);
        rect(g, -4, -13, 8, 10, c);
        rect(g, -1, -12, 2, 8, "#fff0b0");
        rect(g, -5, -18, 10, 2, GOLD);
        rect(g, -4, 0, 8, 2, GOLD);
      }
    } else {
      rect(g, 0, -25, 2, 31, "#b39361");
      rect(g, 0, -25, 1, 31, "#e0c99d");
      if (k === "crook") {
        rect(g, -6, -30, 8, 2, c);
        rect(g, -7, -29, 2, 7, c);
      } else if (k === "wand") {
        rect(g, -1, -31, 4, 9, c);
        rect(g, 0, -30, 1, 3, GOLD);
      } else if (k === "bell-staff") {
        weapon(g, 1, -24, { visual: "bell", color: c });
      } else if (k === "trident") {
        for (const a of [-5, 0, 5]) rect(g, a, -34, 2, 12, c);
        rect(g, -5, -24, 12, 2, c);
      } else if (k === "fork-staff") {
        rect(g, -5, -29, 2, 9, c);
        rect(g, 5, -29, 2, 9, c);
        rect(g, -5, -21, 12, 2, c);
      } else if (k === "orb-staff") {
        rect(g, -4, -31, 10, 8, INK);
        rect(g, -3, -30, 8, 6, c);
        rect(g, -1, -29, 3, 2, "#eff3ce");
      } else {
        rect(g, -2, -29, 6, 5, c);
        rect(g, -3, -26, 8, 2, GOLD);
      }
    }
    g.restore();
  }
  // Authored joint positions. Four poses per action, shared by every costume.
  const poses = {
    walk: [
      [-4, 1, 3, -1, -1, 1],
      [-2, 0, 1, 0, 0, 0],
      [2, -1, -3, 1, 1, -1],
      [0, 0, 0, 0, 0, 0],
    ],
    attack: [
      [0, 0, -6, -5, -1, 0],
      [2, 0, 9, -12, 1, -1],
      [4, 0, 15, -2, 2, 0],
      [1, 0, 3, 2, 0, 0],
    ],
    hit: [
      [-2, 0, -4, 0, -2, 1],
      [-4, 1, -6, 1, -4, 2],
      [-2, 0, -2, 0, -2, 1],
      [0, 0, 0, 0, 0, 0],
    ],
    cook: [
      [0, 0, 5, -2, 0, 0],
      [0, 0, 7, -4, 0, 0],
      [0, 0, 9, -2, 0, 0],
      [0, 0, 6, 0, 0, 0],
    ],
    maintain: [
      [0, 0, 4, 1, 0, 0],
      [0, 0, 7, -2, 0, 0],
      [0, 0, 4, -4, 0, 0],
      [0, 0, 2, -2, 0, 0],
    ],
    fire: [
      [0, 0, 6, 3, 0, 2],
      [0, 0, 10, 1, 1, 3],
      [0, 0, 8, 0, 1, 3],
      [0, 0, 4, 2, 0, 2],
    ],
    pet: [
      [0, 0, 3, 4, 0, 3],
      [0, 0, 6, 5, 0, 4],
      [0, 0, 8, 4, 0, 4],
      [0, 0, 5, 3, 0, 3],
    ],
    gather: [
      [0, 0, 4, 5, 0, 2],
      [0, 0, 7, 7, 1, 4],
      [0, 0, 9, 5, 1, 4],
      [0, 0, 4, 2, 0, 1],
    ],
    rest: [
      [0, 0, 0, 0, 0, 2],
      [0, 0, 0, 0, 0, 2],
      [0, 0, 0, 0, 0, 3],
      [0, 0, 0, 0, 0, 2],
    ],
  };
  function head(g, x, y, appearance, gear) {
    const skin = appearance?.skin || "#d9b18a",
      hair = appearance?.hair || "#705340",
      hat = gear.head || {};
    rect(g, x - 7, y - 1, 15, 13, INK);
    rect(g, x - 6, y, 13, 11, skin);
    rect(g, x - 7, y - 2, 14, 4, hair);
    rect(g, x + 5, y + 6, 4, 7, hair);
    rect(g, x + 7, y + 4, 3, 3, skin);
    rect(g, x + 5, y + 4, 1, 2, INK);
    rect(g, x + 5, y + 8, 2, 1, "#e5cbb0");
    const c = hat.color || "#879b7a";
    if (hat.visual === "orchard-crown") weapon(g,x,y-2,{visual:"orchard-crown",color:c});
    if (hat.visual === "hood") {
      rect(g, x - 8, y - 3, 4, 15, c);
      rect(g, x - 6, y - 5, 12, 4, c);
      rect(g, x + 5, y - 2, 3, 5, c);
    }
    if (hat.visual === "cap") {
      rect(g, x - 7, y - 6, 12, 5, c);
      rect(g, x - 7, y - 2, 19, 2, c);
      rect(g, x - 5, y - 5, 7, 1, "#d7d5ac");
    }
    if (hat.visual === "goggles") {
      rect(g, x - 8, y - 3, 16, 3, INK);
      rect(g, x - 7, y - 5, 5, 5, c);
      rect(g, x + 2, y - 5, 5, 5, c);
    }
    if (hat.visual === "helmet") {
      rect(g, x - 8, y - 5, 16, 6, c);
      rect(g, x - 6, y - 6, 11, 2, "#d3ddcf");
      rect(g, x - 8, y + 1, 3, 8, c);
      rect(g, x + 6, y, 3, 4, c);
    }
    if (hat.visual === "crown") {
      rect(g, x - 7, y - 3, 15, 3, GOLD);
      for (let i = 0; i < 3; i++) rect(g, x - 6 + i * 5, y - 7, 3, 5, GOLD);
      rect(g, x - 1, y - 3, 2, 2, "#b4e9d0");
    }
  }
  function pack(g, x, y, gear) {
    const p = gear.pack || {},
      c = p.color || "#b49a69",
      k = p.visual;
    rect(g, x - 9, y - 1, 18, 17, INK);
    rect(g, x - 8, y, 16, 15, c);
    rect(g, x - 7, y + 1, 14, 3, "#dcc18b");
    rect(g, x - 4, y + 5, 8, 8, "#9c7954");
    rect(g, x - 2, y + 7, 4, 2, GOLD);
    rect(g, x - 9, y + 7, 3, 6, "#dbcf9b");
    if ((p.attachments||[]).includes('larder')) {rect(g,x+8,y+4,6,10,"#b8c97b");rect(g,x+9,y+6,4,1,"#e1deb0");}
    if (k === "frame-pack") {
      rect(g, x - 11, y - 4, 2, 24, "#d0bb8c");
      rect(g, x + 9, y - 4, 2, 24, "#d0bb8c");
      rect(g, x - 11, y + 14, 22, 2, "#d0bb8c");
    }
    if (k === "basket") {
      for (let i = 0; i < 5; i++) rect(g, x - 8, y + i * 3, 16, 1, "#e5c18a");
      for (let i = 0; i < 4; i++) rect(g, x - 7 + i * 4, y, 1, 14, "#846447");
    }
    if (k === "bedroll" || !k) {
      rect(g, x - 11, y - 5, 22, 6, "#7d9b91");
      rect(g, x - 9, y - 4, 18, 1, "#bbd5bd");
      rect(g, x - 6, y - 5, 2, 6, "#605c45");
      rect(g, x + 5, y - 5, 2, 6, "#605c45");
    }
    if (k === "cookpot-pack") {
      rect(g, x - 7, y + 10, 14, 7, "#899b9c");
      rect(g, x - 9, y + 9, 18, 2, INK);
    }
    if (k === "case-pack") {
      rect(g, x - 6, y + 4, 12, 9, "#81b4b1");
      rect(g, x - 5, y + 5, 2, 6, "#dcf0ce");
    }
    if (k === "rope-pack")
      for (let a = 0; a < 4; a++) {
        rect(g, x - 7, y + a * 3, 14, 2, "#d5c398");
      }
    if (k === "battery-pack") {
      rect(g, x - 6, y + 4, 12, 10, INK);
      rect(g, x - 3, y + 6, 6, 6, "#9dd6aa");
    }
    if (k === "lantern-pack")
      weapon(g, x - 12, y + 13, { visual: "lantern", color: "#efd19b" });
    if (gear.rune) weapon(g, x + 10, y + 15, { ...gear.rune, visual: "rune" });
  }
  function traveler(g, x, y, appearance, item, action, t, gear = {}) {
    if (root.AcreActor) return root.AcreActor.draw(g,x,y,appearance,item,action,t,gear);
    const f =
        Math.floor(t * (action === "walk" ? 8 : action === "attack" ? 8 : 4)) %
        4,
      p = (poses[action] || (action === "block" ? poses.fire : action === "fish" ? poses.cook : poses.rest))[f],
      cloth = gear.outfit?.color || "#71938c",
      outfit = gear.outfit?.visual;
    g.save();
    g.translate(Math.round(x + p[4]), Math.round(y + p[5]));
    if (action === "sleep") {
      rect(g, -19, -4, 45, 7, INK);
      rect(g, -18, -3, 43, 5, "#7b9d9a");
      rect(g, -16, -12, 13, 9, "#d5c8a4");
      rect(g, -3, -12 - (f > 1 ? 1 : 0), 26, 9 + (f > 1 ? 1 : 0), cloth);
      rect(g, 1, -13, 19, 2, "#b6c8a4");
      head(g, -10, -17, appearance, gear);
      pack(g, 29, -20, gear);
      weapon(g, 44, -7, item);
      g.restore();
      return;
    }
    rect(g, -12, 1, 26, 3, "#294c44");
    const sitting = ["rest", "fire", "pet"].includes(action);
    rect(g, -6, -9, 5, 10 + p[0], INK);
    rect(g, 3, -9, 5, 10 + p[1], INK);
    rect(g, -6, -8, 4, 7 + p[0], "#536879");
    rect(g, 3, -8, 4, 7 + p[1], "#536879");
    rect(g, -8, 0 + p[0], 8, 3, "#594d3e");
    rect(g, 2, 0 + p[1], 9, 3, "#594d3e");
    if (sitting) {
      rect(g, -7, -9, 21, 5, "#536879");
      rect(g, 10, -5, 5, 7, "#536879");
    }
    rect(g, -10, -28, 22, 21, INK);
    rect(g, -9, -27, 20, 19, cloth);
    rect(g, -8, -26, 18, 2, "#a4b9a0");
    if (outfit === "robe") {
      poly(
        g,
        [
          [-9, -15],
          [10, -15],
          [14, -1],
          [-13, -1],
        ],
        cloth,
      );
      rect(g, -9, -2, 20, 2, GOLD);
    }
    if (outfit === "cloak") {
      poly(
        g,
        [
          [-10, -27],
          [7, -27],
          [13, -3],
          [-14, -3],
        ],
        cloth,
      );
      rect(g, -12, -19, 2, 14, "#344d4a");
    }
    if (outfit === "mail")
      for (let a = 0; a < 5; a++)
        for (let b = 0; b < 6; b++)
          rect(g, -8 + b * 3, -25 + a * 3, 2, 1, "#c3cfc2");
    if (outfit === "coat") {
      rect(g, -12, -26, 4, 19, cloth);
      rect(g, 9, -26, 4, 19, cloth);
      rect(g, 2, -23, 1, 15, GOLD);
    }
    if (outfit === "apron") {
      rect(g, -8, -22, 17, 16, "#d9c9a1");
      rect(g, -2, -26, 5, 5, "#d9c9a1");
      rect(g, -4, -16, 9, 6, cloth);
    }
    if (outfit === "overalls") {
      rect(g, -8, -21, 17, 16, "#657c91");
      rect(g, -7, -27, 3, 8, "#657c91");
      rect(g, 6, -27, 3, 8, "#657c91");
      rect(g, -2, -19, 5, 5, GOLD);
    }
    head(g, 0, -38, appearance, gear);
    pack(g, -2, -27, gear);
    const skin = appearance?.skin || "#d9b18a";
    rect(g, -13, -24, 4, 13, cloth);
    rect(g, -13, -12, 4, 5, skin);
    rect(g, 10, -24, 4, 9, cloth);
    rect(g, 10, -16, 4, 7, skin);
    rect(g, 10, -19 + p[3], Math.max(4, 5 + p[2]), 4, skin);
    if (gear.trinket)
      weapon(g, -11, -12, {
        ...gear.trinket,
        visual: gear.trinket.visual || "charm",
      });
    g.save();
    g.translate(15 + p[2], -8 + p[3]);
    if (action === "block") g.rotate(-Math.PI / 3);
    if (action === "fish") g.rotate(-.25 + f*.03);
    if (action === "attack") g.rotate([0, -Math.PI / 2, Math.PI / 2, 0][f]);
    if (action === "maintain") g.rotate(Math.PI / 2);
    weapon(g, 0, 0, item, f);
    g.restore();
    if (action === "maintain") {
      rect(g, 19, -18 + (f % 2), 5, 3, "#c4c7ab");
      if (f === 2) {
        rect(g, 25, -20, 1, 3, "#fff3ad");
        rect(g, 27, -18, 2, 1, GOLD);
      }
    }
    if (action === "cook") {
      rect(g, 18 + p[2], -23, 2, 16, "#d4b987");
      rect(g, 17 + p[2], -9, 4, 3, INK);
    }
    if (action === "fire") {
      rect(g, 18, -11, 17, 2, "#bca074");
    }
    g.restore();
  }
  function pet(g, x, y, p = {}, t) {
    const b = Math.floor(t * 4) % 2,
      fox = p.kind === "fox";
    rect(g, x - 7, y - 1, 19, 2, "#314c43");
    rect(g, x - 5, y - 10 + b, 10, 9, fox ? "#c0854e" : "#a67a50");
    rect(g, x - 6, y - 18 + b, 13, 11, "#b18c5c");
    rect(g, x - 7, y - 16 + b, 3, 5, "#d0ad7a");
    rect(g, x + 5, y - 16 + b, 3, 5, "#d0ad7a");
    rect(g, x - 3, y - 14 + b, 8, 6, "#e0c491");
    rect(g, x - 2, y - 13 + b, 1, 2, INK);
    rect(g, x + 3, y - 13 + b, 1, 2, INK);
    if (fox) {
      poly(
        g,
        [
          [x - 6, y - 18],
          [x - 5, y - 25],
          [x - 1, y - 18],
        ],
        "#c0854e",
      );
      poly(
        g,
        [
          [x + 3, y - 18],
          [x + 7, y - 24],
          [x + 7, y - 17],
        ],
        "#c0854e",
      );
    }
    rect(g, x - 5, y - 8 + b, 11, 2, p.color || "#88b8a5");
    rect(g, x + 5, y - 6, 7, 3, "#b18c5c");
    rect(g, x + 10, y - 10, 2, 5, "#b18c5c");
    if(p.behavior){const f=Math.sin(t*7),c=p.kind==='fox'?'#c0854e':'#a67a50';rect(g,x-7,y-8,3,4+(p.behavior==='inspect'?1:Math.round(f*2)),c);rect(g,x+6,y-8,3,4-Math.round(f*2),c);rect(g,x-4,y-2,3,3,c);rect(g,x+3,y-2,3,3,c);if(p.behavior==='inspect'){rect(g,x+8,y-12,4,1,'#e0c491');rect(g,x+11,y-15,3,3,'#b4dcd5');} }
    if (p.hat === "leaf") {rect(g,x-5,y-24,10,5,"#83b671");rect(g,x,y-27,5,5,"#b3cc82");}
    if (p.hat && p.hat !== "none")
      rect(g, x - 7, y - 19 + b, 15, 3, p.hat === "crown" ? GOLD : "#77998b");
  }
  function enemy(g, x, y, family, t, hit, pose="idle") {
    g.save();
    const lunge=pose==="strike"?-8:pose==="windup"?4:hit?3:0;
    g.translate(lunge,pose==="windup"?3:0);
    if(pose==="defeat"){g.globalAlpha=.45;g.translate(x,y);g.scale(1,.4);g.translate(-x,-y);}
    const f = Math.floor(t * 6) % 4,
      c = hit
        ? "#fff0b5"
        : family === "wolf"
          ? "#a59b7c"
          : family === "wraith"
            ? "#7585ac"
            : "#8eaa93";
    if (family === "wolf") {
      rect(g, x - 14, y - 16, 25, 12, INK);
      rect(g, x - 13, y - 15, 23, 10, c);
      rect(g, x + 6, y - 23, 12, 12, c);
      poly(
        g,
        [
          [x + 7, y - 22],
          [x + 7, y - 29],
          [x + 12, y - 23],
        ],
        INK,
      );
      rect(g, x + 14, y - 18, 2, 2, "#ffdb8a");
      rect(g, x + 15, y - 13, 8, 4, c);
      if(pose==="strike"){rect(g,x+15,y-9,10,3,INK);rect(g,x+19,y-9,2,2,"#e6d4ae");}
      for (const [a, z] of [
        [-10, f % 2],
        [5, (f + 1) % 2],
      ])
        rect(g, x + a, y - 5, 4, 7 + z, INK);
      poly(
        g,
        [
          [x - 13, y - 12],
          [x - 25, y - 22],
          [x - 23, y - 13],
        ],
        c,
      );
    } else if (family === "wraith") {
      poly(
        g,
        [
          [x - 17, y],
          [x - 12, y - 29],
          [x - 2, y - 41],
          [x + 9, y - 33],
          [x + 15, y],
        ],
        INK,
      );
      poly(
        g,
        [
          [x - 13, y - 1],
          [x - 9, y - 28],
          [x, y - 37],
          [x + 7, y - 29],
          [x + 11, y - 1],
        ],
        c,
      );
      rect(g, x - 6, y - 30, 12, 10, INK);
      rect(g, x - 3, y - 27, 2, 2, "#f7d28f");
      rect(g, x + 3, y - 27, 2, 2, "#f7d28f");
      g.save();g.translate(x+17,y-8);g.rotate(pose==="windup"?-.6:pose==="strike"?1.2:0);weapon(g,0,0,{visual:"curved-blade",color:"#b9d5d3"});g.restore();
      rect(g, x - 16, y - 8 + f, 4, 7, "#9ba9b7");
    } else {
      rect(g, x - 15, y - 27, 30, 26, INK);
      rect(g, x - 13, y - 26, 26, 22, c);
      rect(g, x - 10, y - 40, 20, 16, INK);
      rect(g, x - 9, y - 38, 18, 13, c);
      rect(g,x-20,y-(pose==="windup"?42:25),6,pose==="strike"?12:25,c);
      rect(g,x+14,y-(pose==="windup"?42:25),6,pose==="strike"?12:25,c);
      if(pose==="strike")rect(g,x-26,y-12,11,8,c);
      rect(g, x - 10, y - 2, 7, 7, INK);
      rect(g, x + 4, y - 2, 7, 7, INK);
      rect(g, x - 5, y - 34, 3, 3, "#eddfa2");
      rect(g, x + 4, y - 34, 3, 3, "#eddfa2");
      for (let a = 0; a < 4; a++)
        rect(g, x - 8 + a * 5, y - 20, 2, 9, "#607c6b");
    }
    g.restore();
  }
  function family(encounter = {}) {
    if (["wolf", "wraith", "golem"].includes(encounter.family))
      return encounter.family;
    const n = (encounter.name || "").toLowerCase();
    return /wolf|hound|boar|fox|beast/.test(n)
      ? "wolf"
      : /guard|stone|golem|construct|drone|sorter/.test(n)
        ? "golem"
        : "wraith";
  }
  function light(g, x, y, color, radius, intensity) {
    radius = Math.max(4, Math.min(48, Math.round(radius)));
    const key = color + radius;
    let c = masks.get(key);
    if (!c) {
      c = canvas(radius * 2, radius * 2);
      const a = c.getContext("2d"),
        r = a.createRadialGradient(radius, radius, 1, radius, radius, radius);
      r.addColorStop(0, color + "99");
      r.addColorStop(1, color + "00");
      a.fillStyle = r;
      a.fillRect(0, 0, c.width, c.height);
      bounded(masks, key, c, 24);
    }
    g.save();
    g.globalAlpha = Math.max(0, Math.min(0.7, intensity));
    g.globalCompositeOperation = "screen";
    g.drawImage(c, Math.round(x - radius), Math.round(y - radius));
    g.restore();
  }
  function emitter(at, action, time, item, camera, isCamp) {
    if (camera === "first" && !isCamp) return [263, 148];
    if(root.AcreActor&&!isCamp)return root.AcreActor.emitter(at,action,time,item);
    if (action === "sleep") return [at[0] + 44, at[1] - 29];
    const f =
        Math.floor(time * (action === "walk" || action === "attack" ? 8 : 4)) %
        4,
      p = (poses[action] || poses.rest)[f];
    const x = at[0] + p[4] + 15 + p[2],
      y = at[1] + p[5] - 8 + p[3],
      length =
        item?.visual === "short-blade"
          ? 12
          : item?.visual === "long-blade"
            ? 26
            : 22;
    if (action === "maintain") return [x + length, y];
    if (action === "attack" && f === 1) return [x - length, y];
    if (action === "attack" && f === 2) return [x + length, y];
    return [x, y - length];
  }
  function glow(g, x, y, item, night) {
    if (!item || (item.r ?? item.rarity ?? 0) < 2) return;
    const color = item.glow?.color || item.glow;
    if (!/^#[0-9a-f]{6}$/i.test(color || "")) return;
    light(
      g,
      x,
      y,
      color,
      item.light?.radius || item.glow?.radius || 24,
      (item.light?.intensity || item.glow?.intensity || 0.4) *
        (0.65 + night * 0.35),
    );
  }
  function camp(g, s, item, gear, action, t, p) {
    const cave = s.campSite?.kind === "shelter", has=tool=>!s.campKit||s.campKit.tools.includes(tool);
    // One fixed composition. Stations and actor are composed at close range,
    // rather than zooming/cropping the travel camera and its interface.
    rect(g, 0, cave ? 96 : 116, 320, cave ? 84 : 64, cave ? "#25383d" : "#344e43");
    if (!cave && s.campSite?.water) {
      rect(g,0,91,320,25,"#587f83");
      g.save();g.translate(0,112);g.scale(1,-1);g.globalAlpha=.22;g.drawImage(g.canvas,0,65,320,20,0,0,320,20);g.restore();
      for(let j=0;j<22;j++)rect(g,(j*43)%320,94+(j*7)%20,8+j%8,1,j%2?"#7eaaa2":"#729b9b");
    }
    for (let j=0;j<40;j++) {
      const x=(j*73+17)%320, y=104+(j*19)%66;
      rect(g,x,y,3+j%5,1,cave?"#415057":"#61735a");
    }
    if(cave) {
      for(let j=0;j<8;j++) {
        rect(g,j*43,18,12,72+(j%3)*9,"#152730");
        rect(g,j*43+2,18,3,59,"#3a535c");
      }
      rect(g,249,76,5,13,"#94cec6");rect(g,246,81,11,4,"#6ba9b5");
    }
    g.save();
    if(action === "packing") { g.translate(52,146); g.scale(1,Math.max(.08,1-(s.timer||0)/1.6));g.translate(-52,-146); }
    poly(g,[[13,146],[52,63],[97,146]],INK);
    poly(g,[[17,143],[52,68],[91,143]],"#b59163");
    poly(g,[[52,72],[59,141],[88,143]],"#d7b98b");
    poly(g,[[38,142],[52,99],[65,142]],"#293536");
    rect(g,17,145,79,3,"#e0c694");rect(g,50,79,2,26,"#f0d1a0");g.restore();
    if(has("bedroll")) {
    rect(g,23,154,81,10,"#6b8a86");rect(g,25,151,23,8,"#d9ceb1");
    for(let j=0;j<5;j++)rect(g,49+j*10,155,2,7,"#9baf99");
    }
    rect(g,231,146,43,6,"#6b503b");
    for(let j=0;j<6;j++)rect(g,230+j*9,153,7,4,"#89958a");
    const f=Math.floor(t*6)%4;
    if(has("flint")) {
    poly(g,[[237,147],[241,125-f],[249,138],[257,115+f],[267,147]],"#d67a48");
    poly(g,[[243,147],[251,129],[259,146]],"#ffe1a0");
    }
    if(has("pot")) {
    rect(g,252,112,32,13,INK);rect(g,253,111,30,3,"#a1b5ac");
    rect(g,255,105,3,6,"#c0d3be");rect(g,247,118,6,3,"#7e9690");
    for(let j=0;j<3;j++) rect(g,262+j*7,99-Math.floor(t+j)%9,2,4,"#92a7a0");
    }
    rect(g,175,148,45,5,"#ba9465");rect(g,179,153,4,17,"#69523d");rect(g,213,153,4,17,"#69523d");
    rect(g,183,141,12,7,"#677e82");rect(g,200,145,12,3,"#cfc2a0");
    const treasures=(s.bag||[]).filter(i=>i.favorite).slice(0,4);
    for(let j=0;j<treasures.length;j++) {
      const obj=root.AcreInventory?root.AcreInventory.view(treasures[j]):treasures[j];
      g.save();g.translate(303,70+j*22);g.scale(.5,.5);weapon(g,0,0,obj);g.restore();
    }
    const at=action==="sleep"?[60,155]:action==="cook"?[217,147]:action==="maintain"?[161,151]:action==="fire"?[202,151]:action==="pet"?[143,153]:[131,151];
    if(action==="rest")rect(g,105,151,48,8,"#79644a");
    g.save();g.translate(at[0],at[1]);g.scale(1.9,1.9);
    const held = action === "fish" ? {visual:"fishing-rod",color:"#b89665"} : item;
    traveler(g,0,0,s.appearance,held,action === "packing" ? "maintain" : action,t,gear);g.restore();
    pet(g,action==="pet"?177:191,168,p,t);
    if(has("flint"))light(g,251,137,"#ffbb73",42,.4);
    return at;
  }
  function templateFor(stage, seed, step) {
    const choices = stage.templates || ["lake-edge", "ridge", "grove"];
    const index = Math.floor((step || 0) / 4);
    return choices[
      (Math.floor(JourneyEngine.random(seed + stage.name, 0) * choices.length) +
        index) %
        choices.length
    ];
  }
  function create(target) {
    target.width = W;
    target.height = H;
    const g = target.getContext("2d", { alpha: false }),
      world = canvas(),
      wg = world.getContext("2d"),
      reflection = canvas(160, 40),
      rg = reflection.getContext("2d");
    return function draw(v) {
      const { s, mode, time, pet: p = {}, item, camera, gear = {} } = v,
        stage = v.stage || { biome: "meadow" },
        biome = stage.biome || "meadow",
        seed = v.seed || s.routeId || "acre",
        template = templateFor(stage, seed, s.routeStep),
        segment = Math.floor((s.routeStep || 0) / 4),
        bg = scene(stage, template, seed + ":" + stage.name + ":" + segment),
        hour = ((v.worldTime || 0) / 3600) % 24,
        night = Math.max(0, Math.min(1, (Math.abs(hour - 12) - 4) / 5)),
        isCamp = ["camp", "home"].includes(mode) || s.phase === "packing",
        encounter = v.encounter || {},
        kind = encounter.kind;
      const action = isCamp
        ? s.phase === "packing" ? "packing" : s.campAction || "rest"
        : s.hitUntil > time && time-(s.attackAt||0)>.18
          ? s.blockUntil>time?"block":"hit"
          : s.blockUntil > time
            ? "block"
          : s.phase === "battle"
            ? kind === "pursuit"
              ? "walk"
              : "attack"
            : s.phase === "gather"
              ? "gather"
              : s.phase === "walk"
                ? "walk"
                : "rest";
      const actorTime=action==="attack"?(s.timer>=.85?-.2:time-(s.attackAt||0)):time;
      const moving = !isCamp && (s.phase === "walk" || kind === "pursuit"),
        drift = s.reducedMotion?0:(time * 0.7) % 320;
      wg.imageSmoothingEnabled = false;
      rect(wg, 0, 0, W, H, bg.sky);
      if (night > 0.5)
        for (let i = 0; i < 24; i++)
          rect(
            wg,
            JourneyEngine.random(seed, i + 900) * W,
            JourneyEngine.random(seed, i + 950) * 70,
            1,
            1,
            "#d6dec4",
          );
      const celestialX = 24 + ((hour % 12) / 12) * 272,
        celestialY = 44 - Math.sin(((hour % 12) / 12) * Math.PI) * 28;
      rect(
        wg,
        celestialX,
        celestialY,
        7,
        7,
        night > 0.5 ? "#f4efd0" : "#f8dc99",
      );
      if (night > 0.5) {
        const phase = ((v.worldTime || 0) / 86400 / 29.5) % 1;
        rect(
          wg,
          celestialX + (phase < 0.5 ? 0 : 4),
          celestialY,
          Math.round(Math.abs(0.5 - phase) * 12),
          7,
          bg.sky,
        );
      }
      for (const [layer, speed] of [[bg.far, 0.5]]) {
        const x = moving ? Math.floor(drift * speed) : 0;
        wg.drawImage(layer, -x, 0);
        if (x) wg.drawImage(layer, 320 - x, 0);
      }
      wg.drawImage(bg.base, 0, 0);
      const shift = moving ? Math.floor(drift * 1.5) : 0;
      wg.drawImage(bg.mid, -shift, 0);
      if (shift) wg.drawImage(bg.mid, 320 - shift, 0);
      let at = [162, 148];
      if (isCamp) at = camp(wg, s, item, gear, action, time, p);
      else {
        if (s.phase === "battle") {
          const ex = kind === "pursuit" ? 116 : 211;
          enemy(wg, ex, 139, family(encounter), time, v.flash > 0, time-(s.attackAt||-10)<.16?"strike":s.timer>.85?"windup":"idle");
          rect(wg, ex - 19, 88, 38, 3, INK);
          rect(
            wg,
            ex - 18,
            89,
            (36 * Math.max(0, s.enemy || 0)) / Math.max(1, s.enemyMax || 1),
            1,
            "#e8bc84",
          );
        }
        if(s.defeated?.until>time&&s.phase!=="battle") enemy(wg,s.defeated.at,139,family(s.defeated.encounter),time,false,"defeat");
        if (s.phase === "gather") {
          rect(wg, 181, 146, 12, 6, "#a4bc7a");
          rect(wg, 183, 141, 2, 7, "#d8b479");
        }
        if (s.phase === "discovery") {
          rect(wg, 189, 134, 18, 15, "#81603e");
          rect(wg, 188, 132, 20, 5, GOLD);
          rect(wg, 197, 136, 3, 5, "#ebe0a9");
        }
        if (["sanctuary", "shrine", "landmark"].includes(s.phase)) {
          rect(wg, 200, 118, 12, 30, "#9cae9e");
          rect(wg, 196, 113, 20, 6, "#d0c7a2");
          rect(wg, 204, 123, 4, 8, "#b3dcc8");
        }
        if (camera === "first") weapon(wg, 263, 173, item);
        else traveler(wg, ...at, s.appearance, item, action, actorTime, gear);
        pet(wg, 141, 159, p, time);
        const impactAge=time-(s.attackAt||-10);
        if(s.phase==='battle'&&impactAge>=0&&impactAge<.24&&!s.reducedMotion){
          wg.save();wg.globalAlpha=(1-impactAge/.24)*.7;wg.strokeStyle=item?.glow||'#d5e9d3';wg.lineWidth=2;wg.beginPath();wg.arc(201,117,13+impactAge*24,-1.2,1.2);wg.stroke();
          for(let n=0;n<4;n++)rect(wg,204+n*3+impactAge*20,111+n*6,2,2,'#e7dcc4');wg.restore();
        }
      }
      // Night tint first; light is emitted from the actor/station, then reflected.
      wg.fillStyle = "rgba(9,17,40," + night * 0.52 + ")";
      wg.fillRect(0, 0, W, H);
      if (isCamp && (!s.campKit || s.campKit.tools.includes('flint'))) light(wg, 251, 137, "#ffbb73", 32, 0.35 + night * 0.2);
      const source = emitter(at, action, actorTime, item, camera, isCamp);
      if (isCamp) { source[0] = at[0] + (source[0] - at[0]) * 1.9; source[1] = at[1] + (source[1] - at[1]) * 1.9; }
      glow(wg, source[0], source[1], item, night);
      if (bg.water && !isCamp) {
        rg.clearRect(0, 0, 160, 40);
        rg.drawImage(world, 0, 40, 320, 80, 0, 0, 160, 40);
        wg.save();
        wg.beginPath();
        bg.water.forEach(([x, y], i) =>
          i ? wg.lineTo(x, y) : wg.moveTo(x, y),
        );
        wg.closePath();
        wg.clip();
        wg.globalAlpha = 0.37;
        for (let y = 0; y < 60; y += 2)
          wg.drawImage(
            reflection,
            0,
            Math.max(0, 39 - Math.floor(y * 0.65)),
            160,
            1,
            s.reducedMotion?0:Math.round(Math.sin(time * 0.8 + y * 0.18) * 2),
            120 + y,
            320,
            2,
          );
        wg.globalAlpha = 0.4;
        for (let i = 0; i < 10; i++)
          rect(wg, 8 + i * 8, 124 + i * 5, 12, 1, "#9bc2bf");
        wg.restore();
      }
      if (!isCamp) wg.drawImage(bg.front, 0, 0);
      if ((biome === "neon" || s.cinematic?.event) && !s.reducedMotion) {
        for (let i = 0; i < 22; i++) {
          const x = (i * 43 + time * 9) % 320,
            y = (i * 29 + time * 45) % 170;
          rect(wg, x, y, 1, 4, "#849fba");
        }
      }
      g.drawImage(world, 0, 0);
      g.font = "7px monospace";
      g.fillStyle = "#f1ecd0";
      rect(
        g,
        4,
        4,
        Math.min(195, (stage.name || "Wayfarer").length * 4.3 + 7),
        11,
        "#1a3034",
      );
      g.fillStyle = "#f1ecd0";
      g.fillText(stage.name || "Wayfarer", 7, 12);
      rect(g, 258, 4, 58, 11, "#1a3034");
      g.fillStyle = "#f1ecd0";
      g.fillText(
        "D" +
          (1 + Math.floor((v.worldTime || 0) / 86400)) +
          " " +
          String(Math.floor(hour)).padStart(2, "0") +
          ":" +
          String(Math.floor((v.worldTime || 0) / 60) % 60).padStart(2, "0"),
        261,
        12,
      );
      rect(g, 7, 169, 52, 3, INK);
      rect(g, 7, 169, (52 * Math.max(0, s.hp)) / 100, 3, "#c8d89d");
      if (v.reward) {
        rect(g, 65, 156, 250, 21, INK);
        rect(g, 65, 156, 2, 21, v.reward.color);
        g.save();
        g.translate(79, 175);
        g.scale(0.5, 0.5);
        weapon(g, 0, 0, v.reward.item || item);
        g.restore();
        g.fillStyle = v.reward.color;
        g.fillText(v.reward.text.slice(0, 50), 90, 169);
      }
      return {
        cache: scenes.size,
        lights: masks.size,
        template,
        action,
        family: family(encounter),
      };
    };
  }
  function icon(g, item = {}) {
    g.clearRect(0, 0, 40, 40);
    g.imageSmoothingEnabled = false;
    if (item.slot === "head")
      head(g, 20, 18, { skin: "#d9b18a", hair: "#705340" }, { head: item });
    else if (item.slot === "pack") pack(g, 20, 12, { pack: item });
    else if (item.slot === "outfit") {
      g.save();
      g.translate(20, 37);
      g.scale(0.85, 0.85);
      traveler(g, 0, 0, {}, { visual: "short-blade" }, "rest", 0, {
        outfit: item,
      });
      g.restore();
    } else weapon(g, 20, 34, item);
  }
  root.AcreRenderer = {
    emitter,
    enemy,
    head,
    pack,
    icon,
    create,
    traveler,
    weapon,
    pet,
    family,
    templateFor,
    poses,
  };
})(globalThis);
