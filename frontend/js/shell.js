// App shell: sidebar, top bar, toasts. Static mockup — no network requests.
(function () {
  "use strict";
  const ICON = {
    dashboard: '<path d="M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    review: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
    rules: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    reports: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 18v-3M12 18v-6M16 18v-4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    tender: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
    letter: '<path d="M4 4h16v12H8l-4 4Z"/><path d="M8 9h8M8 12h5"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  };
  function icon(name, size) {
    const s = size || 18;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name] || ""}</svg>`;
  }

  const GROUPS = [
    { label: "Everyone", items: [
      { id: "dashboard", label: "Dashboard", href: "dashboard.html", icon: "dashboard" },
      { id: "smart", label: "Smart Inbox", href: "smart-inbox.html", icon: "mail", count: 14 },
      { id: "library", label: "Files", href: "library.html", icon: "folder" },
    ] },
    { label: "Accounts", items: [
      { id: "inbox", label: "Bills", href: "inbox.html", icon: "inbox", count: 12 },
      { id: "upload", label: "Upload", href: "upload.html", icon: "upload" },
      { id: "review", label: "Review", href: "review.html", icon: "review" },
      { id: "rules", label: "Checks", href: "rules.html", icon: "rules" },
      { id: "reports", label: "Reports", href: "reports.html", icon: "reports" },
    ] },
    { label: "Procurement", items: [
      { id: "tenders", label: "Tenders", href: "tenders.html", icon: "tender", count: 3 },
    ] },
    { label: "HR", items: [
      { id: "hr", label: "CVs", href: "hr.html", icon: "users", count: 14 },
    ] },
    { label: "Office", items: [
      { id: "office", label: "Letters", href: "office.html", icon: "letter", count: 2 },
    ] },
    { label: "Admin", items: [
      { id: "admin", label: "Settings", href: "admin.html", icon: "settings" },
    ] },
  ];

  // demo roles: who is signed in decides which desks are shown first (sample people)
  const ROLES = {
    manager: { name: "Rahima Akter", short: "RA", role: "Office manager" },
    accounts: { name: "Tanvir Hasan", short: "TH", role: "Accounts" },
    procurement: { name: "Nusrat Jahan", short: "NJ", role: "Procurement" },
    hr: { name: "Farhan Kabir", short: "FK", role: "HR" },
    office: { name: "Mitu Rani Das", short: "MD", role: "Office" },
    admin: { name: "IT admin", short: "IT", role: "Admin" },
  };
  let who = "manager";
  try { who = localStorage.getItem("kagoj-role") || "manager"; } catch (e) { /* storage unavailable */ }
  const me = ROLES[who] || ROLES.manager;

  const body = document.body;
  const page = body.dataset.page;
  const main = document.querySelector(".main");
  if (!main) return;

  const side = document.createElement("aside");
  side.className = "side";
  side.setAttribute("aria-label", "Main navigation");
  side.innerHTML = `
    <a class="side-brand" href="../index.html"><img src="../assets/logo-mark.svg" alt="" width="26" height="26"><b>Kagoj</b><small class="bn">কাগজ</small></a>
    ${GROUPS.map((g) => `<div class="side-label">${g.label}</div>
    <nav class="side-nav" aria-label="${g.label}">
      ${g.items.map((n) => `<a class="side-link" href="${n.href}" ${n.id === page ? 'aria-current="page"' : ""}>${icon(n.icon)}<span>${n.label}</span>${n.count ? `<span class="count">${n.count}</span>` : ""}</a>`).join("")}
    </nav>`).join("")}
    <div class="side-foot">
      <div class="side-user"><span class="avatar">${me.short}</span><div>${me.name}<small>${me.role} · Demo Knit Composite</small></div></div>
      <a class="side-link" href="login.html" style="height:34px;padding:0 4px">${icon("logout", 16)}<span>Sign out</span></a>
    </div>`;
  body.insertBefore(side, main);

  const scrim = document.createElement("div");
  scrim.className = "scrim";
  body.appendChild(scrim);

  const top = document.createElement("header");
  top.className = "topbar";
  top.innerHTML = `
    <button class="menu-btn" aria-label="Open navigation">${icon("menu", 20)}</button>
    <div><h1>${body.dataset.title || ""}</h1>${body.dataset.crumb ? `<div class="crumb">${body.dataset.crumb}</div>` : ""}</div>
    <span class="mock-pill" title="This is the Round 1 static mockup. Nothing is uploaded, stored or processed.">Mockup<span class="long">&nbsp;· sample data · nothing is processed</span></span>
    <button class="theme-toggle" type="button"><span class="i-sun">${icon("sun", 17)}</span><span class="i-moon">${icon("moon", 17)}</span></button>`;
  main.insertBefore(top, main.firstChild);

  const themeBtn = top.querySelector(".theme-toggle");
  const rootEl = document.documentElement;
  function themeLabel() { themeBtn.setAttribute("aria-label", rootEl.getAttribute("data-theme") === "light" ? "Switch to dark theme" : "Switch to light theme"); }
  themeBtn.addEventListener("click", () => {
    const next = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    rootEl.setAttribute("data-theme", next);
    try { localStorage.setItem("kagoj-theme", next); } catch (e) { /* storage unavailable */ }
    themeLabel();
  });
  themeLabel();

  const menuBtn = top.querySelector(".menu-btn");
  menuBtn.addEventListener("click", () => body.classList.add("nav-open"));
  scrim.addEventListener("click", () => body.classList.remove("nav-open"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") body.classList.remove("nav-open"); });

  // Toasts
  const host = document.createElement("div");
  host.className = "toast-host";
  host.setAttribute("role", "status");
  host.setAttribute("aria-live", "polite");
  body.appendChild(host);
  function toast(msg, ms) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(() => { t.classList.add("out"); t.addEventListener("animationend", () => t.remove(), { once: true }); }, ms || 3600);
  }

  // Any element marked data-v1 explains it arrives in the build window
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-v1]");
    if (!el) return;
    e.preventDefault();
    toast(el.dataset.v1 || "This arrives in the v1 build (Dec 11–20). The Round 1 mockup has no backend.");
  });

  // Cards rise into place as they come into view; above-the-fold ones in a short stagger.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    const items = main.querySelectorAll(".content > .card, .content .grid > .card, .content .card, .stat, .desk-tile, .desk-link-card, .rel-note");
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      entries.forEach((en) => {
        if (!en.isIntersecting || seen.has(en.target)) return;
        seen.add(en.target);
        en.target.style.setProperty("--d", (n++ * 55) + "ms");
        en.target.classList.add("in");
        io.unobserve(en.target);
        setTimeout(() => en.target.classList.remove("rise", "in"), 900 + n * 55);   // hand hover effects back
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    items.forEach((el) => { if (!el.closest(".rise-done")) { el.classList.add("rise"); io.observe(el); } });
    main.querySelector(".content")?.classList.remove("page-enter");
  }

  window.Kagoj = { icon, toast, role: who };
})();
