/* Временные рисунки, нарисованные кодом.
   Когда в data.js у картинки появится файл (SITE.pics), вместо рисунка отсюда встанет он. */
(function (root) {
  "use strict";
  let n = 0;
  const uid = p => p + (++n);
  const svg = (w, h, body, cls = "") =>
    `<svg class="art ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${body}</svg>`;
  const grad = (id, stops, dir = "v") => {
    const xy = dir === "v" ? 'x1="0" y1="0" x2="0" y2="1"' : dir === "d" ? 'x1="0" y1="0" x2="1" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"';
    return `<linearGradient id="${id}" ${xy}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}</linearGradient>`;
  };
  const rad = (id, stops, at = 'cx=".5" cy=".5" r=".5"') =>
    `<radialGradient id="${id}" ${at}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}</radialGradient>`;

  /* ---------- раковины ---------- */
  function landShell(p) {
    const R = p.flame ? [80, 63, 44, 29, 18, 10] : [84, 57, 39, 26, 17, 10], C = p.flame ? [4, -74, -119, -149, -168, -180] : [0, -64, -103, -130, -148, -160];
    const g = uid("g"), s = uid("s"), h = uid("h");
    let defs = grad(g, [[0, p.a], [.55, p.b], [1, p.c]]) + grad(s, [[0, p.shade, 0], [.5, p.shade, 0], [1, p.shade, .5]]) +
      rad(h, [[0, "#fff", .8], [1, "#fff", 0]]);
    let out = "";
    for (let i = R.length - 1; i >= 0; i--) {
      const r = R[i], rx = r * (i ? .82 : 1), c = C[i] + (i ? 0 : 6), id = uid("c");
      const tone = i && p.spire ? p.spire[Math.min(i - 1, p.spire.length - 1)] : `url(#${g})`;
      defs += `<clipPath id="${id}"><ellipse cx="${c}" cy="0" rx="${rx}" ry="${r}"/></clipPath>`;
      let st = "";
      if (p.flame && i && i < 4) {
        // тёмные рваные полосы от шва к шву, как на настоящей раковине
        const L = c - rx, X = t => (L + rx * 2 * t).toFixed(1);
        [[-.74, .15], [-.3, .2], [.2, .24], [.68, .17]].forEach(([q, t], k) => {
          const y = r * (q + (i % 2 ? .06 : -.08)), h = r * t, z = h * (k % 2 ? .9 : -.9), Y = v => (y + v).toFixed(1);
          st += `<path d="M${X(0)} ${Y(-h * .7)}C${X(.2)} ${Y(-h * .5)} ${X(.3)} ${Y(-h * 1.5 + z)} ${X(.45)} ${Y(-h * .6 + z * .5)}S${X(.72)} ${Y(-h * 1.6)} ${X(1)} ${Y(-h * .8)}V${Y(h * .9)}C${X(.8)} ${Y(h * .3)} ${X(.7)} ${Y(h * 1.7 + z * .4)} ${X(.52)} ${Y(h * .7 + z * .5)}S${X(.25)} ${Y(h * 1.5)} ${X(0)} ${Y(h * .6)}Z" fill="${p.flame}"/>`;
        });
      }
      const m = i > 3 ? 3 : i ? 6 : 9;
      for (let k = -m; k <= m; k++) {
        const y = (k / m) * r * .97, bow = y * .16, w = r * (.012 + .012 * ((k + 20 + i) % 3)), o = .5 + ((k + 21) % 3) * .25;
        if (!p.flame || !i || i > 3) st += `<path d="M${c - rx} ${y * .8 - w}Q${c} ${y + bow - w * 2} ${c + rx} ${y * .86 - w}L${c + rx} ${y * .86 + w}Q${c} ${y + bow + w * 2} ${c - rx} ${y * .8 + w}Z" opacity="${o}"/>`;
      }
      out += `<g clip-path="url(#${id})"><rect x="${c - rx}" y="${-r}" width="${rx * 2}" height="${r * 2}" fill="${tone}"/>` +
        `<g fill="${p.stripe}" opacity="${p.flame && i ? (i < 4 ? .92 : .14) : p.so}">${st}</g>` +
        `<rect x="${c - rx}" y="${-r}" width="${rx * 2}" height="${r * 2}" fill="url(#${s})"/>` +
        `<ellipse cx="${c + rx * .08}" cy="${-r * .52}" rx="${rx * .62}" ry="${r * .26}" fill="url(#${h})"/></g>`;
      if (i) out += `<path d="M${c + rx * .5} ${-r * .87}A${rx} ${r} 0 0 1 ${c + rx * .5} ${r * .87}" fill="none" stroke="${p.shade}" stroke-opacity=".28" stroke-width="3"/>`;
    }
    // край раковины: светлая полоска нового роста
    out += `<path d="M50 -72C86 -52 101 -12 91 34C87 54 75 70 59 80C69 60 77 32 75 2C73 -26 65 -52 50 -72Z" fill="${p.lip}"/>` +
      `<path d="M59 80C75 70 87 54 91 34" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`;
    return [defs, out];
  }
  function roundShell(p) {
    const g = uid("g"), s = uid("s"), h = uid("h"), id = uid("c");
    let defs = grad(g, [[0, p.a], [.55, p.b], [1, p.c]]) + rad(s, [[.55, p.shade, 0], [1, p.shade, .55]], 'cx=".42" cy=".36" r=".72"') +
      rad(h, [[0, "#fff", .8], [1, "#fff", 0]]) + `<clipPath id="${id}"><ellipse cx="6" cy="4" rx="92" ry="84"/></clipPath>`;
    let out = "";
    [[-92, -70, 9, 2], [-82, -62, 18, 1], [-68, -50, 30, 1], [-50, -37, 46, 0]].forEach(([x, y, r, t]) => {
      out += `<ellipse cx="${x}" cy="${y}" rx="${r * 1.05}" ry="${r}" fill="${p.spire[t]}"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.05}" ry="${r}" fill="url(#${s})"/>`;
    });
    // тонкие полоски от макушки к низу, как меридианы на глобусе
    let bands = "";
    for (let k = -8; k <= 8; k++) {
      const b = k * 21;
      bands += `<path d="M-62 -52Q${8 + b * .62} ${10 - b * .78} 78 70" fill="none" stroke="${p.stripe}" stroke-width="${2 + ((k + 9) % 3) * 1.8}" opacity="${.35 + ((k + 10) % 4) * .2}"/>`;
    }
    out += `<g clip-path="url(#${id})"><rect x="-90" y="-84" width="200" height="176" fill="url(#${g})"/><g opacity="${p.so}">${bands}</g><rect x="-90" y="-84" width="200" height="176" fill="url(#${s})"/>` +
      `<ellipse cx="-14" cy="-42" rx="46" ry="22" fill="url(#${h})" transform="rotate(-18 -14 -42)"/></g>` +
      `<path d="M70 -56C100 -34 108 8 92 44C84 62 70 76 52 82C66 60 76 34 76 6C76 -20 74 -40 70 -56Z" fill="${p.lip}"/>`;
    return [defs, out];
  }

  /* Окраска по фотографиям. Уляна: медово-янтарная, кончик светлый. Снейлик: последний завиток почти чёрный, старые с узором */
  const skins = {
    ulyana: { shell: { a: "#ffe09a", b: "#ebb057", c: "#b0722a", shade: "#54300f", stripe: "#94591f", so: .4, lip: "#fff0cf", spire: ["#d3b985", "#d9caa2", "#e0d6b8", "#e8e0c9", "#f1ecdc"] }, body: ["#fffefa", "#f8efdf", "#d6c3a2"] },
    snailik: { shell: { a: "#80472c", b: "#4c2417", c: "#221009", shade: "#1a0a05", stripe: "#1d0d08", so: .5, lip: "#e09a48", flame: "#4a1c12", spire: ["#edc98c", "#e8cb92", "#e6d3a4", "#ead9b0", "#f3e6c6"] }, body: ["#fff8e4", "#f9e4b5", "#d9b577"] },
    yellow: { shell: { a: "#fff09a", b: "#e8c74e", c: "#a88124", shade: "#4d350b", stripe: "#8a5f1c", so: .34, lip: "#fff3c9", spire: ["#dcbb48", "#b98f38", "#8a6528"] }, body: ["#fff6e2", "#f0dcb8", "#c4a273"] }
  };

  /* ---------- улитка целиком, смотрит вправо ---------- */
  function snailInner(o) {
    const sk = skins[o.skin || "ulyana"], b = sk.body, bg = uid("b"), land = o.kind !== "water";
    const [sd, sh] = land ? landShell(sk.shell) : roundShell(sk.shell);
    const eye = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${b[2]}" stroke-width="2"/><circle cx="${x + 2.5}" cy="${y + 1}" r="${r * .56}" fill="#2a1a14"/><circle cx="${x + 5}" cy="${y - 2}" r="${r * .2}" fill="#fff"/>`;
    const horn = (d, w) => `<path d="${d}" fill="none" stroke="${b[2]}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${b[1]}" stroke-width="${w}" stroke-linecap="round"/>`;
    let soft = "";
    soft += `<path d="M16 296C52 268 110 258 190 256C244 254 274 236 288 200C300 168 324 148 354 156C386 164 394 200 378 226C366 246 368 268 380 284C388 296 380 304 366 304L36 304C20 304 8 302 16 296Z" fill="url(#${bg})"/>`;
    soft += `<path d="M20 298C80 290 200 294 372 296C384 297 380 304 366 304L36 304C22 304 12 303 20 298Z" fill="${b[2]}" opacity=".55"/>`;
    soft += `<g fill="${b[2]}" opacity=".28">` + [[312, 214], [326, 236], [304, 246], [334, 262], [286, 268], [312, 278], [256, 280], [350, 246], [226, 276]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4"/>`).join("") + `</g>`;
    if (land) {
      soft += `<g class="horns">` + horn("M334 166C328 136 322 112 314 88", 11) + eye(313, 80) + horn("M358 164C366 134 376 112 388 92", 11) + eye(391, 84) + `</g>`;
      soft += horn("M381 198C391 200 400 200 409 197", 7) + horn("M382 212C391 217 399 220 407 220", 7);
    } else {
      if (o.siphon !== false) soft += `<path d="M300 176C304 130 286 84 306 34" fill="none" stroke="${b[2]}" stroke-width="21" stroke-linecap="round"/><path d="M300 176C304 130 286 84 306 34" fill="none" stroke="${b[1]}" stroke-width="16" stroke-linecap="round"/><ellipse cx="306" cy="29" rx="9" ry="5" fill="${b[2]}"/>`;
      soft += `<g class="horns">` + horn("M348 160C366 120 390 104 410 74", 5) + horn("M366 168C392 146 404 142 418 120", 5) + `</g>`;
      soft += eye(344, 158, 10) + horn("M384 200C398 204 406 212 410 224", 5) + horn("M382 214C392 222 397 232 397 244", 5);
      soft += `<path d="M96 268C110 252 150 250 168 262C150 274 116 278 96 268Z" fill="#8a4b20"/><path d="M106 267C120 258 146 257 158 263" fill="none" stroke="#c98448" stroke-width="3"/>`;
    }
    soft += `<ellipse cx="342" cy="212" rx="13" ry="9" fill="#ff8f86" opacity=".6"/><path d="M350 230C356 241 368 242 374 232" fill="none" stroke="#6b3a24" stroke-width="4" stroke-linecap="round"/>`;
    const place = land ? "translate(212 176) rotate(20)" : "translate(192 182) rotate(4)";
    const cap = o.cap ? `<g transform="translate(348 140) rotate(6)"><path d="M-46 6L4 -14L54 6L4 26Z" fill="#17324d"/><path d="M-22 16V34C-8 44 18 44 30 34V16L4 26Z" fill="#234a6e"/><path d="M4 6C30 8 44 14 48 34" fill="none" stroke="#ffcf3f" stroke-width="4"/><circle cx="48" cy="38" r="7" fill="#ffcf3f"/></g>` : "";
    return `<defs>${grad(bg, [[0, b[0]], [.6, b[1]], [1, b[2]]])}${sd}</defs>` +
      `<ellipse cx="200" cy="306" rx="190" ry="9" fill="#0b3b2b" opacity=".18"/>` +
      (o.hidden ? "" : `<g class="soft">${soft}</g>`) + `<g class="shell" transform="${o.hidden ? place.replace(land ? "176" : "182", land ? "214" : "216") : place}">${sh}</g>` + (o.hidden ? "" : cap);
  }
  const snail = o => svg(425, 320, snailInner(o), "snail");

  /* ---------- детали сцен ---------- */
  const leaf = (x, y, s, rot, c1, c2) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C-52 -40 -64 -120 0 -200C64 -120 52 -40 0 0Z" fill="${c1}"/><path d="M0 0C52 -40 64 -120 0 -200Z" fill="${c2}"/><path d="M0 0V-184M0 -40L-28 -66M0 -40L28 -66M0 -80L-34 -108M0 -80L34 -108M0 -120L-26 -144M0 -120L26 -144" stroke="#fff" stroke-opacity=".28" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  const blade = (x, y, h, lean, c) => `<path d="M${x - 9} ${y}Q${x + lean * .3} ${y - h * .6} ${x + lean} ${y - h}Q${x + lean * .5 + 8} ${y - h * .5} ${x + 9} ${y}Z" fill="${c}"/>`;
  const daisy = (x, y, s, c = "#fff", m = "#ffc52e") => `<g transform="translate(${x} ${y}) scale(${s})">` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="0" cy="-19" rx="8" ry="15" fill="${c}" transform="rotate(${a})"/>`).join("") + `<circle r="11" fill="${m}"/></g>`;
  const shroom = (x, y, s, c = "#ff6f61") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0C-20 -30 -14 -56 -12 -70H12C14 -56 20 -30 16 0Z" fill="#fff1d6"/><path d="M4 0C10 -30 8 -56 8 -70H12C14 -56 20 -30 16 0Z" fill="#e8cfa4"/><path d="M-60 -62C-58 -112 -26 -134 0 -134C26 -134 58 -112 60 -62C40 -52 -40 -52 -60 -62Z" fill="${c}"/><path d="M20 -130C44 -120 58 -96 60 -62C50 -57 36 -55 20 -54C36 -76 38 -106 20 -130Z" fill="#000" opacity=".12"/><g fill="#fff" opacity=".9"><circle cx="-26" cy="-92" r="9"/><circle cx="6" cy="-112" r="7"/><circle cx="26" cy="-84" r="10"/><circle cx="-4" cy="-74" r="6"/></g></g>`;
  const drop = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="12" ry="9" fill="#fff" opacity=".55"/><ellipse cx="-3" cy="-3" rx="4" ry="2.6" fill="#fff"/></g>`;
  const lady = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="17" cy="-9" r="8" fill="#2b1b1b"/><path d="M-22 0C-22 -26 20 -28 22 0Z" fill="#ff4f43"/><path d="M0 -21V0" stroke="#2b1b1b" stroke-width="3"/><g fill="#2b1b1b"><circle cx="-10" cy="-9" r="4"/><circle cx="10" cy="-9" r="4"/></g></g>`;

  function garden() {
    const a = uid("a"), b = uid("a"), c = uid("a"), d = uid("a");
    let s = `<defs>${grad(a, [[0, "#ffe07a"], [.45, "#fff2bd"], [1, "#c9f0c4"]])}${rad(b, [[0, "#fff", 1], [.4, "#fff6cf", .7], [1, "#fff6cf", 0]])}${grad(c, [[0, "#7ccf6d"], [1, "#2f9a56"]])}${grad(d, [[0, "#4bb562"], [1, "#1f8450"]])}</defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${a})"/><circle cx="1180" cy="230" r="330" fill="url(#${b})"/><circle cx="1180" cy="230" r="92" fill="#fffbe6"/>`;
    s += `<g fill="#fff" opacity=".75"><path d="M1390 380c10-40 70-44 86-12 26-22 74-4 70 28 30 2 30 36 2 38H1386c-34-2-34-48 4-54Z"/><path d="M820 150c8-30 54-34 66-10 20-16 56-4 54 22 22 2 22 28 2 30H818c-26-2-26-38 2-42Z"/></g>`;
    s += `<path d="M0 640C180 520 360 560 520 620C720 500 900 520 1080 600C1260 500 1440 520 1600 590V1000H0Z" fill="#bfe7a5"/>`;
    s += `<g fill="#9fd98c"><circle cx="150" cy="640" r="96"/><circle cx="270" cy="660" r="80"/><circle cx="60" cy="690" r="90"/><circle cx="1470" cy="610" r="104"/><circle cx="1570" cy="660" r="90"/><circle cx="1360" cy="670" r="74"/></g>`;
    s += `<path d="M0 720C240 640 420 700 640 720C900 740 1120 660 1600 710V1000H0Z" fill="#8fd47a"/>`;
    s += leaf(90, 1010, 2.5, -24, "#4bb562", "#37a158") + leaf(250, 1040, 2, 14, "#66c56b", "#4bb562") + leaf(1530, 1010, 2.6, 20, "#4bb562", "#37a158") + leaf(1380, 1050, 1.9, -16, "#6fcb6d", "#53b963");
    s += daisy(420, 720, 1.5) + daisy(540, 770, 1.1, "#ffd0dc", "#ff7f97") + `<path d="M420 745V900M540 790V900" stroke="#37a158" stroke-width="8"/>` + daisy(420, 720, 1.5) + daisy(540, 770, 1.1, "#ffd0dc", "#ff7f97");
    s += shroom(330, 900, 1.25) + shroom(425, 920, .8, "#ff9a4d") + shroom(1490, 900, 1.1, "#ff9a4d");
    s += `<path d="M0 850C300 800 620 868 900 846C1180 824 1400 800 1600 850V1000H0Z" fill="url(#${c})"/>`;
    for (let i = 0; i < 44; i++) s += blade(i * 38 + (i % 3) * 7, 900 + (i % 4) * 8, 46 + (i * 37) % 52, ((i * 29) % 40) - 20, i % 2 ? "#3aa85a" : "#57bb60");
    s += `<path d="M0 915C260 880 560 930 860 908C1160 886 1380 900 1600 912V1000H0Z" fill="url(#${d})"/>`;
    s += drop(230, 800, 1.3) + drop(1440, 840, 1.6) + drop(1520, 760, 1.1) + lady(1490, 757, 1.1);
    return `<svg class="art scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
  }

  function night() {
    const a = uid("a"), b = uid("a");
    let s = `<defs>${grad(a, [[0, "#0a5a72"], [.35, "#143f68"], [1, "#122b52"]])}${rad(b, [[0, "#fff6c9", .9], [.3, "#fff6c9", .35], [1, "#fff6c9", 0]])}</defs><rect width="1600" height="900" fill="url(#${a})"/>`;
    for (let i = 0; i < 60; i++) s += `<circle cx="${(i * 271) % 1600}" cy="${(i * 97) % 520}" r="${1.4 + (i % 3)}" fill="#fff" opacity="${.35 + (i % 4) * .15}"/>`;
    s += `<circle cx="1330" cy="170" r="210" fill="url(#${b})"/><circle cx="1330" cy="170" r="66" fill="#fff3bf"/><circle cx="1310" cy="152" r="11" fill="#f2dd98"/><circle cx="1352" cy="186" r="15" fill="#f2dd98"/>`;
    s += `<path d="M0 640C260 520 520 560 800 620C1080 520 1360 540 1600 610V900H0Z" fill="#174a6c"/><path d="M0 730C300 650 640 720 900 740C1160 700 1400 690 1600 730V900H0Z" fill="#0f3a55"/>`;
    s += leaf(70, 910, 2, -18, "#1c5d63", "#17505a") + leaf(1540, 910, 2.1, 16, "#1c5d63", "#17505a") + shroom(240, 850, 1.1, "#7d62c9") + shroom(1400, 850, .9, "#7d62c9");
    for (let i = 0; i < 40; i++) s += blade(i * 42, 900, 50 + (i * 31) % 50, ((i * 23) % 36) - 18, i % 2 ? "#12444f" : "#1a5a5c");
    [[420, 560], [620, 640], [900, 580], [1120, 660], [1260, 520], [300, 660]].forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="17" fill="#ffe66b" opacity=".22"/><circle cx="${x}" cy="${y}" r="5" fill="#fff3a6"/>`);
    return `<svg class="art scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
  }

  /* ---------- малыши ---------- */
  const mini = (x, y, s, rot = 0, c = "#ffe27a", d = "#c9952c") => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-22 10C-10 4 14 6 22 -2C28 -8 34 0 30 8C28 12 -18 14 -22 10Z" fill="#f8d9ae"/><path d="M26 -4L32 -16M30 -2L40 -10" stroke="#d9a566" stroke-width="2.4" stroke-linecap="round"/><circle cx="-2" cy="-7" r="17" fill="${c}"/><circle cx="-13" cy="-16" r="7" fill="${c}"/><path d="M-2 -7m0 -17a17 17 0 0 1 0 34a17 17 0 0 0 9 -17a17 17 0 0 0 -9 -17" fill="${d}" opacity=".55"/><ellipse cx="-8" cy="-13" rx="5" ry="3" fill="#fff" opacity=".8"/></g>`;
  function babies() {
    const pal = [["#fbeb95", "#c9a23c"], ["#f0d566", "#b98a2a"], ["#e8c477", "#a87a34"], ["#fff3c4", "#d9bd6a"]];
    let s = `<ellipse cx="212" cy="290" rx="190" ry="14" fill="#0b3b2b" opacity=".16"/>` + leaf(20, 300, 2, 82, "#57bb60", "#37a158");
    [[70, 250, 1.1, -8], [128, 214, .9, 10], [120, 268, 1.2, 4], [186, 252, 1, -6], [178, 198, .8, -14], [236, 214, 1.15, 8], [246, 268, .95, 0], [302, 246, 1.2, -4], [298, 196, .8, 12], [356, 262, 1, 6], [350, 214, .75, -10]]
      .forEach(([x, y, k, r], i) => s += mini(x, y, k, r, ...pal[i % 4]));
    return svg(425, 320, s);
  }
  /* ---------- кладка: четыре сцены ---------- */
  function clutch(st) {
    const w = uid("w"), pal = [["#ffb3c1", "#ff8fa5"], ["#c98d92", "#9a626d"], ["#cfc3bd", "#a3948f"], ["#cfc3bd", "#a3948f"]][st];
    let s = `<defs>${grad(w, [[0, "#8fe3ea"], [.5, "#3fbccb"], [1, "#1790a8"]])}</defs><rect width="900" height="560" fill="#d8f6f4"/>`;
    s += `<rect y="196" width="900" height="364" fill="url(#${w})"/><path d="M0 196q38 -14 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0V212H0Z" fill="#c9f7f6" opacity=".9"/>`;
    s += `<rect width="900" height="46" fill="#1f5d75"/><rect y="40" width="900" height="12" fill="#17475c"/>`;
    s += `<path d="M0 520C160 492 330 524 470 508C640 490 760 520 900 500V560H0Z" fill="#ffd98a"/><g fill="#e9b45c"><circle cx="90" cy="530" r="7"/><circle cx="260" cy="536" r="9"/><circle cx="560" cy="528" r="8"/><circle cx="800" cy="530" r="9"/></g>`;
    s += `<path d="M610 520L650 380C656 350 700 344 716 368L770 520Z" fill="#4a2f22"/><path d="M700 360L716 368L770 520H728Z" fill="#33201a"/><path d="M640 510L668 392M676 512L690 400" stroke="#8a5a3a" stroke-width="5" stroke-linecap="round"/>`;
    const sprig = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C-6 -60 8 -120 0 -190" stroke="#2f7d3f" stroke-width="7" fill="none"/>` + [[-30, 1], [-70, -1], [-105, 1], [-140, -1], [-168, 1]].map(([h, d]) => `<path d="M0 ${h}C${d * 14} ${h - 34} ${d * 50} ${h - 40} ${d * 74} ${h - 26}C${d * 58} ${h - 2} ${d * 24} ${h + 6} 0 ${h}Z" fill="${d > 0 ? "#7ccf6d" : "#a6d96a"}"/>`).join("") + `<path d="M0 -190C-20 -214 -12 -240 0 -254C14 -240 20 -214 0 -190Z" fill="#a6d96a"/></g>`;
    s += sprig(800, 522, 1.1) + sprig(196, 522, .8);
    const weed = (x, h, c) => `<path d="M${x} 520C${x - 30} ${520 - h * .3} ${x + 30} ${520 - h * .6} ${x} ${520 - h}C${x + 46} ${520 - h * .6} ${x - 8} ${520 - h * .3} ${x + 18} 520Z" fill="${c}"/>`;
    s += weed(70, 250, "#2f9a56") + weed(112, 190, "#57bb60") + weed(872, 210, "#2f9a56");
    // кладка под крышкой
    const eggs = [];
    for (let r = 0; r < 5; r++) for (let k = 0; k < 13 - r * 2; k++) eggs.push([330 + r * 20 + k * 20 + (r % 2) * 4, 62 + r * 17]);
    if (st < 3) eggs.forEach(([x, y], i) => {
      if (st === 2 && i % 3 === 0) return;
      s += `<circle cx="${x}" cy="${y}" r="12.5" fill="${i % 2 ? pal[0] : pal[1]}"/><circle cx="${x - 4}" cy="${y - 4}" r="3.6" fill="#fff" opacity="${st === 0 ? .85 : .35}"/>`;
      if (st === 1) s += `<circle cx="${x + 2}" cy="${y + 2}" r="4.5" fill="#5c2f3a" opacity=".6"/>`;
    });
    if (st === 0) s += `<g transform="translate(250 262) scale(.78)">${snailInner({ kind: "water", skin: "yellow" })}</g>`;
    if (st === 1) s += `<g transform="translate(210 264) scale(.78)">${snailInner({ kind: "water", skin: "yellow", siphon: false })}</g><g transform="translate(812 352) scale(-.55 .55)">${snailInner({ kind: "water", skin: "yellow" })}</g>`;
    if (st === 2) {
      [[360, 172, .55, 20], [420, 240, .6, -10], [470, 160, .5, 40], [520, 290, .6, 12], [390, 330, .6, -20], [560, 220, .55, 0], [450, 390, .6, 10], [610, 350, .6, -8], [340, 420, .6, 8], [540, 440, .6, -4]].forEach(([x, y, k, r]) => s += mini(x, y, k * 1.35, r));
      s += `<g fill="none" stroke="#fff" stroke-width="3" opacity=".8"><circle cx="420" cy="290" r="7"/><circle cx="505" cy="350" r="6"/><circle cx="600" cy="280" r="8"/></g>`;
    }
    if (st === 3) {
      for (let i = 0; i < 46; i++) { const x = 130 + (i * 83) % 640, y = 236 + (i * 61) % 262; s += mini(x, y, .62 + (i % 4) * .13, ((i * 37) % 50) - 25, ["#fff0a8", "#ffe27a", "#f3cf7c"][i % 3], "#c08a2a"); }
      s += `<g transform="translate(300 300) scale(.6)">${snailInner({ kind: "water", skin: "yellow" })}</g>`;
    }
    s += `<path d="M40 60L150 60L60 520L0 520V200Z" fill="#fff" opacity=".12"/><path d="M190 60H230L130 520H96Z" fill="#fff" opacity=".12"/>`;
    return svg(900, 560, s).replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ');
  }

  /* ---------- домик ахатины ---------- */
  function home() {
    let s = `<rect width="900" height="560" fill="#fff6d6"/><path d="M0 470H900V560H0Z" fill="#f2c987"/><path d="M0 470H900V486H0Z" fill="#fff" opacity=".35"/><ellipse cx="450" cy="512" rx="400" ry="22" fill="#8a5a22" opacity=".25"/>`;
    s += `<rect x="70" y="90" width="760" height="410" rx="26" fill="#e9fbf4" stroke="#8fd3c4" stroke-width="10"/>`;
    s += `<path d="M75 372C180 350 300 384 440 366C580 350 720 380 825 360V474A21 21 0 0 1 804 495H96A21 21 0 0 1 75 474Z" fill="#7a4b2a"/><path d="M75 372C180 350 300 384 440 366C580 350 720 380 825 360V384C720 402 580 372 440 388C300 404 180 372 75 394Z" fill="#96613a"/><g fill="#5d371d">` + Array.from({ length: 26 }, (_, i) => `<circle cx="${100 + (i * 113) % 700}" cy="${412 + (i * 31) % 72}" r="${3 + i % 4}"/>`).join("") + `</g>`;
    s += `<g fill="#57bb60"><circle cx="130" cy="366" r="26"/><circle cx="164" cy="372" r="20"/><circle cx="100" cy="376" r="20"/></g><g fill="#7ccf6d"><circle cx="122" cy="360" r="12"/><circle cx="160" cy="366" r="9"/></g>`;
    s += leaf(176, 380, .95, 6, "#4bb562", "#37a158") + leaf(158, 384, .72, -22, "#66c56b", "#4bb562");
    s += `<g><ellipse cx="640" cy="368" rx="72" ry="20" fill="#3b86c4"/><ellipse cx="640" cy="361" rx="72" ry="18" fill="#6fb8ea"/><ellipse cx="640" cy="362" rx="58" ry="12" fill="#c7efff"/><path d="M604 360q18 -5 34 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    s += `<g transform="rotate(-8 762 350)"><path d="M722 356C730 326 790 324 804 346C796 370 744 376 722 356Z" fill="#fffdf4"/><path d="M730 354C750 342 780 340 798 348" stroke="#d9d2bd" stroke-width="4" fill="none"/></g>`;
    s += `<g transform="translate(236 176) scale(.72)">${snailInner({ skin: "ulyana" })}</g>`;
    s += `<g transform="translate(566 344)"><circle r="21" fill="#4c9a3a"/><circle r="17" fill="#d8f0a6"/><g fill="#f4fbdf"><ellipse cx="-6" cy="-4" rx="3" ry="5"/><ellipse cx="6" cy="-4" rx="3" ry="5"/><ellipse cx="0" cy="7" rx="3" ry="5"/></g></g>`;
    s += `<rect x="56" y="70" width="788" height="38" rx="16" fill="#ff8a5c"/><rect x="56" y="70" width="788" height="15" rx="8" fill="#ffad86"/><g fill="#a8431c">` + Array.from({ length: 13 }, (_, i) => `<circle cx="${120 + i * 55}" cy="92" r="6"/>`).join("") + `</g>`;
    s += `<g transform="translate(776 166)"><rect x="-14" y="-40" width="28" height="112" rx="14" fill="#fff" stroke="#cfd8d4" stroke-width="4"/><rect x="-5" y="4" width="10" height="56" rx="5" fill="#ff4f43"/><circle cy="60" r="11" fill="#ff4f43"/></g><path d="M104 120L150 120L112 330H96Z" fill="#fff" opacity=".6"/>`;
    return svg(900, 560, s);
  }
  const anatomy = kind => svg(900, 560, kind === "land"
    ? `<path d="M0 470C200 430 420 500 640 466C760 448 840 460 900 476V560H0Z" fill="#7ccf6d"/><path d="M0 510C240 480 480 530 900 500V560H0Z" fill="#4bb562"/><g transform="translate(110 14) scale(1.52)">${snailInner({ skin: "ulyana" })}</g><ellipse cx="560" cy="330" rx="11" ry="7" fill="#6b3a24"/>`
    : `<rect width="900" height="560" fill="#a6ecee"/><path d="M0 60q38 -16 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0V0H0Z" fill="#fff" opacity=".75"/><path d="M0 482C240 456 480 510 900 480V560H0Z" fill="#ffd98a"/><g transform="translate(110 10) scale(1.52)">${snailInner({ kind: "water", skin: "yellow" })}</g>`);

  /* ---------- магазин: вывеска пустая, название пишет страница ---------- */
  function shop() {
    const a = uid("a"), b = uid("a"), c = uid("a");
    let s = `<defs>${grad(a, [[0, "#ffe89a"], [1, "#d3f2b0"]])}${grad(b, [[0, "#e2a55c"], [1, "#b8743a"]])}${grad(c, [[0, "#8fe3ea"], [1, "#2ba7ba"]])}</defs><rect width="900" height="600" fill="url(#${a})"/>`;
    s += `<path d="M0 380C160 300 300 330 460 350C640 372 760 300 900 340V600H0Z" fill="#a6dc86"/><path d="M0 470C200 440 420 460 620 450C760 444 840 452 900 462V600H0Z" fill="#5fc068"/>`;
    s += leaf(46, 560, 1.7, -20, "#4bb562", "#37a158") + leaf(860, 560, 1.8, 18, "#4bb562", "#37a158") + leaf(120, 580, 1.1, 16, "#6fcb6d", "#53b963") + leaf(800, 585, 1.1, -14, "#6fcb6d", "#53b963");
    s += `<rect x="150" y="170" width="600" height="270" fill="#0d7288"/><rect x="150" y="170" width="600" height="60" fill="#063f50" opacity=".45"/>`;
    // полка с аквариумами
    s += `<rect x="150" y="368" width="600" height="16" fill="#e2a55c"/><rect x="150" y="380" width="600" height="8" fill="#8f5527"/>`;
    [196, 370, 544].forEach((x, k) => {
      s += `<rect x="${x}" y="262" width="160" height="106" rx="10" fill="#dff8f6"/><path d="M${x} 288H${x + 160}V358A10 10 0 0 1 ${x + 150} 368H${x + 10}A10 10 0 0 1 ${x} 358Z" fill="url(#${c})"/><path d="M${x} 350Q${x + 80} 338 ${x + 160} 350V358A10 10 0 0 1 ${x + 150} 368H${x + 10}A10 10 0 0 1 ${x} 358Z" fill="#ffd98a"/><rect x="${x - 5}" y="252" width="170" height="14" rx="6" fill="#ff8a5c"/>`;
      s += `<path d="M${x + 136} 352C${x + 126} 326 ${x + 148} 314 ${x + 138} 292" stroke="#57bb60" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      s += mini(x + 40, 336, .95, 0) + mini(x + 92, 330, .8, -8, "#fff0a8") + mini(x + 66, 306, .66, 10, "#f3cf7c");
      s += `<path d="M${x + 14} 270L${x + 34} 270L${x + 20} 340H${x + 10}Z" fill="#fff" opacity=".35"/>`;
    });
    // столбы, прилавок
    s += `<rect x="132" y="150" width="26" height="330" fill="#c9843f"/><rect x="742" y="150" width="26" height="330" fill="#c9843f"/><rect x="150" y="150" width="8" height="330" fill="#8f5527"/><rect x="742" y="150" width="8" height="330" fill="#8f5527"/>`;
    s += `<ellipse cx="450" cy="582" rx="380" ry="14" fill="#0b3b2b" opacity=".2"/><rect x="104" y="446" width="692" height="132" rx="10" fill="url(#${b})"/><path d="M220 470V578M336 470V578M452 470V578M568 470V578M684 470V578" stroke="#8f5527" stroke-width="5"/><rect x="88" y="430" width="724" height="34" rx="12" fill="#f3c27c"/><rect x="88" y="452" width="724" height="12" rx="6" fill="#c9843f"/>`;
    s += `<g transform="translate(560 306) scale(.42)">${snailInner({ skin: "ulyana" })}</g>`;
    // банка с сердечками: здесь платят заботой
    const heart = (x, y, k, col) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 14C-20 -2 -16 -18 -6 -16C-1 -15 0 -10 0 -10C0 -10 1 -15 6 -16C16 -18 20 -2 0 14Z" fill="${col}"/>`;
    s += `<rect x="186" y="352" width="92" height="82" rx="14" fill="#e6fbf8" opacity=".92"/>` + heart(210, 414, 1.1, "#ff6f61") + heart(238, 418, 1.1, "#ff9fb2") + heart(258, 408, .9, "#ff6f61") + heart(226, 392, 1, "#ff8a5c") + heart(250, 386, .9, "#ff9fb2") + `<rect x="180" y="342" width="104" height="14" rx="7" fill="#ffd34d"/><path d="M198 366V416" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;
    s += daisy(330, 404, 1.05, "#ffd0dc", "#ff7f97") + `<path d="M330 420V436" stroke="#37a158" stroke-width="6"/><path d="M308 408H352L346 438H314Z" fill="#ff8a5c"/>` + daisy(330, 384, 1, "#ffd0dc", "#ff7f97");
    // козырёк и вывеска
    for (let i = 0; i < 12; i++) { const x = 90 + i * 60, col = i % 2 ? "#fff6df" : "#ff6f61"; s += `<path d="M${x + 14 - i * 2.4} 130H${x + 74 - i * 2.4 - 2.4}L${x + 60} 206A30 26 0 0 1 ${x} 206Z" fill="${col}"/><path d="M${x} 206A30 26 0 0 0 ${x + 60} 206L${x + 59} 196H${x + 1}Z" fill="#000" opacity=".08"/>`; }
    s += `<path d="M260 134V60M640 134V60" stroke="#8f5527" stroke-width="12"/><rect x="196" y="26" width="508" height="110" rx="26" fill="#8f5527"/><rect x="196" y="20" width="508" height="108" rx="26" fill="#ffd34d"/><rect x="208" y="32" width="484" height="84" rx="18" fill="none" stroke="#fff6df" stroke-width="5"/>`;
    return svg(900, 600, s);
  }

  /* ---------- еда ---------- */
  const F = {
    cucumber: `<g transform="rotate(-28 60 60)"><rect x="8" y="42" width="104" height="36" rx="18" fill="#3f9a3c"/><rect x="8" y="42" width="104" height="14" rx="7" fill="#6cc058"/><g fill="#2c7a30"><circle cx="30" cy="66" r="3"/><circle cx="52" cy="68" r="3"/><circle cx="74" cy="66" r="3"/><circle cx="94" cy="62" r="3"/></g></g><circle cx="88" cy="86" r="22" fill="#3f9a3c"/><circle cx="88" cy="86" r="18" fill="#dcf3ab"/><g fill="#fff"><ellipse cx="82" cy="82" rx="3" ry="5"/><ellipse cx="94" cy="82" rx="3" ry="5"/><ellipse cx="88" cy="94" rx="3" ry="5"/></g>`,
    zucchini: `<g transform="rotate(-24 60 60)"><rect x="14" y="38" width="92" height="42" rx="20" fill="#9ccc4a"/><rect x="14" y="38" width="92" height="16" rx="8" fill="#c6e675"/><path d="M104 50h12v18h-12z" fill="#5a8a2a"/><path d="M26 66h70M30 58h60" stroke="#7db034" stroke-width="3" stroke-dasharray="10 8"/></g>`,
    lettuce: `<path d="M60 108C20 104 8 70 20 44C28 20 48 24 60 12C74 24 94 20 100 46C112 72 98 104 60 108Z" fill="#5fbf4e"/><path d="M60 102C34 98 24 72 34 52C42 36 52 40 60 30C70 40 80 36 88 54C96 74 86 98 60 102Z" fill="#a4e07a"/><path d="M60 104V40M60 84L42 66M60 84L78 66M60 64L48 52M60 64L74 52" stroke="#f2fcdf" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    apple: `<path d="M60 38C40 24 12 36 14 66C16 94 40 112 60 104C80 112 104 94 106 66C108 36 80 24 60 38Z" fill="#ff5a4d"/><path d="M84 34C100 38 107 50 106 66C104 94 80 112 60 104C86 96 98 62 84 34Z" fill="#c93030" opacity=".6"/><path d="M60 40C58 28 62 18 70 12" stroke="#6b3a1c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M68 24C78 10 94 12 98 18C92 30 78 32 68 24Z" fill="#57bb60"/><ellipse cx="34" cy="56" rx="7" ry="12" fill="#fff" opacity=".6" transform="rotate(20 34 56)"/>`,
    banana: `<path d="M20 30C22 78 58 108 104 92C108 88 106 82 102 80C70 84 46 64 40 24C34 18 22 20 20 30Z" fill="#ffd83d"/><path d="M20 34C24 78 60 106 104 92C62 98 34 72 28 28Z" fill="#e8a91d" opacity=".7"/><path d="M22 28L26 14L38 14L40 26Z" fill="#8a5a1c"/>`,
    melon: `<path d="M10 50A54 54 0 0 0 110 50Z" fill="#e9b24a"/><path d="M18 50A46 46 0 0 0 102 50Z" fill="#ffe9ad"/><path d="M24 50A40 40 0 0 0 96 50Z" fill="#ffb35c"/><g fill="#fff3d0"><ellipse cx="46" cy="56" rx="4" ry="7"/><ellipse cx="60" cy="58" rx="4" ry="7"/><ellipse cx="74" cy="56" rx="4" ry="7"/></g>`,
    dandelion: `<path d="M60 112C58 90 62 76 60 58" stroke="#4c9a3a" stroke-width="6" fill="none"/><path d="M60 110C40 108 22 96 14 78L30 82L26 70L44 82C54 90 60 100 60 110ZM60 110C80 108 98 98 106 82L92 84L94 74L76 84C66 92 60 100 60 110Z" fill="#57bb60"/><g transform="translate(60 40)">${Array.from({ length: 18 }, (_, i) => `<ellipse cy="-20" rx="4.6" ry="14" fill="${i % 2 ? "#ffd21f" : "#ffb51f"}" transform="rotate(${i * 20})"/>`).join("")}<circle r="13" fill="#ffc21f"/></g>`,
    eggshell: `<path d="M18 62C18 96 38 110 60 110C82 110 102 96 102 62L90 72L78 58L66 72L54 58L42 72L30 58Z" fill="#fff4e0"/><path d="M84 66L90 72L102 62C102 96 82 110 60 110C82 102 90 86 84 66Z" fill="#e4cda6"/><path d="M30 44C34 22 48 10 60 10C74 10 88 24 92 46L80 38L68 50L56 38L44 50Z" fill="#fff9ec"/><path d="M80 38L92 46C88 24 74 10 60 10C74 16 80 26 80 38Z" fill="#e4cda6"/>`,
    pickle: `<rect x="26" y="26" width="68" height="84" rx="14" fill="#c9f0d6" opacity=".95"/><rect x="26" y="50" width="68" height="60" rx="14" fill="#cfe07a"/><g><rect x="38" y="46" width="17" height="56" rx="8" fill="#6f8f2a"/><rect x="60" y="52" width="18" height="50" rx="9" fill="#86a636"/></g><rect x="22" y="14" width="76" height="18" rx="6" fill="#ff6f61"/><path d="M34 40V92" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/>`,
    chips: `<path d="M26 24L94 18L100 104L22 108Z" fill="#ff5a4d"/><path d="M26 24L94 18L95 32L25 38Z" fill="#ffd23f"/><path d="M22 108L100 104L99 92L23 96Z" fill="#ffd23f"/><ellipse cx="60" cy="66" rx="24" ry="17" fill="#ffd97a" transform="rotate(-18 60 66)"/><path d="M42 72C54 62 68 60 80 58" stroke="#e8a533" stroke-width="4" fill="none"/>`,
    lemon: `<path d="M12 62C20 36 46 24 68 30C84 24 98 28 108 40C112 60 104 84 84 92C62 104 30 100 12 62Z" fill="#ffe13d"/><path d="M104 42C108 62 102 84 84 92C62 104 34 98 20 76C54 92 90 78 104 42Z" fill="#e6b414" opacity=".7"/><ellipse cx="46" cy="48" rx="15" ry="7" fill="#fff" opacity=".6" transform="rotate(-20 46 48)"/>`,
    pasta: `<path d="M14 62H106C104 92 84 108 60 108C36 108 16 92 14 62Z" fill="#5aa9e6"/><path d="M80 62H106C104 92 84 108 60 108C76 98 82 82 80 62Z" fill="#3b86c4"/><g fill="none" stroke="#ffd98a" stroke-width="7" stroke-linecap="round"><path d="M24 60C24 38 48 34 50 54C52 36 74 32 76 52C80 36 98 40 96 60"/><path d="M34 60C36 48 44 48 46 60M62 60C64 46 72 48 74 60"/></g><circle cx="58" cy="38" r="9" fill="#ff6f61"/>`
  };
  const food = id => svg(120, 120, F[id] || "", "food");

  /* ---------- гости ---------- */
  const eyes = (y = 92, d = 26, r = 8) => `<g><circle cx="${100 - d}" cy="${y}" r="${r}" fill="#231815"/><circle cx="${100 + d}" cy="${y}" r="${r}" fill="#231815"/><circle cx="${103 - d}" cy="${y - 3}" r="${r * .34}" fill="#fff"/><circle cx="${103 + d}" cy="${y - 3}" r="${r * .34}" fill="#fff"/></g>`;
  const smile = y => `<path d="M88 ${y}q12 11 24 0" fill="none" stroke="#231815" stroke-width="4" stroke-linecap="round"/>`;
  const A = {
    beaver: `<circle cx="52" cy="52" r="15" fill="#7a4a2b"/><circle cx="148" cy="52" r="15" fill="#7a4a2b"/><ellipse cx="100" cy="100" rx="66" ry="62" fill="#a8693d"/><ellipse cx="100" cy="124" rx="40" ry="30" fill="#e0b083"/>${eyes(88)}<ellipse cx="100" cy="108" rx="14" ry="10" fill="#3a221a"/><path d="M89 130H111V150H89Z" fill="#fff"/><path d="M100 130V150" stroke="#d8d0c4" stroke-width="3"/>`,
    bear: `<circle cx="50" cy="50" r="24" fill="#7d4f33"/><circle cx="150" cy="50" r="24" fill="#7d4f33"/><circle cx="50" cy="50" r="12" fill="#d99c74"/><circle cx="150" cy="50" r="12" fill="#d99c74"/><circle cx="100" cy="102" r="66" fill="#94603f"/><ellipse cx="100" cy="124" rx="32" ry="25" fill="#e3b58c"/>${eyes(92, 28)}<ellipse cx="100" cy="114" rx="12" ry="8" fill="#2c1a14"/>${smile(130)}`,
    owl: `<path d="M40 40L70 58H130L160 40C172 90 168 170 100 172C32 170 28 90 40 40Z" fill="#8d6bbf"/><path d="M68 120C76 158 124 158 132 120C120 168 80 168 68 120Z" fill="#c9b4e6"/><circle cx="74" cy="90" r="30" fill="#f4ecff"/><circle cx="126" cy="90" r="30" fill="#f4ecff"/><g fill="none" stroke="#ffb51f" stroke-width="6"><circle cx="74" cy="90" r="26"/><circle cx="126" cy="90" r="26"/></g>${eyes(90, 26, 11)}<path d="M90 104H110L100 122Z" fill="#ffb51f"/>`,
    frog: `<circle cx="60" cy="58" r="28" fill="#4bb562"/><circle cx="140" cy="58" r="28" fill="#4bb562"/><ellipse cx="100" cy="112" rx="74" ry="54" fill="#5cc46a"/><circle cx="60" cy="56" r="17" fill="#fff"/><circle cx="140" cy="56" r="17" fill="#fff"/>${eyes(57, 40, 9)}<path d="M52 118C74 146 126 146 148 118" fill="none" stroke="#1f6a3a" stroke-width="6" stroke-linecap="round"/><circle cx="44" cy="108" r="9" fill="#ffc06b"/><circle cx="156" cy="108" r="9" fill="#ffc06b"/>`,
    fox: `<path d="M36 24L82 62L40 96ZM164 24L118 62L160 96Z" fill="#e8662c"/><path d="M46 44L68 64L48 80ZM154 44L132 64L152 80Z" fill="#4a2417"/><path d="M100 48C146 48 170 80 168 100C148 104 128 160 100 164C72 160 52 104 32 100C30 80 54 48 100 48Z" fill="#ff7f3f"/><path d="M32 100C60 98 82 112 100 164C72 160 52 104 32 100ZM168 100C140 98 118 112 100 164C128 160 148 104 168 100Z" fill="#fff3e4"/>${eyes(96, 27, 7)}<ellipse cx="100" cy="150" rx="10" ry="7" fill="#2c1a14"/>`,
    squirrel: `<path d="M150 170C196 150 190 70 150 58C176 88 146 108 140 130Z" fill="#c65a24"/><path d="M50 26L76 58L46 66ZM136 26L110 58L140 66Z" fill="#d86a2c"/><ellipse cx="93" cy="104" rx="60" ry="58" fill="#ea7d3a"/><ellipse cx="93" cy="130" rx="34" ry="26" fill="#ffe6cf"/><g transform="translate(-7 0)">${eyes(94)}</g><ellipse cx="93" cy="114" rx="8" ry="6" fill="#3a1d12"/><path d="M81 126q12 11 24 0" fill="none" stroke="#231815" stroke-width="4" stroke-linecap="round"/><path d="M87 132H99V142H87Z" fill="#fff"/>`,
    penguin: `<ellipse cx="100" cy="104" rx="64" ry="72" fill="#22405c"/><path d="M100 60C76 40 46 66 52 104C56 146 78 166 100 166C122 166 144 146 148 104C154 66 124 40 100 60Z" fill="#fff"/>${eyes(94, 22)}<path d="M84 106H116L100 126Z" fill="#ffb02e"/><path d="M44 150C70 168 130 168 156 150L158 166C130 184 70 184 42 166Z" fill="#ff5a4d"/><circle cx="66" cy="112" r="9" fill="#ff9d9d" opacity=".6"/><circle cx="134" cy="112" r="9" fill="#ff9d9d" opacity=".6"/>`,
    hedgehog: `<path d="M100 26L112 40L130 30L136 48L156 44L154 64L174 68L164 86L182 98L166 110L176 128L156 134L156 152H44L44 134L24 128L34 110L18 98L36 86L26 68L46 64L44 44L64 48L70 30L88 40Z" fill="#6b4a35"/><path d="M100 70C140 70 156 100 152 126C146 156 122 164 100 164C78 164 54 156 48 126C44 100 60 70 100 70Z" fill="#f0cda4"/>${eyes(108)}<ellipse cx="100" cy="128" rx="11" ry="9" fill="#2c1a14"/>${smile(144)}`
  };
  const animal = id => svg(200, 200, A[id] || "", "animal");

  /* ---------- маленькие значки ---------- */
  const I = {
    hand: `<path d="M10 34C6 28 10 24 15 28L20 33V12a4 4 0 0 1 8 0V24a4 4 0 0 1 7 0 4 4 0 0 1 7 2V38C42 46 36 50 28 50 18 50 14 42 10 34Z" fill="#ffd9b0"/><path d="M42 30V38C42 46 36 50 28 50C36 46 38 40 38 30Z" fill="#e8ad78"/>`,
    soap: `<rect x="8" y="26" width="40" height="22" rx="10" fill="#ff9fb2"/><rect x="8" y="26" width="40" height="9" rx="5" fill="#ffc4d0"/><g fill="#fff" stroke="#6fb8ea" stroke-width="2"><circle cx="18" cy="16" r="6"/><circle cx="32" cy="10" r="4.5"/><circle cx="40" cy="19" r="5"/></g>`,
    nosalt: `<path d="M18 20H38L42 48H14Z" fill="#fff"/><path d="M18 20C18 6 38 6 38 20Z" fill="#9fb4c4"/><g fill="#3a5566"><circle cx="24" cy="14" r="1.8"/><circle cx="32" cy="14" r="1.8"/><circle cx="28" cy="10" r="1.8"/></g><path d="M10 10L46 48" stroke="#ff4f43" stroke-width="6" stroke-linecap="round"/>`,
    dish: `<ellipse cx="28" cy="36" rx="23" ry="11" fill="#3b86c4"/><ellipse cx="28" cy="31" rx="23" ry="10" fill="#6fb8ea"/><ellipse cx="28" cy="31" rx="17" ry="6.5" fill="#d3f3ff"/>`,
    warm: `<rect x="22" y="6" width="12" height="32" rx="6" fill="#fff"/><circle cx="28" cy="42" r="10" fill="#ff4f43"/><rect x="25.4" y="16" width="5.2" height="24" fill="#ff4f43"/>`,
    bone: `<path d="M8 34C12 18 38 10 48 22C50 34 24 48 8 34Z" fill="#fffdf4"/><path d="M13 33C24 24 36 20 45 24" stroke="#cfc6aa" stroke-width="3" fill="none"/>`,
    core: `<path d="M14 16C20 10 36 10 42 16C36 24 34 34 42 44C36 52 20 52 14 44C22 34 20 24 14 16Z" fill="#fff1c9"/><path d="M12 18C16 8 40 8 44 18C36 21 20 21 12 18ZM12 43C16 54 40 54 44 43C36 40 20 40 12 43Z" fill="#ff5a4d"/><path d="M28 12C27 7 30 4 34 2" stroke="#6b3a1c" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="28" cy="31" rx="2.6" ry="5" fill="#6b3a1c"/>`,
    house: `<path d="M8 28L28 10L48 28V48H8Z" fill="#fff4cf"/><path d="M4 30L28 8L52 30" stroke="#ff6f61" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 44C18 36 20 28 26 29C28 29 28 31 28 31C28 31 29 29 31 29C37 28 38 36 28 44Z" fill="#ff6f61"/>`,
    snail: mini(24, 34, .98, 0), egg: `<g>${[[18, 34], [30, 34], [42, 34], [24, 24], [36, 24], [30, 14]].map(([x, y], i) => `<circle cx="${x - 2}" cy="${y + 4}" r="8" fill="${i % 2 ? "#ff9fb2" : "#ff8198"}"/><circle cx="${x - 4}" cy="${y + 2}" r="2.2" fill="#fff"/>`).join("")}</g>`,
    food: `<g transform="scale(.46)">${F.cucumber}</g>`, heart: `<path d="M28 48C4 30 8 10 20 12C26 13 28 19 28 19C28 19 30 13 36 12C48 10 52 30 28 48Z" fill="#ff6f61"/><ellipse cx="17" cy="21" rx="4" ry="6" fill="#fff" opacity=".6"/>`,
    ruler: `<g transform="rotate(-28 28 28)"><rect x="2" y="18" width="52" height="20" rx="4" fill="#ffd23f"/><path d="M10 18v8M18 18v12M26 18v8M34 18v12M42 18v8" stroke="#8a5a00" stroke-width="3"/></g>`,
    tank: `<rect x="5" y="10" width="46" height="38" rx="5" fill="#d8f6f4"/><path d="M5 20H51V43A5 5 0 0 1 46 48H10A5 5 0 0 1 5 43Z" fill="#3fbccb"/><rect x="3" y="6" width="50" height="7" rx="3" fill="#ff8a5c"/>`
  };
  const icon = id => svg(56, 56, I[id] || "", "icon");

  root.ART = { snail, garden, night, babies, shop, clutch, home, anatomy, food, animal, icon, foods: Object.keys(F), animals: Object.keys(A) };
})(typeof window !== "undefined" ? window : globalThis);
