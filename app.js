(() => {
  "use strict";
  const S = window.SITE, A = window.ART;
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- память этого браузера: язык и игры ---------- */
  const mem = { get(k) { try { return localStorage.getItem("ulitki-" + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem("ulitki-" + k, v); } catch { /* без памяти тоже можно */ } } };

  /* ---------- языки ---------- */
  const W = window.WORDS, LANGS = window.LANGS;
  const known = l => LANGS.find(x => x.id === String(l || "").toLowerCase().slice(0, 2))?.id;
  let asked = null;
  try { asked = new URLSearchParams(location.search).get("lang"); } catch { /* адрес недоступен */ }
  const guest = () => (navigator.languages || [navigator.language]).map(known).find(Boolean) || "en";
  let lang = known(asked) || known(mem.get("lang")) || (S.start === "auto" ? guest() : known(S.start)) || "ru";
  const L = v => v && typeof v === "object" ? v[lang] ?? v.ru ?? "" : v ?? "";
  const fill = (v, o) => String(v).replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
  const w = (key, o = {}) => fill(L(W[key]), o);
  const locale = () => LANGS.find(x => x.id === lang).locale;
  const num = n => new Intl.NumberFormat(locale(), { maximumFractionDigits: 1, useGrouping: false }).format(n);
  const many = (n, key) => { const f = L(W[key]); return `${num(n)} ${f[new Intl.PluralRules(locale()).select(n)] || f.other || f.many}`; };

  /* ---------- картинки: готовый файл или временный рисунок ---------- */
  const drawn = {
    gold: () => A.snail({ skin: "ulyana" }), "gold-hidden": () => A.snail({ skin: "ulyana", hidden: true }), light: () => A.snail({ skin: "snailik" }),
    amp1: () => A.snail({ kind: "water", skin: "yellow" }), amp2: () => A.snail({ kind: "water", skin: "yellow", siphon: false }),
    babies: A.babies, shop: A.shop, graduate: () => A.snail({ skin: "ulyana", cap: true }),
    "anatomy-land": () => A.anatomy("land"), "anatomy-water": () => A.anatomy("water"), home: A.home,
    garden: A.garden, night: A.night
  };
  for (let i = 0; i < 4; i++) drawn["clutch-" + (i + 1)] = () => A.clutch(i);
  for (const f of A.foods) drawn["food-" + f] = () => A.food(f);
  for (const a of A.animals) drawn["guest-" + a] = () => A.animal(a);
  const pic = (id, alt = "") => {
    const src = S.pics[id];
    if (!src) return drawn[id] ? drawn[id]() : "";
    const tall = S.pics[id + "-tall"];
    const img = `<img class="art" src="${esc(src)}" alt="${esc(alt)}">`;
    return tall ? `<picture><source media="(max-width:640px)" srcset="${esc(tall)}">${img}</picture>` : img;
  };
  document.querySelectorAll("[data-scene]").forEach(e => { e.innerHTML = pic(e.dataset.scene); });
  document.querySelectorAll("[data-pic]").forEach(e => { e.innerHTML = pic(e.dataset.pic); });

  /* ---------- волнистые края между частями ---------- */
  const edge = (id, color, d) => $(id).insertAdjacentHTML("beforeend", `<svg class="edge" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="${color}"/></svg>`) || $(id).classList.add("has-edge");
  const hill = "M0 34C180 0 380 4 600 30C820 56 1020 52 1200 20V60H0Z", hill2 = "M0 16C220 60 420 48 620 24C840 -2 1040 8 1200 40V60H0Z";
  const wave = "M0 30" + "q50 -34 100 0t100 0".repeat(6) + "V60H0Z";
  edge("snails", "#ffd34d", hill); edge("body", "#bfe56a", hill2); edge("food", "#1fa9bb", wave); edge("eggs", "#0b6b86", wave); edge("shop", "#0b4f6d", hill);

  /* ---------- улитка на первом экране ---------- */
  const star = $("star"), who = star.querySelector(".who"), say = $("say");
  const lines = S.lines;
  let taps = 0, busy = false, phrase = null;
  const speak = v => { phrase = v; say.textContent = L(v); };
  const drawStar = () => { who.innerHTML = pic("gold", w("starAlt")); };
  star.onclick = () => {
    if (busy) return;
    busy = true;
    speak(lines[0]);
    if (S.pics.gold) who.innerHTML = pic("gold-hidden"); else star.classList.add("hide");
    setTimeout(() => {
      if (S.pics.gold) drawStar(); else star.classList.remove("hide");
      speak(lines[1 + taps++ % (lines.length - 1)]);
      busy = false;
    }, 1500);
  };

  /* ---------- настоящие фото: маленькая карточка, по нажатию открывается большая ---------- */
  const shot = id => `<img src="photo/${esc(id)}.webp" alt="${esc(L(S.photos[id].alt))}" width="8" height="7" loading="lazy">`;
  const snap = (ids, title, word = "") => {
    const have = [].concat(ids || []).filter(id => S.photos[id]);
    return have.length ? `<button class="snap" type="button" data-photo="${esc(have.join(" "))}" data-title="${esc(title)}" aria-label="${esc(w("openPhoto", { alt: L(S.photos[have[0]].alt) }))}">${shot(have[0])}${word ? `<b>${esc(word)}</b>` : ""}</button>` : "";
  };
  let album = [], page = 0;
  const showPhoto = i => {
    page = (i + album.length) % album.length;
    $("ph-pic").innerHTML = shot(album[page]);
    $("ph-text").textContent = L(S.photos[album[page]].text);
    $("ph-step").hidden = album.length < 2;
    $("ph-num").textContent = w("nOfK", { n: page + 1, k: album.length });
  };

  /* ---------- жители ---------- */
  const names = {};
  let canWrite = false, swapped = false;
  const partner = r => S.residents.find(q => q.id === r.twin || q.twin === r.id);
  const nameOf = r => names[r.id] || L((swapped && partner(r) || r).name);
  const drawCards = () => {
    $("cards").innerHTML = S.residents.map(r => {
      const nm = nameOf(r), pal = partner(r), kind = L(r.kind), own = { me: nm, other: pal ? nameOf(pal) : "" };
      const put = v => esc(fill(L(v), own));
      return `<article class="card ${r.size || ""} k-${r.id}"><div class="pic">${pic(r.art, kind)}${r.asleep ? `<span class="zzz"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" fill="#ffd34d"/></svg>${esc(w("asleep"))}</span>` : ""}${snap(r.photos, w("realMe"), w(pal ? "whoAmI" : "itsMe"))}</div><div class="txt">
        <h3>${nm ? `<small>${esc(kind)}</small>${esc(nm)}` : esc(kind)}</h3>
        <p class="came">${put(r.came)}</p><p>${put(r.text)}</p>
        ${r.facts ? `<ul>${r.facts.map(f => `<li>${esc(L(f))}</li>`).join("")}</ul>` : ""}
        ${r.twin ? `<button class="naming" type="button" data-swap="${r.id}">${esc(w("swap"))}</button>` : ""}
        ${r.name === "" && canWrite ? `<button class="naming" type="button" data-name="${r.id}">${esc(w(nm ? "changeName" : "giveName"))}</button>` : r.name === "" && !nm ? `<p class="naming">${esc(w("nameLater", { child: L(S.child) }))}</p>` : ""}
      </div></article>`;
    }).join("");
  };

  /* ---------- как устроена ---------- */
  const seen = new Set();
  let tab = 0, pt = 0;
  const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 4L7 12L15 20" : "M9 4L17 12L9 20"}" fill="none" stroke="#17392f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const showPoint = i => {
    const e = S.explore[tab], n = e.points.length;
    pt = (i + n) % n;
    seen.add(e.id + pt);
    $("board").querySelectorAll(".dot").forEach((d, k) => { d.setAttribute("aria-pressed", k === pt); d.setAttribute("aria-label", L(e.points[k].t)); d.classList.toggle("seen", seen.has(e.id + k)); });
    const p = e.points[pt];
    $("note").innerHTML = `<h3>${esc(L(p.t))}</h3><p>${esc(L(p.d))}</p>${snap(p.photo, L(p.t), w("forReal"))}<div class="step"><span>${w("nOfK", { n: pt + 1, k: n })}</span><button class="round" type="button" data-go="-1" aria-label="${esc(w("back"))}">${arrow(-1)}</button><button class="round" type="button" data-go="1" aria-label="${esc(w("next"))}">${arrow(1)}</button></div>`;
  };
  const showTab = (i, point = 0) => {
    tab = i;
    const e = S.explore[i];
    $("tabs").innerHTML = S.explore.map((x, k) => `<button type="button" role="tab" id="tab-${x.id}" data-i="${k}" aria-selected="${k === i}">${esc(L(x.tab))}</button>`).join("");
    $("board").innerHTML = pic(e.art, L(e.tab)) + e.points.map((p, k) => `<button class="dot" type="button" data-k="${k}" style="left:${p.x}%;top:${p.y}%"></button>`).join("");
    showPoint(point);
  };
  $("tabs").onclick = ev => { const b = ev.target.closest("[data-i]"); if (b) { showTab(+b.dataset.i); $("tabs").querySelector("[aria-selected=true]").focus({ preventScroll: true }); } };
  $("board").onclick = ev => { const b = ev.target.closest(".dot"); if (b) showPoint(+b.dataset.k); };
  $("note").onclick = ev => { const b = ev.target.closest("[data-go]"); if (b) { const d = b.dataset.go; showPoint(pt + +d); $("note").querySelector(`[data-go="${d}"]`).focus({ preventScroll: true }); } };

  /* ---------- игры «можно или нельзя» ---------- */
  const won = { food: mem.get("food") === "1", homes: mem.get("homes") === "1" };
  function game(box, o) {
    let i = 0, res = [], part = "ask";
    const track = () => `<ul class="track" aria-hidden="true">${o.items.map((_, k) => `<li class="${k < res.length ? (res[k] ? "ok" : "miss") : k === i ? "now" : ""}"></li>`).join("")}</ul>`;
    const btn = (attr, key, look) => `<button class="btn ${look}" type="button" ${attr}>${esc(w(key))}</button>`;
    const draw = () => {
      if (part === "end") {
        const n = res.filter(Boolean).length;
        box.innerHTML = track() + `<div class="stage"><div class="eater">${pic(o.eater ? "graduate" : "babies")}</div></div>
          <div><p class="q">${esc(w("nOfK", { n, k: o.items.length }))}</p><p class="speech">${esc(w(o.end(n)))}</p><div class="ans">${btn("data-again", "again", "sun")}<a class="btn" href="#diploma">${esc(w("myDiploma"))}</a></div></div>`;
        return;
      }
      const it = o.items[i], told = part === "why", good = res[i];
      box.innerHTML = track() + `<div class="stage${o.eater && told && !it.ok ? " hide" : ""}"><div class="thing">${pic(o.pre + it.id, L(it.n))}</div>${o.eater ? `<div class="eater">${pic("gold")}</div>` : ""}</div>
        <div><p class="q">${esc(L(it.n))}</p>${it.say ? `<p class="speech">${esc(L(it.say))}</p>` : ""}
        <div class="ans">${told ? btn("data-next", i === o.items.length - 1 ? "result" : "next", "sun") : btn('data-a="1"', o.yes, "yes") + btn('data-a="0"', o.no, "no")}</div>
        <div role="status">${told ? `<p class="why ${good ? "good" : "bad"}"><b>${esc(w(good ? "right" : "wrong"))}</b> ${esc(L(it.why))}</p>` : ""}</div></div>`;
    };
    const go = (to, focus) => { part = to; draw(); box.querySelector(focus).focus({ preventScroll: true }); };
    box.onclick = ev => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (b.dataset.a) { res.push((b.dataset.a === "1") === o.items[i].ok); go("why", "[data-next]"); }
      else if ("next" in b.dataset) {
        if (++i < o.items.length) go("ask", ".yes");
        else { won[o.id] = true; mem.set(o.id, "1"); diploma(); go("end", "[data-again]"); }
      }
      else if ("again" in b.dataset) { i = 0; res = []; go("ask", ".yes"); }
    };
    return draw;
  }
  const diploma = () => {
    $("seal-food").classList.toggle("got", won.food);
    $("seal-homes").classList.toggle("got", won.homes);
    $("dname").textContent = L(S.child);
    $("dtext").textContent = w(won.food && won.homes ? "diplomaWon" : "diplomaTodo");
  };
  const drawFood = game($("game-food"), { id: "food", pre: "food-", items: S.foods, yes: "foodYes", no: "foodNo", eater: true, end: n => n === S.foods.length ? "foodAll" : "foodSome" });
  const drawHomes = game($("game-homes"), { id: "homes", pre: "guest-", items: S.guests, yes: "homesYes", no: "homesNo", end: () => "homesEnd" });

  /* ---------- история кладки ---------- */
  const story = $("story");
  const drawStory = () => {
    const at = story.scrollLeft;
    story.innerHTML = S.clutch.map((c, i) => `<figure><div>${pic("clutch-" + (i + 1), L(c.t))}</div><figcaption><b>${esc(L(c.when))}</b><h3>${esc(L(c.t))}</h3><p>${esc(L(c.d))}</p></figcaption></figure>`).join("");
    $("storynav").innerHTML = S.clutch.map((c, i) => `<button type="button" data-i="${i}">${esc(L(c.t))}</button>`).join("");
    story.scrollLeft = at;
    markSlide();
  };
  const slide = i => story.scrollTo({ left: story.children[Math.max(0, Math.min(S.clutch.length - 1, i))].offsetLeft - story.children[0].offsetLeft, behavior: "smooth" });
  const nowSlide = () => { const w = story.children[0].offsetWidth || 1; return Math.round(story.scrollLeft / (w + 22)); };
  const markSlide = () => $("storynav").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", k === nowSlide()));
  $("storynav").onclick = ev => { const b = ev.target.closest("[data-i]"); if (b) slide(+b.dataset.i); };
  story.onscroll = markSlide;
  story.onkeydown = ev => { if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { ev.preventDefault(); slide(nowSlide() + (ev.key === "ArrowRight" ? 1 : -1)); } };

  /* ---------- сколько нужно аквариумов ---------- */
  $("tanks").innerHTML = "<i></i>".repeat(50);
  const count = () => {
    const n = +$("count").value, t = Math.ceil(n / 2);
    $("sum").innerHTML = w("sum", { snails: many(n, "snailsN"), tanks: many(t, "tanksN"), litres: many(n * 10, "litresN") });
    [...$("tanks").children].forEach((e, k) => { e.className = k < t ? (k === t - 1 && n % 2 ? "on" : "on two") : ""; });
  };
  $("count").oninput = count;

  /* ---------- правила и источники ---------- */
  const drawRules = () => {
    $("rulelist").innerHTML = S.rules.map(r => `<li>${A.icon(r.icon)}<h3>${esc(L(r.t))}</h3><p>${esc(L(r.d))}</p></li>`).join("");
    $("sources").innerHTML = S.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(L(t))}</a></li>`).join("");
  };

  /* ---------- дневник и линейка ---------- */
  const day = d => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(d || ""); return m ? new Intl.DateTimeFormat(locale(), { day: "numeric", month: "long", timeZone: "UTC" }).format(Date.UTC(+m[1], m[2] - 1, +m[3])) : ""; };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  let days = [], sizes = [];
  const icons = ["snail", "egg", "food", "tank", "house", "heart"];
  const drawLog = () => {
    const all = [...S.diary, ...days].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    $("log").innerHTML = all.map(e => `<li${S.photos[e.photo] ? ' class="glued"' : ""}><span class="pic">${A.icon(icons.includes(e.icon) ? e.icon : "snail")}</span><div><b>${esc(L(e.when) || day(e.date))}</b><p>${esc(L(e.text))}</p>${e.key && canWrite ? `<button class="del" type="button" data-del="diary/${esc(e.key)}">${esc(w("delDay"))}</button>` : ""}</div>${snap(e.photo, L(e.when) || day(e.date))}</li>`).join("");
  };
  const drawRuler = () => {
    const own = [...sizes].sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const label = r => { const x = S.residents.find(q => q.id === r.who); return (x ? L(x.measure) || nameOf(x) || L(x.kind) : w("snail")) + ", " + day(r.date); };
    const rows = [S.sizes[0], ...own.map(r => ({ who: label(r), cm: Number(r.cm) || 0, note: "", key: r.key })), ...S.sizes.slice(1)];
    $("ruler").innerHTML = rows.map(r => `<div class="m"><p><span>${esc(L(r.who))}${r.note ? `<small>${esc(L(r.note))}</small>` : ""}</span><span>${num(r.cm)}&nbsp;${esc(w("cm"))}</span></p><div class="bar" style="width:${Math.max(3, Math.min(100, r.cm * 5))}%"></div>${r.key && canWrite ? `<button class="del" type="button" data-del="sizes/${esc(r.key)}">${esc(w("delSize"))}</button>` : ""}</div>`).join("") + `<div class="scale"><span>0</span><span>5</span><span>10</span><span>15</span><span>20 ${esc(w("cm"))}</span></div>`;
  };
  const drawForm = () => {
    const was = $("f-who").value;
    $("f-who").innerHTML = S.residents.filter(r => r.measure).map(r => `<option value="${r.id}">${esc(L(r.measure))}</option>`).join("");
    if (was) $("f-who").value = was;
  };

  /* ---------- смена языка: всё рисуется заново, игры и открытая точка остаются на месте ---------- */
  $("langs").innerHTML = LANGS.map(l => `<button type="button" lang="${l.id}" data-lang="${l.id}">${esc(l.name)}</button>`).join("");
  const speakAll = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-w]").forEach(e => { e.textContent = w(e.dataset.w); });
    document.querySelectorAll("[data-alt]").forEach(e => { e.alt = w(e.dataset.alt); });
    document.querySelectorAll("[data-label]").forEach(e => { e.setAttribute("aria-label", w(e.dataset.label)); });
    $("langs").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    if (phrase) speak(phrase); else say.textContent = w("tapMe");
    if (!busy) drawStar();
    drawCards(); showTab(tab, pt); drawFood(); drawHomes(); diploma(); drawStory(); count(); drawRules(); drawLog(); drawRuler(); drawForm(); drawDoor();
  };
  $("langs").onclick = ev => { const b = ev.target.closest("[data-lang]"); if (b && b.dataset.lang !== lang) { lang = b.dataset.lang; mem.set("lang", lang); speakAll(); } };

  /* ---------- записи Дани: хранятся вместе со страницей ---------- */
  let store = null, naming = "";
  const fail = e => w(e && /invalid_argument|permission-denied/.test(e.code) ? "ownerOnly" : "notSaved");
  const drawDoor = () => {
    $("family").hidden = !store?.account?.show;
    $("door").textContent = w(store?.account?.on ? "signOut" : "signIn");
  };
  $("door").onclick = async () => {
    const err = $("door-err");
    err.textContent = "";
    $("door").disabled = true;
    try { await store.account[store.account.on ? "leave" : "enter"](); }
    catch (e) { if (!/popup-closed|cancelled-popup/.test(e?.code)) err.textContent = w(e?.code === "permission-denied" ? "ownerOnly" : "noSignIn"); }
    $("door").disabled = false;
  };
  const refresh = () => {
    drawDoor();
    document.querySelectorAll(".needs-db").forEach(b => { b.hidden = !canWrite; });
    drawCards(); drawLog(); drawRuler();
  };
  const openDlg = id => {
    const d = $(id);
    d.querySelector(".err").textContent = "";
    if (id === "dlg-day" && !$("f-day").value) $("f-day").value = today();
    if (id === "dlg-size" && !$("f-when").value) $("f-when").value = today();
    d.showModal();
  };
  document.addEventListener("click", async ev => {
    const t = ev.target.closest("button");
    if (!t) return;
    if (t.dataset.open) openDlg(t.dataset.open);
    else if (t.dataset.photo) { album = t.dataset.photo.split(" "); $("ph-title").textContent = t.dataset.title; showPhoto(0); $("dlg-photo").showModal(); }
    else if (t.dataset.turn) showPhoto(page + +t.dataset.turn);
    else if ("close" in t.dataset) t.closest("dialog").close();
    else if (t.dataset.swap) {
      swapped = !swapped;
      drawCards();
      document.querySelector(`[data-swap="${t.dataset.swap}"]`).focus({ preventScroll: true });
    }
    else if (t.dataset.name) { naming = t.dataset.name; $("f-name").value = names[naming] || ""; openDlg("dlg-name"); }
    else if (t.dataset.del && store) {
      if (!t.dataset.sure) { t.dataset.sure = "1"; t.textContent = w("sure"); return; }
      t.disabled = true;
      try { await store.drop(...t.dataset.del.split("/")); } catch (e) { t.disabled = false; t.textContent = fail(e); }
    }
  });
  $("dlg-photo").addEventListener("click", ev => { if (ev.target === ev.currentTarget) ev.currentTarget.close(); });
  const onSave = (id, save) => {
    const d = $(id), form = d.querySelector("form"), err = d.querySelector(".err"), btn = form.querySelector("[type=submit]");
    form.addEventListener("submit", async ev => {
      ev.preventDefault();
      err.textContent = "";
      if (!store) { err.textContent = fail(); return; }
      btn.disabled = true;
      try { const bad = await save(); if (bad) err.textContent = bad; else d.close(); } catch (e) { err.textContent = fail(e); }
      btn.disabled = false;
    });
  };
  onSave("dlg-name", async () => {
    const v = $("f-name").value.trim();
    if (!v) return w("needName");
    await store.set("names", naming, { name: v });
  });
  onSave("dlg-day", async () => {
    const text = $("f-text").value.trim(), date = $("f-day").value;
    if (!text) return w("needText");
    if (!day(date)) return w("needDay");
    await store.add("diary", { text, date, icon: $("f-icon").value });
    $("f-text").value = ""; $("f-day").value = "";
  });
  onSave("dlg-size", async () => {
    const cm = Math.round(Number($("f-cm").value.replace(",", ".")) * 10) / 10, date = $("f-when").value;
    if (!(cm > 0 && cm <= 25)) return w("needCm");
    if (!day(date)) return w("needDay");
    await store.add("sizes", { who: $("f-who").value, cm, date });
    $("f-cm").value = ""; $("f-when").value = "";
  });
  /* ---------- письмо с сайта: уходит через Google Apps Script, адрес хозяина знает только он ----------
     Внутри claude.ai отправка запрещена, поэтому кнопки там нет. */
  const letters = window.claude ? "" : window.LETTERS || "";
  $("write").hidden = !letters.startsWith("https://script.google.com/");
  $("dlg-letter").addEventListener("close", () => { $("lt-ask").hidden = false; $("lt-done").hidden = true; });
  $("dlg-letter").querySelector("form").addEventListener("submit", async ev => {
    ev.preventDefault();
    const err = $("dlg-letter").querySelector(".err"), btn = $("lt-send"), mail = $("f-mail").value.trim(), text = $("f-letter").value.trim();
    const say = (word, field) => { err.textContent = w(word); if (field) $(field).focus(); };
    if (btn.disabled) return;
    err.textContent = "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(mail)) return say("needMail", "f-mail");
    if (!text) return say("needLetter", "f-letter");
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000);
    btn.disabled = true; btn.textContent = w("sending");
    try {
      /* строка уходит как text/plain: такой запрос браузер отправляет на чужой адрес без предварительного вопроса, на который Apps Script не отвечает */
      const got = await (await fetch(letters, { method: "POST", body: JSON.stringify({ mail, text, website: $("f-website").value }), signal: stop.signal })).json();
      if (got.ok) {
        $("f-mail").value = $("f-letter").value = "";
        $("lt-ask").hidden = true; $("lt-done").hidden = false;
        $("lt-done").querySelector(".done").focus();
      }
      else if (got.error === "mail") say("needMail", "f-mail");
      else say("letterFail");
    } catch { say("letterFail"); }
    clearTimeout(timer);
    btn.disabled = false; btn.textContent = w("send");
  });
  speakAll();
  (async () => {
    const rights = () => { canWrite = Boolean(store?.can); refresh(); };
    store = await window.openStore?.(rights).catch(() => null) ?? null;
    if (!store) return;
    rights();
    store.watch("names", all => { for (const k in names) delete names[k]; all.forEach(d => { names[d.key] = String(d.name || ""); }); refresh(); });
    store.watch("diary", all => { days = all; drawLog(); });
    store.watch("sizes", all => { sizes = all; drawRuler(); });
  })();
})();
