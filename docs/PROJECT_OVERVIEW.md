# Project overview — Kagoj (Aethermind 2026, Phase 1)

## 1. Understanding of the project
Category **2.5 Industry & Enterprise Automation**, problem **"Slow paperwork in offices and factories."** The rulebook's own suggested solution is tools that read documents with Bangla and English OCR to speed up buying forms, rule checks and tenders. Constraints that shape everything:
- **Zero money:** no paid AI/OCR APIs, no credit-card tiers, local CPU processing.
- **Competition timing:** before **Dec 11, 12:00 PM** only static frontend + documentation may exist. All backend, database and AI code is written and committed **Dec 11 12:00 PM → Dec 20 11:59 PM**, commits on ≥8 of 10 days, each coder from their own account.
- **Judging:** Round 1 rewards problem fit (30%) and market research (25%) most. Demo Day rewards a **working product (35%)** above everything; AI integration is 15% and must be more than a prompt wrapper.

So the winning shape is: one narrow workflow that works every time, with real local OCR + extraction + rules as the "AI", not a broad platform that half-works.

## 2. Product direction
**Kagoj is one system for the paperwork of every desk: accounts, procurement, HR and office management.** Each role gets its own workspace on the same platform. The accounts desk is described in detail below because its checks are the most exact.

**Kagoj checks supplier bills before they are paid.** An operator drops in a supplier bill (photo, scan or PDF). Kagoj reads it in Bangla and English, pulls the fields and line items, checks the arithmetic, VAT, duplicates and the purchase order, and gives the reviewer a clear verdict with the exact line that's wrong. A human approves every bill. Everything runs on the factory's own computer.

## 3. First customer segment
**Accounts-payable / commercial desks at mid-size RMG and manufacturing factories** (Gazipur, Narayanganj, Savar, Chattogram).
Why this segment:
- They receive a steady stream of supplier bills for trims, accessories, packaging, chemicals and spares — repetitive, numeric, checkable.
- Errors cost real money (over-billing vs PO, duplicate bills, wrong VAT) and are often found only after payment.
- Bills must be cross-checked against POs that usually live in Excel — so a CSV/XLSX PO register is realistic.
- Confidential documents → "nothing leaves your machine" is a selling point, not a limitation.

*Evidence still needed (Round 1, 25% of marks):* interviews with 3–5 AP staff, a count of bills/month per factory, minutes per bill today, and example error cases. Do not put numbers in the deck until they're sourced or measured.

## 4. First document workflow
**Supplier bill → PO check → human approval → export.** Chosen over the alternatives because:

| Workflow | Verdict |
|---|---|
| **Supplier bill vs PO** | ✅ Numeric, rule-checkable, high frequency, clear money value, one document type |
| Purchase requisitions | Internal forms, low pain, little to verify |
| Supplier quotations / comparative statements | Needs multiple documents per decision — too big for 10 days |
| Tender documents | Long, varied, legal language; compliance claims are risky |
| Delivery challan / GRN (3-way match) | Great v2 — adds a second OCR document type |

## 5. Bangladesh specifics used by the rules
- Standard VAT rate is 15%; reduced rates exist, so the rate is **configurable per supplier**.
- VAT tax invoices use form **Mushak-6.3**, carrying name, address and BIN of buyer and seller.
- The current BIN is **13 digits** (since the 2019 VAT Act); older 9-/11-digit numbers are treated as a warning.
Kagoj only does arithmetic and format checks against rules the company configures. It never says a bill is "legally compliant".

## 6. UN SDG alignment
- **Primary: Target 8.2** — higher economic productivity through technological upgrading and innovation. Measurable indicators we will track in pilots: minutes per bill (before vs after), share of bills with an issue caught before payment, bills processed per AP staff per day.
- **Secondary: Target 16.5** — substantially reduce corruption and bribery: duplicate-bill detection, PO-rate enforcement and an audit trail of every approval.

## 7. Business model (hypothesis — to validate)
- **Factory licence**, priced per month by bill volume, installed on the factory's own PC/server (matches the "your data stays with you" promise; no hosting cost for us).
- **Setup fee** for PO-register mapping and supplier-memory training on their first suppliers.
- Later: group licence for multi-factory groups; v2 workflows (challan/GRN 3-way match, tenders) as add-ons.
Unit-economics numbers go in the deck only after interviews give us bill volumes and willingness to pay.

## 8. Can it run with no paid AI APIs? — Yes, with honest limits
- **Digital PDFs:** text layer extraction is near-exact; the hard part is layout, solved with rules + table extraction.
- **Clean scans/photos of printed bills:** Tesseract with Bangla + English data is workable after OpenCV clean-up. Accuracy will be **measured** on Day 3 of the build.
- **Handwritten values, stamps over text, crumpled photos:** will fail sometimes. That's why every low-confidence field goes to a human, and why supplier memory (S1) matters.
- No cloud LLM is needed for this workflow; the fields are structured and the checks are deterministic.

## 9. Major technical risks
| Risk | Impact | Mitigation |
|---|---|---|
| Bangla OCR on low-quality phone photos | Wrong numbers | Preprocessing, confidence threshold, mandatory review, benchmark early (Day 3) |
| Line-item tables on scans | Missing lines | Row clustering by word y-position; fall back to manual line entry in review |
| Supplier layouts vary wildly | Low field recall | Anchor keywords in Bangla + English, supplier memory (S1) |
| 10-day window, small team | Unfinished core | SCOPE.md lock, daily plan in DEVELOPMENT_LOG.md, stretch only after core |
| Free backend hosting is unreliable (sleep, quotas, paid Docker) | Demo fails online | **Demo Day runs on a laptop, offline.** Public link is a bonus, not the plan |
| Rule-breach accusation (pre-built code) | Disqualification | No backend/AI code before Dec 11 12:00; ExamFlow used as notes only |
| PyMuPDF is AGPL-3.0 | Licence obligations | Use pypdfium2 + pdfplumber (permissive) instead, or license the repo AGPL |
