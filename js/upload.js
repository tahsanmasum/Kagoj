// Upload screen (mockup). Files are checked for type/size in the browser for UX only;
// they are never read, uploaded or stored. The pipeline below is a timed SIMULATION.
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const MAX = 10 * 1024 * 1024;
  const OK_EXT = ["pdf", "jpg", "jpeg", "png"];
  let files = [];

  const drop = $("#drop"), input = $("#file"), list = $("#files");
  const start = $("#start"), clear = $("#clear");

  function sizeText(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }
  function problem(f) {
    const ext = (f.name.split(".").pop() || "").toLowerCase();
    if (!OK_EXT.includes(ext)) return "Not a PDF, JPG or PNG";
    if (f.size > MAX) return "Larger than 10 MB";
    return "";
  }
  function render() {
    list.innerHTML = files.map((f, i) => {
      const p = problem(f);
      const ext = (f.name.split(".").pop() || "?").toUpperCase().slice(0, 4);
      return `<li class="file ${p ? "bad" : ""}"><span class="ft">${ext}</span>
        <div>${escapeHtml(f.name)}<small>${sizeText(f.size)}${p ? ` · <span style="color:var(--fail)">${p}</span>` : " · ready"}</small></div>
        <span class="chip ${p ? "chip-fail" : "chip-pass"}">${p ? "Rejected" : "OK"}</span>
        <button class="x" data-i="${i}" aria-label="Remove ${escapeHtml(f.name)}">✕</button></li>`;
    }).join("");
    list.querySelectorAll(".x").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); files.splice(+b.dataset.i, 1); render(); }));
    const good = files.filter((f) => !problem(f)).length;
    start.disabled = good === 0;
    start.textContent = good > 1 ? `Check ${good} bills` : "Check bills";
    clear.hidden = files.length === 0;
  }
  function add(fl) { files = files.concat(Array.from(fl)); render(); }
  function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  input.addEventListener("change", () => { add(input.files); input.value = ""; });
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("drag"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("drag"); }));
  drop.addEventListener("drop", (e) => add(e.dataTransfer.files));
  clear.addEventListener("click", () => { files = []; render(); resetPipe(); });

  // Simulated pipeline
  const steps = Array.from(document.querySelectorAll("#pipe li"));
  const labels = ["file OK", "OCR · ben+eng", "12 fields · 4 lines", "8 ✓ · 1 ! · 1 ✕", "your turn"];
  function resetPipe() {
    steps.forEach((s) => { s.className = ""; s.querySelector(".t").textContent = ""; });
    $("#openReview").hidden = true;
    $("#runSub").textContent = "Each bill goes through these steps";
  }
  start.addEventListener("click", () => {
    resetPipe();
    start.disabled = true;
    $("#runSub").textContent = "Simulation — sample result for NTP-1184";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = reduce ? 80 : 900;
    steps.forEach((s, i) => {
      setTimeout(() => {
        if (i > 0) { steps[i - 1].className = "done"; steps[i - 1].querySelector(".t").textContent = labels[i - 1]; }
        s.className = i === steps.length - 1 ? "done" : "run";
        if (i === steps.length - 1) {
          s.querySelector(".t").textContent = labels[i];
          $("#openReview").hidden = false;
          start.disabled = false;
          Kagoj.toast("Simulation finished. Open the sample result to see the review screen.");
        }
      }, i * gap + 200);
    });
  });

  // Working: CSV template download (generated in the browser)
  $("#tpl").addEventListener("click", () => {
    const csv = "po_no,supplier_bin,item,qty,unit,rate\nPO-0000-000,0000000000000,Example item,100,pcs,10.00\n";
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "kagoj-po-register-template.csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    Kagoj.toast("Template downloaded: kagoj-po-register-template.csv");
  });
})();
