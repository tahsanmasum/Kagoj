// Kagoj landing: the desk scene plays behind the whole page while cards pop in.
// Pure presentation: no data is read, sent or processed.
{
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const NS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  // ---------- theme toggle ----------
  const themeBtn = $("#themeBtn");
  function syncThemeLabel() {
    themeBtn.setAttribute("aria-label", root.getAttribute("data-theme") === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("kagoj-theme", next); } catch (e) { /* storage unavailable: theme lasts for this visit */ }
    syncThemeLabel();
    document.dispatchEvent(new Event("kagoj-theme"));
  });
  syncThemeLabel();

  // ---------- mobile nav ----------
  const burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));

  // ---------- build the scene ----------
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const txt = (attrs, text, parent) => { const t = el("text", attrs, parent); t.textContent = text; return t; };

  // clock ticks
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6, r1 = i % 3 === 0 ? 33 : 37, r2 = 40;
    el("line", { x1: 600 + r1 * Math.sin(a), y1: 110 - r1 * Math.cos(a), x2: 600 + r2 * Math.sin(a), y2: 110 - r2 * Math.cos(a) }, $("#ticks"));
  }

  // paper piles
  const TABS = ["#e0784f", "#6f93c9", "#5fa877", "#d8ad4c"];
  function pile(id, x, baseY, n, w) {
    const g = $(id);
    for (let i = 0; i < n; i++) {
      const s = el("g", { class: "sheet" }, g);
      const dx = (rnd() - 0.5) * 10, rot = ((rnd() - 0.5) * 6).toFixed(1), y = baseY - 9 * (i + 1);
      const tf = `rotate(${rot} ${x + w / 2} ${y + 4})`;
      el("rect", { x: x + dx, y, width: w, height: 8, rx: 1.5, class: "paper", transform: tf }, s);
      if (rnd() > 0.7) el("rect", { x: x + dx + w - 22, y: y - 3, width: 16, height: 5, rx: 1, fill: TABS[i % 4], transform: tf }, s);
    }
  }
  pile("#pileA", 184, 438, 20, 92);
  pile("#pileC", 150, 690, 14, 104);
  pile("#pileD", 1004, 446, 12, 80);

  // spreadsheet on the screen (before)
  const grid = $("#grid");
  const cols = [[332, 70], [402, 118], [520, 82], [602, 86]];
  for (let r = 0; r < 12; r++) {
    cols.forEach(([x, w], c) => {
      const red = (r === 3 && c === 3) || (r === 7 && c === 2) || (r === 9 && c === 3);
      el("rect", { x, y: 272 + r * 15, width: w, height: 15, class: red ? "sc-cell-red" : "sc-cell" }, grid);
      if (c > 0 && rnd() > 0.25) el("rect", { x: x + 6, y: 278 + r * 15, width: 14 + rnd() * (w - 30), height: 3, rx: 1.5, fill: "#5a5b66" }, grid);
    });
  }

  // Kagoj inbox rows on the screen (after)
  const ROWS = [["Bills", "বিল", "#e0784f", 12], ["Tenders", "টেন্ডার", "#6f93c9", 3], ["CVs", "সিভি", "#5fa877", 14], ["Letters", "চিঠি", "#d8ad4c", 2]];
  const rowsG = $("#rows");
  ROWS.forEach(([en, bn, c], i) => {
    const y = 280 + i * 30;
    const g = el("g", { class: "krow" }, rowsG);
    el("rect", { x: 344, y, width: 332, height: 25, rx: 6, class: "kc-row" }, g);
    el("rect", { x: 352, y: y + 7, width: 11, height: 11, rx: 3, fill: c }, g);
    txt({ x: 372, y: y + 17, class: "kc-label" }, en, g);
    txt({ x: 434, y: y + 17, class: "kc-bn" }, bn, g);
    txt({ x: 664, y: y + 17, class: "kc-count", "text-anchor": "end", id: "cnt" + i }, "0", g);
  });

  // envelopes, loose papers, sparks
  for (let i = 0; i < 6; i++) {
    const g = el("g", { class: "mail" }, $("#mails"));
    el("rect", { x: -18, y: -12, width: 36, height: 24, rx: 3, class: "mail-body" }, g);
    el("path", { d: "M-16 -10 0 2 16 -10", class: "mail-flap" }, g);
  }
  for (let i = 0; i < 6; i++) {
    const g = el("g", { class: "flyer" }, $("#flyers"));
    el("rect", { x: -22, y: -15, width: 44, height: 30, rx: 2, class: "paper" }, g);
    el("path", { d: "M-15 -6h26M-15 1h30M-15 8h20", class: "paper-line" }, g);
  }
  for (let i = 0; i < 14; i++) el("circle", { cx: 470, cy: 325, r: 3 + (i % 3), class: "spark" }, $("#sparks"));


  // ---------- time of day: one number drives the clock, the sky, the sun, the lamp and the room light ----------
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  const ramp = (h, keys) => {             // keys: [[hour, value], ...] sorted; numbers or colours
    if (h <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [h1, v1] = keys[i], [h0, v0] = keys[i - 1];
      if (h <= h1) { const t = (h - h0) / (h1 - h0); return typeof v0 === "number" ? v0 + (v1 - v0) * t : mix(v0, v1, t); }
    }
    return keys[keys.length - 1][1];
  };
  const SKY_TOP = [[6, "#f0b49e"], [8, "#9fd0ee"], [12, "#6fb6e8"], [15.5, "#7db8e0"], [17.5, "#eea063"], [18.5, "#c9654f"], [19.5, "#36456f"], [20.5, "#101b38"], [24, "#0c1530"]];
  const SKY_BOT = [[6, "#fde3c8"], [8, "#e6f4fb"], [12, "#d4ecf9"], [15.5, "#eef0d6"], [17.5, "#ffd9a2"], [18.5, "#f2a26f"], [19.5, "#9a6a70"], [20.5, "#2b3f68"], [24, "#22355c"]];
  const clk = { T: 9 };
  const isDark = () => root.getAttribute("data-theme") === "dark";
  const setA = (sel, attr, v) => { const n = $(sel); if (n) n.setAttribute(attr, v); };
  function applyTime() {
    const T = clk.T, h = ((T % 24) + 24) % 24, dark = isDark();
    // clock: minute hand turns once an hour, hour hand once in twelve
    setA("#minHand", "transform", `rotate(${(T % 1) * 360} 600 110)`);
    setA("#hourHand", "transform", `rotate(${(T % 12) * 30} 600 110)`);
    // sky
    let top = ramp(h, SKY_TOP), bot = ramp(h, SKY_BOT);
    if (dark) { top = mix(top, "#4a5566", 0.55); bot = mix(bot, "#6b7686", 0.55); }
    setA("#skyTop", "stop-color", top); setA("#skyBot", "stop-color", bot);
    // sun along an arc from morning to sunset
    const u = Math.min(1, Math.max(0, (h - 6) / 12.8));
    const sx = 950 + u * 180, sy = 300 - Math.sin(u * Math.PI) * 190;
    const sunO = dark ? 0 : Math.min(ramp(h, [[6, 0], [7, 1], [17.8, 1], [18.9, 0]]), 1);
    ["#sun", "#sunHalo"].forEach((id) => { setA(id, "cx", sx); setA(id, "cy", sy); });
    setA("#sun", "opacity", sunO); setA("#sunHalo", "opacity", sunO * 0.35);
    setA("#sun", "fill", ramp(h, [[12, "#fff1b8"], [16.5, "#ffe08a"], [18.4, "#ff9a5c"]]));
    const night = ramp(h, [[18.6, 0], [20, 1], [23.9, 1]]) * (h < 6 ? 0 : 1) + (h < 6 ? 1 : 0);
    setA("#moon", "opacity", night); setA("#stars", "opacity", dark ? night * 0.3 : night);
    setA("#cityLights", "opacity", Math.max(night, dark ? 0.6 : 0));
    setA("#clouds", "opacity", dark ? 0.25 : ramp(h, [[12, 0.92], [18.5, 0.75], [20, 0.25]]));
    setA("#clouds", "transform", `translate(${((T - 9) * 9) % 60} 0)`);
    setA("#overcast", "transform", `translate(${-((T - 9) * 5) % 40} 0)`);
    setA("#overcast", "opacity", dark ? 1 : 0);
    // light: the window in daylight, the lamp at night (and always on in the dark theme)
    setA("#beam", "opacity", dark ? 0 : ramp(h, [[7, 0.12], [11, 0.26], [16, 0.24], [18, 0.12], [18.9, 0]]));
    setA("#beamA", "stop-color", ramp(h, [[14, "#fff2c6"], [17.5, "#ffc98a"]]));
    const lamp = dark ? 1 : ramp(h, [[17.6, 0], [19.2, 1], [23.9, 1]]);
    setA("#lampGlow", "opacity", lamp); setA("#lampOn", "opacity", lamp);
    setA("#nightTint", "opacity", dark ? ramp(h, [[18, 0.16], [20, 0.34]]) : ramp(h, [[16.5, 0], [18.5, 0.16], [20.2, 0.36]]));
  }

  // ---------- reduced motion or no GSAP: finished scene, everything visible ----------
  function staticFinal() {
    root.classList.add("no-motion");
    ["#pileA", "#pileC", "#pileD", "#scrChaos", "#mails", "#flyers", "#sparks"].forEach((s) => $(s).setAttribute("opacity", "0"));
    ["#scrCalm", "#tea", "#herHappy"].forEach((s) => $(s).setAttribute("opacity", "1"));
    $("#herCalm").setAttribute("opacity", "0");
    ROWS.forEach((r, i) => ($("#cnt" + i).textContent = r[3]));
    clk.T = 34.25; applyTime();   // 10:15 the next morning
    document.addEventListener("kagoj-theme", applyTime);
    $("#veilDim").style.opacity = "0.25";
    const nav = $(".nav");
    const solid = () => nav.classList.toggle("solid", window.scrollY > 30);
    window.addEventListener("scroll", solid, { passive: true });
    solid();
  }

  if (!hasGsap || reduce) staticFinal();
  else run();

  function run() {
    gsap.registerPlugin(ScrollTrigger);

    // smooth scrolling, driven by GSAP's ticker
    let lenis = null;
    if (typeof window.Lenis !== "undefined") {
      lenis = new window.Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      const target = id.length > 1 && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.5 });
      else target.scrollIntoView({ behavior: "smooth" });
    });

    const stage = $("#stage"), scene = $("#scene");
    // The camera moves the whole drawing with a CSS transform, so scrolling is handled by the
    // compositor instead of repainting the SVG every frame. The SVG is drawn a little larger
    // than the screen so zooming out never shows an edge.
    let portrait = false, shift = 0, fitExtra = 0, V = {};
    function frame() {
      const W = window.innerWidth, H = window.innerHeight;
      portrait = W / H < 0.9;
      shift = portrait ? 0 : (W > 1700 ? 310 : W > 1300 ? 250 : W > 1000 ? 200 : 130) + fitExtra;
      const vb = portrait ? [300, 40, 700, 600] : [0, 0, 1200, 700];
      const R = portrait ? [0, 58, W, H * 0.46] : [0, 0, W, H];       // where the base view sits on screen
      const k = portrait ? Math.min(R[2] / vb[2], R[3] / vb[3]) : Math.max(R[2] / vb[2], R[3] / vb[3]);
      const ox = R[0] + (R[2] - vb[2] * k) / 2, oy = R[1] + (R[3] - vb[3] * k) / 2;
      const M = Math.round(Math.max(W, H) * 0.2);                       // bleed around the screen
      const bx = -M, by = -M, bw = W + 2 * M, bh = H + 2 * M;
      Object.assign(scene.style, { left: bx + "px", top: by + "px", width: bw + "px", height: bh + "px" });
      scene.setAttribute("viewBox", `${vb[0] + (bx - ox) / k} ${vb[1] + (by - oy) / k} ${bw / k} ${bh / k}`);
      scene.setAttribute("preserveAspectRatio", "none");
      V = { k, ax: ox - bx, ay: oy - by, vx: vb[0], vy: vb[1] };
    }
    frame();

    const cam = { s: 1.06, fx: 610, fy: 360 };
    const applyCam = () => {
      const cx = portrait ? 650 : 600, cy = portrait ? 340 : 350;
      const fx = portrait ? 640 + (cam.fx - 600) * 0.35 : cam.fx - shift;
      const fy = portrait ? cam.fy - 10 : cam.fy;
      const s = portrait ? 1 + (cam.s - 1) * 0.7 : cam.s * 0.9;
      const tx = V.ax * (1 - s) + V.k * (cx - fx * s - V.vx + s * V.vx);
      const ty = V.ay * (1 - s) + V.k * (cy - fy * s - V.vy + s * V.vy);
      scene.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
    };
    applyCam();

    // Keep the desk clear of the headline: measure the widest line of hero text and slide
    // the drawing right until the monitor starts after it (but never push her off screen).
    function fitShift() {
      if (portrait || window.scrollY > 40) return;          // measure only at the top, where the camera rests
      const W = window.innerWidth;
      let right = 0;
      document.querySelectorAll(".hero .ln, .hero-sub").forEach((el) => {
        const r = document.createRange(); r.selectNodeContents(el);
        right = Math.max(right, r.getBoundingClientRect().right);
      });
      const mon = $("#monitor").getBoundingClientRect();
      const her = $("#herCalm").getBoundingClientRect();
      const s = cam.s * 0.9;
      const need = right + 44 - mon.left;                    // px the monitor must move right
      const room = W + 30 - her.right;                       // px she can move before leaving the screen
      const move = Math.min(Math.max(need, 0), Math.max(room, 0));
      if (move > 1) { const d = move / (V.k * s); fitExtra += d; shift += d; applyCam(); }
    }
    function relayout() { if (window.scrollY <= 40) fitExtra = 0; frame(); applyCam(); fitShift(); }
    relayout();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    window.addEventListener("resize", relayout);

    // decode her five drawings up front so a change of mood never waits for an image
    ["calm", "tensed", "angry", "sad", "happy"].forEach((k) => { const i = new Image(); i.src = `assets/story/her-${k}.webp`; if (i.decode) i.decode().catch(() => {}); });

    // ambient loops
    applyTime();
    document.addEventListener("kagoj-theme", applyTime);
    const chaosLoop = gsap.timeline({ paused: true });
    $$(".mail").forEach((m, i) => {
      const y0 = 150 + i * 38;
      chaosLoop.fromTo(m, { x: 1290, y: y0, scale: 1, opacity: 1, rotation: -8 },
        { x: 470, y: 325, scale: 0.25, opacity: 0, rotation: 6, duration: 2.2, ease: "power1.in", repeat: -1 }, i * 0.37);
    });
    $$(".flyer").forEach((f, i) => {
      const y0 = 200 + ((i * 61) % 230);
      chaosLoop.fromTo(f, { x: -80, y: y0, rotation: 0 },
        { x: 1280, y: y0 + (i % 2 ? 50 : -40), rotation: i % 2 ? 300 : -280, duration: 4.4 + (i % 3) * 0.8, ease: "none", repeat: -1 }, i * 0.6);
    });
    // her reaction marks twitch while things go wrong
    chaosLoop.to(["#herTensed", "#herAngry"], { x: 1.4, duration: 0.07, ease: "none", repeat: -1, yoyo: true }, 0)
      .to("#herSad", { y: 2, duration: 1.4, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
    chaosLoop.to("#fxTense path", { y: -3, duration: 0.18, ease: "power1.inOut", repeat: -1, yoyo: true, stagger: 0.06 }, 0)
      .to("#fxAngry", { scale: 1.12, svgOrigin: "836 210", duration: 0.3, ease: "power1.inOut", repeat: -1, yoyo: true }, 0)
      .to("#fxSad", { y: 3, duration: 0.9, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);

    // initial scene state
    const sheets = $$("#pileA .sheet, #pileC .sheet, #pileD .sheet");
    const first = $("#pileA .sheet");
    const rest = sheets.filter((s) => s !== first);
    gsap.set(sheets, { autoAlpha: 0, y: -160 });
    gsap.set(["#mails", "#flyers", "#sparks"], { autoAlpha: 0 });
    gsap.set(".spark", { opacity: 0 });
    gsap.set(".krow", { autoAlpha: 0, x: 18 });
    gsap.set(["#herTensed", "#herAngry", "#herSad", "#herHappy"], { autoAlpha: 0 });

    // the day, as one timeline scrubbed by the story sections (6 moments after the hero)
    const badge = { n: 1 }, counts = { k: 0 };
    // her expression changes in place: one drawing fades into the next with a small lift
    const FACES = { calm: "#herCalm", tensed: "#herTensed", angry: "#herAngry", sad: "#herSad", happy: "#herHappy" };
    const MARKS = { tensed: "#fxTense", angry: "#fxAngry", sad: "#fxSad", happy: "#fxHappy" };
    const mood = (name, at) => {
      Object.keys(FACES).forEach((k) => master.to(FACES[k], { autoAlpha: k === name ? 1 : 0, duration: 0.16, ease: "none" }, at));
      Object.keys(MARKS).forEach((k) => master.to(MARKS[k], { opacity: k === name ? 1 : 0, duration: 0.2 }, at));
      master.fromTo(FACES[name], { scale: 0.975, svgOrigin: "770 448" }, { scale: 1, duration: 0.4, ease: "back.out(2.4)" }, at);
      if (MARKS[name]) master.fromTo(MARKS[name], { scale: 0.4, svgOrigin: "826 206" }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, at + 0.05);
    };
    const master = gsap.timeline({ defaults: { ease: "power3.out" } });
    master.to(cam, { s: 1, fx: 600, fy: 350, duration: 0.9, ease: "power2.inOut", onUpdate: applyCam }, 0)
      // 9:00, one bill
      .to(first, { autoAlpha: 1, y: 0, duration: 0.4, ease: "bounce.out" }, 1.0)
      // the clock: 9:00 to 11:00
      .to(clk, { T: 11, duration: 1.6, ease: "none", onUpdate: applyTime }, 1.7)
      // 11:00, the pile-up
      .to(["#mails", "#flyers"], { autoAlpha: 1, duration: 0.3 }, 2.2)
      .to(rest, { autoAlpha: 1, y: 0, duration: 0.25, ease: "bounce.out", stagger: { amount: 1.6, from: "random" } }, 2.3)
      .to(badge, { n: 47, duration: 1.6, ease: "none", onUpdate: () => ($("#badgeNum").textContent = Math.round(badge.n)) }, 2.3)
      .to(cam, { s: 1.06, fx: 640, fy: 360, duration: 1.8, ease: "sine.inOut", onUpdate: applyCam }, 2.3);
    mood("tensed", 2.6);
    // 6:00 PM, paid twice
    master.to(clk, { T: 18, duration: 1.5, ease: "none", onUpdate: applyTime }, 3.4)
      .fromTo("#alertPaid", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(2)" }, 4.5)
      .to("#redGlow", { opacity: 1, duration: 0.25 }, 4.5)
      .to(cam, { s: 1.0, fx: 600, fy: 350, duration: 1.0, ease: "sine.inOut", onUpdate: applyCam }, 4.3);
    mood("angry", 4.5);
    // 8:00 PM, still at the desk
    master.to(clk, { T: 20, duration: 1.3, ease: "none", onUpdate: applyTime }, 5.1)
      .to("#redGlow", { opacity: 0.3, duration: 0.5 }, 5.8)
      .to(cam, { s: 1.08, fx: 660, fy: 340, duration: 1.1, ease: "sine.inOut", onUpdate: applyCam }, 5.8);
    mood("sad", 5.9);
    // next morning: Kagoj
    master.to(clk, { T: 32.6, duration: 0.3, ease: "power1.in", onUpdate: applyTime }, 6.8)   // the night passes
      .to(clk, { T: 33, duration: 0.25, ease: "none", onUpdate: applyTime }, 7.1)                // 9:00 the next morning
      .to("#redGlow", { opacity: 0, duration: 0.35 }, 7.1)
      .to(["#mails", "#flyers"], { autoAlpha: 0, duration: 0.25 }, 7.15)
      .to(cam, { s: 1.35, fx: 470, fy: 330, duration: 0.5, ease: "power3.inOut", onUpdate: applyCam }, 7.2)
      .to("#flash", { opacity: 0.85, duration: 0.08 }, 7.6).to("#flash", { opacity: 0, duration: 0.25 }, 7.68)
      .to("#scrChaos", { opacity: 0, duration: 0.1 }, 7.62)
      .fromTo("#scrSplash", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 7.62)
      .to("#glow", { opacity: 1, duration: 0.3 }, 7.65)
      .to(sheets, {
        x: (i, t) => { const b = t.getBBox(); return 470 - (b.x + b.width / 2); },
        y: (i, t) => { const b = t.getBBox(); return 325 - (b.y + b.height / 2); },
        scale: 0.1, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "power2.in", stagger: { amount: 0.4, from: "end" },
      }, 7.75)
      .to(".spark", { opacity: 1, duration: 0.01 }, 8.2)
      .to("#sparks", { autoAlpha: 1, duration: 0.01 }, 8.2)
      .to(".spark", {
        x: (i) => Math.cos((i / 14) * Math.PI * 2) * (140 + (i % 4) * 40),
        y: (i) => Math.sin((i / 14) * Math.PI * 2) * (100 + (i % 3) * 30),
        opacity: 0, duration: 0.45, ease: "power2.out",
      }, 8.21)
      .to("#scrSplash", { opacity: 0, duration: 0.15 }, 8.25)
      .to("#scrCalm", { opacity: 1, duration: 0.15 }, 8.25)
      .to(".krow", { autoAlpha: 1, x: 0, duration: 0.25, stagger: 0.07 }, 8.3)
      .to(counts, { k: 1, duration: 0.4, ease: "power1.out", onUpdate: () => ROWS.forEach((r, i) => ($("#cnt" + i).textContent = Math.round(r[3] * counts.k))) }, 8.35)
      .to(cam, { s: 1.0, fx: 600, fy: 350, duration: 0.55, ease: "power3.inOut", onUpdate: applyCam }, 8.35)
      .to("#glow", { opacity: 0.45, duration: 0.5 }, 8.5)
      .fromTo("#tea", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.25, ease: "back.out(2)" }, 8.6);
    mood("happy", 8.45);
    master.to(clk, { T: 34.25, duration: 2.2, ease: "none", onUpdate: applyTime }, 7.6)       // to 10:15
      .to(cam, { s: 1.04, fx: 610, fy: 352, duration: 1.2, ease: "sine.inOut", onUpdate: applyCam }, 9.0)
      .to({}, { duration: 0.3 }, 10.2);

    let chaosOn = null;
    function ambient(p) {
      const chaos = p > 0.21 && p < 0.68;
      if (chaos !== chaosOn) { chaosOn = chaos; chaos ? chaosLoop.play() : chaosLoop.pause(); }
    }
    ScrollTrigger.create({
      trigger: "#story", start: "top top", end: "bottom bottom",
      scrub: 1, animation: master, invalidateOnRefresh: true,
      onUpdate: (self) => ambient(self.progress), onRefreshInit: relayout,
    });
    ambient(0);

    // after the story the scene keeps living behind the content: slow drift, softer veil
    gsap.timeline({
      scrollTrigger: { trigger: "#story", start: "bottom bottom", endTrigger: "body", end: "bottom bottom", scrub: 1.2 },
    })
      .to("#veilDim", { opacity: 0.62, duration: 0.25, ease: "none" }, 0)
      .to(cam, { s: 1.16, fx: 660, fy: 330, duration: 1, ease: "none", onUpdate: applyCam }, 0)
      .to(clk, { T: 36.5, duration: 1, ease: "none", onUpdate: applyTime }, 0);   // the day carries on to lunchtime

    // hero: one entrance on load, then it drifts away as you scroll
    gsap.from(".hero .ln, .hero-tag", { yPercent: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.09, delay: 0.1 });
    gsap.from(".hero-sub, .hero .hero-actions, .scroll-hint", { y: 18, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.4 });
    gsap.to(".hero-copy", { y: -90, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 30%", scrub: true } });

    // the story cards rise in, rest, and lift out
    $$(".moment").forEach((sec, i, all) => {
      const card = $(".mcard", sec), face = $(".m-face", sec);
      const t = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.6 } })
        .fromTo(card, { y: 90, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.32, ease: "power2.out" })
        .to(card, { duration: 0.3 });
      if (face) t.fromTo(face, { scale: 0.7, rotate: -6, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.22, ease: "back.out(2.2)" }, 0.08);
      if (i < all.length - 1) t.to(card, { y: -70, scale: 0.97, autoAlpha: 0, duration: 0.3, ease: "power2.in" });
      else t.to(card, { duration: 0.3 });
    });

    // headings: words rise from under a mask, tied to the scroll
    $$(".split").forEach((h) => {
      h.innerHTML = h.textContent.trim().split(/\s+/).map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
      gsap.fromTo($$(".w > span", h), { yPercent: 110 }, {
        yPercent: 0, ease: "power2.out", stagger: 0.08,
        scrollTrigger: { trigger: h, start: "top 92%", end: "top 64%", scrub: 0.6 },
      });
    });

    // every card rises and tilts into place as you scroll, in a wave across each row
    const rises = $$(".rise");
    rises.forEach((el) => {
      const i = Array.prototype.indexOf.call(el.parentNode.children, el) % 4;
      gsap.fromTo(el, { y: 100, rotateX: 14, scale: 0.94, autoAlpha: 0, transformPerspective: 900, transformOrigin: "50% 100%" }, {
        y: 0, rotateX: 0, scale: 1, autoAlpha: 1, ease: "power2.out",
        scrollTrigger: { trigger: el, start: `top+=${i * 50} bottom`, end: `top+=${i * 50} 72%`, scrub: 0.7 },
      });
    });

    // desks: each card rises in, then sinks back as the next one stacks on top
    const desks = $$(".desk");
    const stacked = () => true;   // same stacking on phones and desktops
    desks.forEach((d, i) => {
      gsap.fromTo(d, { y: 140, rotateX: 10, autoAlpha: 0, transformPerspective: 1200 }, {
        y: 0, rotateX: 0, autoAlpha: 1, ease: "power2.out",
        scrollTrigger: { trigger: d, start: "top bottom", end: "top 60%", scrub: 0.7 },
      });
      const next = desks[i + 1];
      if (next && stacked()) {
        gsap.to(d, {
          scale: 0.93, ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: () => `top ${parseFloat(getComputedStyle(next).top) || 112}px`, scrub: true, invalidateOnRefresh: true },
        });
        gsap.to(d.children, {
          opacity: 0.25, ease: "none",
          scrollTrigger: { trigger: next, start: "top 70%", end: () => `top ${parseFloat(getComputedStyle(next).top) || 112}px`, scrub: true, invalidateOnRefresh: true },
        });
      }
    });

    // page progress and the nav background
    const bar = $("#progressBar"), nav = $(".nav");
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => { bar.style.transform = `scaleX(${self.progress})`; nav.classList.toggle("solid", self.scroll() > 30); },
    });

    ScrollTrigger.refresh();
    document.addEventListener("visibilitychange", () => { document.hidden ? gsap.globalTimeline.pause() : gsap.globalTimeline.resume(); });
  }
}
