// Review screen (mockup). Shows pre-written SAMPLE results for one fictional bill.
// No OCR, extraction or rule logic runs here — that is built in the v1 window (Dec 11–20).
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  // ---------- SAMPLE RESULTS ----------
  const FIELDS = [
    { key: "supplier_name", label: "Supplier", value: "Nodi Trims & Packaging", raw: "নদী ট্রিমস অ্যান্ড প্যাকেজিং", conf: 96 },
    { key: "supplier_bin", label: "Supplier BIN", value: "0045872130102", raw: "004587213-0102", conf: 99 },
    { key: "buyer_bin", label: "Buyer BIN", value: "0011223340101", raw: "001122334-0101", conf: 98 },
    { key: "invoice_no", label: "Invoice no", value: "NTP-1184", conf: 98 },
    { key: "invoice_date", label: "Invoice date", value: "2026-11-18", raw: "১৮/১১/২০২৬", conf: 95 },
    { key: "po_ref", label: "PO ref", value: "PO-2611-047", raw: "handwritten", conf: 61, confirm: true },
    { key: "subtotal", label: "Subtotal", value: "151700.00", raw: "1,51,700.00", conf: 97 },
    { key: "vat_rate", label: "VAT rate", value: "15%", conf: 99 },
    { key: "vat_amount", label: "VAT amount", value: "22755.00", raw: "22,755.00", conf: 97 },
    { key: "discount", label: "Discount", value: "0.00", conf: 90 },
    { key: "grand_total", label: "Grand total", value: "174455.00", raw: "১,৭৪,৪৫৫.০০", conf: 97 },
    { key: "currency", label: "Currency", value: "BDT", conf: 99 },
  ];
  const LINES = [
    { n: 1, item: "Poly bag 12×16", qty: "10,000", poQty: "10,000", rate: "2.50", poRate: "2.50", amt: "25,000.00", ok: true },
    { n: 2, item: "Carton 5-ply 60×40×40", qty: "800", poQty: "800", rate: "92.00", poRate: "88.00", amt: "73,600.00", ok: false },
    { n: 3, item: "Hang tag, printed", qty: "12,000", poQty: "12,000", rate: "1.80", poRate: "1.80", amt: "21,600.00", ok: true },
    { n: 4, item: "Sewing thread 40/2", qty: "150", poQty: "200", rate: "210.00", poRate: "210.00", amt: "31,500.00", ok: true },
  ];
  const CHECKS = [
    { id: "R01", name: "Required fields present", s: "pass", checked: "Supplier name, supplier BIN, invoice no, date, grand total", found: "All 5 present", locate: "supplier_bin" },
    { id: "R02", name: "Supplier BIN format", s: "pass", checked: "BIN has 13 digits", found: "0045872130102 — 13 digits", locate: "supplier_bin" },
    { id: "R03", name: "Invoice date sane", s: "pass", checked: "Valid date, not in the future, within 90 days", found: "18 Nov 2026 — 10 days ago", locate: "invoice_date" },
    { id: "R04", name: "Line maths", s: "pass", checked: "qty × rate = amount on every line (± ৳1)", found: "4 of 4 lines correct", locateLine: 2 },
    { id: "R05", name: "Subtotal", s: "pass", checked: "Sum of line amounts = subtotal (± ৳1)", found: "৳1,51,700.00 = ৳1,51,700.00", locate: "subtotal" },
    { id: "R06", name: "VAT arithmetic", s: "pass", checked: "VAT = subtotal × 15% (company setting for this supplier)", found: "৳22,755.00 = ৳22,755.00", locate: "vat_amount", note: "Arithmetic check only — not a tax ruling." },
    { id: "R07", name: "Grand total", s: "pass", checked: "Subtotal + VAT − discount = grand total (± ৳1)", found: "৳1,51,700 + ৳22,755 − ৳0 = ৳1,74,455.00", locate: "grand_total" },
    { id: "R08", name: "Duplicate bill", s: "pass", checked: "No earlier bill with this supplier BIN + invoice no", found: "None found", locate: "invoice_no" },
    { id: "R09", name: "PO exists", s: "warn", checked: "PO ref is in the PO register and its supplier BIN matches", found: "PO-2611-047 found, supplier matches — but the PO ref was read at 61% confidence (handwritten)", why: "A misread PO number would check the bill against the wrong order.", action: "Confirm the PO number on the paper in the Fields tab.", locate: "po_ref" },
    { id: "R10", name: "Within PO", s: "fail", checked: "Billed rate ≤ PO rate and billed qty ≤ PO open qty, per line", found: "Line 2 Carton 5-ply: billed ৳92.00, PO rate ৳88.00 (+4.5%)", why: "Over the agreed price by ৳3,200.00 on 800 cartons, ৳3,680.00 including VAT.", action: "Ask the supplier for a corrected bill, or approve with an exception and record who agreed the new rate.", locateLine: 2 },
  ];

  const state = { poConfirmed: false, decided: null, edits: 0 };

  // ---------- LOCATOR ----------
  const paper = $("#paper");
  const loc = $("#locator");
  const locTag = $("#locatorTag");
  function offsetWithin(el, anc) {
    let x = 0, y = 0, n = el;
    while (n && n !== anc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }
  function locate(target, label, tone) {
    if (!target) return;
    const r = offsetWithin(target, paper);
    const pad = 5;
    loc.style.left = r.x - pad + "px";
    loc.style.top = r.y - pad + "px";
    loc.style.width = r.w + pad * 2 + "px";
    loc.style.height = r.h + pad * 2 + "px";
    loc.className = "locator on" + (tone ? " " + tone : "");
    locTag.textContent = label;
    const viewer = $(".viewer");
    const vr = viewer.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    if (tr.top < vr.top + 60 || tr.bottom > vr.bottom - 20) {
      viewer.scrollBy({ top: tr.top - vr.top - vr.height / 3, behavior: "smooth" });
    }
  }
  function locateField(key) {
    const f = FIELDS.find((x) => x.key === key);
    const tone = f && f.confirm && !state.poConfirmed ? "warn" : "";
    locate(paper.querySelector(`[data-field="${key}"]`), f ? `${f.label} · ${f.conf}%` : key, tone);
  }
  function locateLine(n) {
    const l = LINES[n - 1];
    locate(paper.querySelector(`[data-line="${n}"]`), `Line ${n}` + (l.ok ? "" : " · above PO rate"), l.ok ? "" : "fail");
  }

  // ---------- TABS ----------
  const tabs = $$(".tab");
  const ink = $("#ink");
  function moveInk(tab) {
    ink.style.width = tab.offsetWidth + "px";
    ink.style.transform = `translateX(${tab.offsetLeft}px)`;
  }
  function selectTab(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    moveInk(tab);
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        next.focus(); selectTab(next);
      }
    });
  });

  // ---------- RENDER CHECKS ----------
  const chipFor = { pass: ["Passed", "chip-pass"], warn: ["Confirm", "chip-warn"], fail: ["Failed", "chip-fail"] };
  function renderChecks() {
    const order = { fail: 0, warn: 1, pass: 2 };
    const list = CHECKS.slice().sort((a, b) => order[a.s] - order[b.s]);
    $("#p-checks").innerHTML = list.map((c) => {
      const [lab, cls] = chipFor[c.s];
      return `<details class="chk is-${c.s}" data-id="${c.id}" ${c.s !== "pass" ? "open" : ""}>
        <summary><span class="rid">${c.id}</span><span class="nm">${c.name}</span><span class="chip ${cls}">${lab}</span></summary>
        <dl class="body">
          <div><dt>Checked</dt><dd>${c.checked}</dd></div>
          <div><dt>Found</dt><dd>${c.found}</dd></div>
          ${c.why ? `<div><dt>Why</dt><dd>${c.why}</dd></div>` : ""}
          ${c.action ? `<div><dt>Do</dt><dd class="act">${c.action}</dd></div>` : ""}
          ${c.note ? `<div><dt>Note</dt><dd>${c.note}</dd></div>` : ""}
        </dl></details>`;
    }).join("");
    $$("#p-checks .chk").forEach((d) => {
      const c = CHECKS.find((x) => x.id === d.dataset.id);
      d.addEventListener("toggle", () => {
        if (!d.open) return;
        if (c.locateLine) locateLine(c.locateLine); else if (c.locate) locateField(c.locate);
      });
      d.querySelector("summary").addEventListener("mouseenter", () => {
        if (c.locateLine) locateLine(c.locateLine); else if (c.locate) locateField(c.locate);
      });
    });
  }

  // ---------- RENDER FIELDS ----------
  function confClass(c) { return c >= 90 ? "hi" : c >= 80 ? "me" : "lo"; }
  function renderFields() {
    $("#fields").innerHTML = FIELDS.map((f) => `
      <div class="fld" data-key="${f.key}">
        <label for="f-${f.key}">${f.label}</label>
        <input id="f-${f.key}" value="${f.value}" data-orig="${f.value}" spellcheck="false">
        <span class="meta"><span class="conf ${confClass(f.conf)}" title="OCR confidence — not a guarantee of correctness">${f.conf}%</span></span>
        ${f.raw ? `<div class="fld-raw">on bill: <span class="${/[ঀ-৿]/.test(f.raw) ? "bn" : ""}">${f.raw}</span></div>` : ""}
        ${f.confirm ? `<div class="confirm-row" id="confirmRow"><span>Low confidence on a handwritten value. Check the paper and confirm.</span><button class="btn btn-quiet btn-sm" id="btnConfirm">Confirm value</button></div>` : ""}
      </div>`).join("");
    $$("#fields .fld").forEach((row) => {
      const key = row.dataset.key;
      const input = row.querySelector("input");
      row.addEventListener("mouseenter", () => locateField(key));
      input.addEventListener("focus", () => { $$("#fields .fld").forEach((r) => r.classList.toggle("active", r === row)); locateField(key); });
      input.addEventListener("change", () => {
        const f = FIELDS.find((x) => x.key === key);
        if (input.value === input.dataset.orig) return;
        addHistory(`You changed <b>${f.label}</b>: <span class="mono">${input.dataset.orig}</span> → <span class="mono">${escapeHtml(input.value)}</span>`, "Reviewer · marked human-verified");
        input.dataset.orig = input.value;
        state.edits++;
        Kagoj.toast("Edit recorded. In v1 the server re-runs all 10 checks after every edit.");
      });
    });
    const bc = $("#btnConfirm");
    if (bc) bc.addEventListener("click", confirmPO);
  }
  function confirmPO() {
    if (state.poConfirmed) return;
    state.poConfirmed = true;
    const row = $("#confirmRow");
    row.style.background = "var(--pass-soft)";
    row.style.borderColor = "rgba(61,220,151,.3)";
    row.style.color = "var(--pass)";
    row.innerHTML = "<span>Confirmed by you — PO-2611-047 matches the paper.</span>";
    const c = CHECKS.find((x) => x.id === "R09");
    c.s = "pass";
    c.found = "PO-2611-047 found, supplier BIN matches · PO ref confirmed by reviewer";
    delete c.why; delete c.action;
    renderChecks();
    updateVerdict();
    addHistory("You confirmed <b>PO ref</b> <span class='mono'>PO-2611-047</span>", "Reviewer · R09 now passes");
    Kagoj.toast("PO reference confirmed. R09 passes.");
  }

  // ---------- RENDER LINES ----------
  function renderLines() {
    $("#lines").innerHTML = LINES.map((l) => `
      <tr class="${l.ok ? "" : "bad"}" data-n="${l.n}" tabindex="0">
        <td class="mono">${l.n}</td><td>${l.item}</td>
        <td class="num">${l.qty} / ${l.poQty}</td>
        <td class="num">${l.ok ? l.rate : `<b style="color:var(--fail)">${l.rate}</b>`} / ${l.poRate}</td>
        <td class="num">${l.amt}</td>
        <td>${l.ok ? '<span class="chip chip-pass">OK</span>' : '<span class="chip chip-fail">Above PO</span>'}</td>
      </tr>`).join("");
    $$("#lines tr").forEach((tr) => {
      const go = () => locateLine(+tr.dataset.n);
      tr.addEventListener("mouseenter", go);
      tr.addEventListener("click", go);
      tr.addEventListener("focus", go);
    });
  }

  // ---------- VERDICT / HISTORY ----------
  function updateVerdict() {
    const fails = CHECKS.filter((c) => c.s === "fail").length;
    const warns = CHECKS.filter((c) => c.s === "warn").length;
    const passes = CHECKS.length - fails - warns;
    const box = $("#verdict");
    if (state.decided === "approved") {
      box.className = "verdict-box ok";
      $("#verdictTitle").textContent = "Approved with exception.";
      $("#verdictText").textContent = "Your reason is in the audit trail. This bill will appear in the next export as human-verified.";
      return;
    }
    if (state.decided === "rejected") {
      box.className = "verdict-box rej";
      $("#verdictTitle").textContent = "Rejected.";
      $("#verdictText").textContent = "The operator will be asked to get a corrected bill from the supplier.";
      return;
    }
    $("#verdictText").textContent = `${passes} checks passed · ${fails} failed` + (warns ? ` · ${warns} value needs your confirmation` : "");
    $("#nFail").textContent = fails ? `${fails} failed` : "OK";
  }
  function addHistory(html, small) {
    const li = document.createElement("li");
    li.className = "me new";
    li.innerHTML = `${html}<small>${small} · just now</small>`;
    $("#timeline").appendChild(li);
  }
  function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  // ---------- DECISIONS ----------
  const dlg = $("#dlg");
  const reason = $("#dlgReason");
  const ok = $("#dlgOk");
  let mode = "approve";
  reason.addEventListener("input", () => { ok.disabled = reason.value.trim().length < 10; });
  function openDialog(m) {
    mode = m;
    reason.value = "";
    ok.disabled = true;
    if (m === "approve") {
      $("#dlgTitle").textContent = "Approve with exception";
      $("#dlgText").textContent = "R10 failed: line 2 is billed at ৳92.00 against a PO rate of ৳88.00. Approving records your reason in the audit trail.";
      reason.placeholder = "e.g. New carton rate agreed by purchase manager on 15 Nov, PO amendment to follow";
      ok.textContent = "Approve with exception";
      ok.className = "btn btn-primary";
    } else {
      $("#dlgTitle").textContent = "Reject this bill";
      $("#dlgText").textContent = "Tell the operator what the supplier needs to fix. Your reason goes into the audit trail.";
      reason.placeholder = "e.g. Carton rate must be ৳88.00 as per PO-2611-047 — request corrected bill";
      ok.textContent = "Reject bill";
      ok.className = "btn btn-danger";
    }
    dlg.showModal();
    reason.focus();
  }
  dlg.addEventListener("close", () => {
    if (dlg.returnValue !== "ok") return;
    const why = escapeHtml(reason.value.trim());
    state.decided = mode === "approve" ? "approved" : "rejected";
    const chip = $("#statusChip");
    chip.className = "chip " + (mode === "approve" ? "chip-pass" : "chip-dim");
    chip.textContent = mode === "approve" ? "Approved · exception" : "Rejected";
    addHistory(mode === "approve" ? `You <b>approved with exception</b>: “${why}”` : `You <b>rejected</b> the bill: “${why}”`, "Reviewer");
    updateVerdict();
    $("#btnApprove").disabled = true;
    $("#btnReject").disabled = true;
    selectTab($("#t-hist"));
    Kagoj.toast(mode === "approve" ? "Approved (mockup — not saved)." : "Rejected (mockup — not saved).");
  });
  $("#btnApprove").addEventListener("click", () => {
    if (!state.poConfirmed) {
      selectTab($("#t-fields"));
      locateField("po_ref");
      $("#confirmRow").animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300, easing: "ease-out" });
      Kagoj.toast("Confirm the low-confidence PO reference before approving.");
      return;
    }
    openDialog("approve");
  });
  $("#btnReject").addEventListener("click", () => openDialog("reject"));

  // ---------- REPLY DRAFT (sample text; no AI runs in the mockup) ----------
  const REPLY = {
    en: "Dear Nodi Trims & Packaging team,\n\nThank you for bill NTP-1184 dated 18 Nov 2026.\n\nLine 2 (Carton 5-ply, 60×40×40, 800 pcs) is billed at ৳92.00 per piece. Our purchase order PO-2611-047 agrees a rate of ৳88.00. The difference is ৳3,200.00, or ৳3,680.00 including VAT.\n\nPlease send a corrected bill at the PO rate, or a copy of any written rate change we agreed. We will process payment as soon as we receive it.\n\nBest regards,\nRahima Akter\nAccounts, Demo Knit Composite Ltd",
    bn: "প্রিয় নদী ট্রিমস অ্যান্ড প্যাকেজিং,\n\n১৮ নভেম্বর ২০২৬ তারিখের বিল NTP-1184 পেয়েছি, ধন্যবাদ।\n\nবিলের ২ নম্বর লাইনে (কার্টন ৫-প্লাই, ৮০০ পিস) প্রতি পিস ৳৯২.০০ ধরা হয়েছে, কিন্তু আমাদের পারচেজ অর্ডার PO-2611-047 অনুযায়ী দর ৳৮৮.০০। পার্থক্য ৳৩,২০০.০০ (ভ্যাটসহ ৳৩,৬৮০.০০)।\n\nঅনুগ্রহ করে PO দরে সংশোধিত বিল পাঠান, অথবা দর পরিবর্তনের লিখিত সম্মতির কপি দিন। পাওয়ার পর আমরা পেমেন্ট প্রক্রিয়া করব।\n\nধন্যবাদান্তে,\nরহিমা আক্তার\nহিসাব বিভাগ, ডেমো নিট কম্পোজিট লিমিটেড",
  };
  const replyDlg = $("#replyDlg"), replyBody = $("#replyBody");
  let replyLang = "en";
  function setReply(l) {
    replyLang = l;
    replyBody.value = REPLY[l];
    replyBody.classList.toggle("bn", l === "bn");
    $$("#replyDlg .lang-seg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.l === l)));
  }
  $$("#replyDlg .lang-seg button").forEach((b) => b.addEventListener("click", () => setReply(b.dataset.l)));
  $("#btnReply").addEventListener("click", () => { setReply(replyLang); replyDlg.showModal(); replyBody.scrollTop = 0; replyBody.setSelectionRange(0, 0); replyBody.focus({ preventScroll: true }); });
  $("#replyClose").addEventListener("click", () => replyDlg.close());
  $("#replySend").addEventListener("click", () => {
    replyDlg.close();
    addHistory("You prepared a reply to <b>Nodi Trims &amp; Packaging</b> about line 2", "Reviewer · not sent (mockup)");
    Kagoj.toast("Sending arrives in the v1 build. Nothing is sent from the mockup.");
  });
  $("#replyCopy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(replyBody.value); Kagoj.toast("Draft copied."); }
    catch (e) { replyBody.select(); Kagoj.toast("Text selected — press Ctrl+C / Cmd+C to copy."); }
  });

  // ---------- ZOOM ----------
  let zoom = 1;
  function setZoom(z) {
    zoom = Math.min(1.6, Math.max(0.5, Math.round(z * 100) / 100));
    $("#paperScale").style.zoom = zoom;
    $("#zoomVal").textContent = Math.round(zoom * 100) + "%";
  }
  $("#zoomIn").addEventListener("click", () => setZoom(zoom + 0.1));
  $("#zoomOut").addEventListener("click", () => setZoom(zoom - 0.1));
  function fit() {
    const wrap = $(".paper-wrap");
    const cs = getComputedStyle(wrap);
    const avail = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    setZoom(avail < 640 ? Math.floor((avail / 640) * 100) / 100 : 1);
  }

  // ---------- INIT ----------
  renderChecks();
  renderFields();
  renderLines();
  updateVerdict();
  fit();
  requestAnimationFrame(() => moveInk($("#t-checks")));
  const start = () => setTimeout(() => locateLine(2), 450);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { moveInk(tabs.find((t) => t.getAttribute("aria-selected") === "true")); start(); });
  else start();
  window.addEventListener("resize", () => moveInk(tabs.find((t) => t.getAttribute("aria-selected") === "true")));
})();
