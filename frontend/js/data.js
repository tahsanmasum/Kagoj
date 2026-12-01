// SAMPLE DATA for the Round 1 static mockup.
// Every supplier, buyer, number and person below is fictional. Nothing here is the output of real processing.
window.KAGOJ_SAMPLE = {
  bills: [
    { id: "NTP-1184", supplier: "Nodi Trims & Packaging", bin: "004587213-0102", date: "18 Nov 2026", po: "PO-2611-047", total: 174455.0, status: "review", note: "R10 rate above PO · 1 value to confirm", detail: true },
    { id: "SPL/2611/332", supplier: "Shapla Cartons Ltd", bin: "001934566-0201", date: "17 Nov 2026", po: "PO-2611-041", total: 88320.0, status: "approved", note: "All 10 checks passed" },
    { id: "MCH-0915", supplier: "Meghla Chemicals", bin: "002210987-0103", date: "17 Nov 2026", po: "PO-2610-118", total: 241500.0, status: "flagged", note: "R08 same invoice no. received 09 Nov" },
    { id: "AT-7781", supplier: "Arunima Thread House", bin: "003378120-0101", date: "16 Nov 2026", po: "PO-2611-039", total: 56925.0, status: "review", note: "3 values below confidence threshold" },
    { id: "DB-2211", supplier: "Dhaleshwari Buttons", bin: "004012339-0102", date: "16 Nov 2026", po: "PO-2611-036", total: 31280.0, status: "approved", note: "All 10 checks passed" },
    { id: "KL-445", supplier: "Karnaphuli Labels", bin: "002765401-0101", date: "15 Nov 2026", po: "PO-2609-207", total: 19550.0, status: "rejected", note: "R09 PO not in register" },
    { id: "RP-1002", supplier: "Rupali Poly Pack", bin: "—", date: "15 Nov 2026", po: "—", total: null, status: "unread", note: "Photo too blurred to read — re-upload" },
    { id: "PT-339", supplier: "Padma Tapes & Elastic", bin: "003901276-0104", date: "14 Nov 2026", po: "PO-2611-030", total: 67840.0, status: "flagged", note: "R06 VAT ৳10,176 ≠ 15% of subtotal" },
    { id: "SB-8820", supplier: "Surma Bobbins", bin: "001288450-0102", date: "14 Nov 2026", po: "PO-2611-028", total: 45080.0, status: "approved", note: "Approved with exception — rate agreed by phone" },
    { id: "JF-160", supplier: "Jamuna Fasteners", bin: "004450118-0101", date: "13 Nov 2026", po: "PO-2611-025", total: 128900.0, status: "processing", note: "Reading page 2 of 3" },
  ],
  statusLabel: {
    review: ["Needs review", "chip-warn"],
    flagged: ["Flagged", "chip-fail"],
    approved: ["Approved", "chip-pass"],
    rejected: ["Rejected", "chip-dim"],
    unread: ["Couldn't read", "chip-fail"],
    processing: ["Processing", "chip-info"],
  },
};
window.fmtBDT = function (n) {
  if (n == null) return "—";
  // South Asian grouping: 1,74,455.00
  const [i, d] = n.toFixed(2).split(".");
  const last3 = i.slice(-3);
  const rest = i.slice(0, -3);
  const grouped = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3;
  return "৳" + grouped + "." + d;
};
