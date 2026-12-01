# KAGOJ RELEASE 1 — THE PACKAGE (scope lock)

> Release 1 of the full product described in `docs/PRODUCT_ROADMAP.md`. Built Dec 11–20, 2026.

> **Rule of this file:** if a feature is not listed under CORE or STRETCH below, it does not exist in v1.
> Adding anything requires a new entry in `docs/DECISION_LOG.md` *and* removing something of equal size.
> This file exists so the team (and any AI assistant) never invents features that were not agreed.

**Product:** Kagoj (কাগজ, "paper") — a Team REEED product. *Working name.*
**One job:** read, sort and check the paperwork of every office desk, and draft the replies, so people only decide.
**One customer:** a mid-size RMG or manufacturing company in Bangladesh: its accounts, procurement, HR and office desks, and the manager over them.
**Four document types:** supplier bills (Mushak-6.3 or the supplier's own format), tender notices and RFQs, CVs, and letters/notices. Bangla, English or mixed.
**Depth:** the accounts desk is the deepest (10 fixed checks, C4–C10). The other three desks are defined as tightly in C13–C15 and do no more than written there.

Status: **LOCKED 2026-11-28, widened 2026-12-01 to all four desks (D27). Provisional until the team confirms the workflow.**

---

## CORE — must work end-to-end on Demo Day (Dec 21)

| # | Feature | Exact boundary |
|---|---|---|
| C1 | Sign-in & roles | One company. Roles from C16 (manager, accounts, procurement, HR, office, admin); on the accounts desk, uploading and approving can be split between people. Enforced on the backend. Hashed passwords. |
| C2 | PO register import | Upload open purchase orders as **CSV or XLSX** with fixed columns (PO no, supplier BIN, item, qty, unit, rate). No PO OCR. |
| C3 | Bill upload | PDF (digital or scanned), JPG, PNG. Max **10 MB**, max **5 pages**. Type checked by file signature, not extension. |
| C4 | Read the bill | Digital PDF → text layer. Scan/photo → OpenCV clean-up → local OCR (Bangla + English). Per-word confidence kept. |
| C5 | Extract fields | 12 header fields (supplier name, supplier BIN, buyer BIN, invoice no, invoice date, PO ref, subtotal, VAT rate, VAT amount, discount, grand total, currency) + line-item table (description, qty, unit, rate, amount). Each value keeps page + box + confidence. |
| C6 | Normalise | Bangla digits → ASCII (১২৩ → 123), dates → ISO, amounts → decimal, BIN → 13 digits. |
| C7 | Rule engine | The **10 rules** below, each configurable (on/off, tolerance, severity). Every result says: what was checked, what was found, why it failed, what to do. |
| C8 | Review & approve | Original bill beside extracted data, click-to-locate, edit, confirm low-confidence values, approve / reject with comment. A failed rule can only be approved with a written reason. |
| C9 | Audit trail | Every upload, edit (old → new value), approval and rejection: who, when, what. Never overwrite the original file. |
| C10 | Exports | CSV (and XLSX) of approved bills; one-page PDF validation report per bill. Reports mark **machine-extracted** vs **human-verified** values. |
| C11 | **Smart Inbox** | Up to three connected mailboxes (IMAP, checked on a schedule) + uploads. A local open-weight AI model sorts each document into **bill / tender / CV / letter / needs a look**, shows why, and sends it to its desk. A person can correct the sort. |
| C12 | **Reply drafts** | When a bill fails a check, or a letter needs an answer, the local model drafts the reply in Bangla or English. A person edits and presses Send. Nothing is sent automatically. |
| C13 | **Procurement desk** | Tender notice or RFQ → closing date, tender security, eligibility and the list of required documents, shown as a checklist (on file / missing). Up to 3 supplier quotations for the same item side by side. A person marks Assign or Not bidding. No legal eligibility verdicts. |
| C14 | **HR desk** | One opening with written criteria and points. Each CV is scored only against those criteria, with the CV line that earned each point. Name, photo, age, gender, religion, marital status and home district are hidden while scoring. A person shortlists; Kagoj never rejects anyone. |
| C15 | **Office desk** | Letters and notices filed by sender, reference and reply-by date, with a short summary and a reply draft (C12). |
| C17 | **Files (self-organising)** | Every document from mail or upload is filed automatically: desk → type → company or sender → month, renamed `date_company_type_reference`. Its key facts (supplier, BIN, invoice/PO/reference no., amount, dates, deadlines, sender) are stored as searchable fields. Related papers are linked: bill ↔ PO ↔ reply ↔ report, tender ↔ quotations, letter ↔ reply. One search box across everything (fields and the words read from the page, Bangla and English, local SQLite FTS5). Exact duplicate files are kept once. Originals are never changed; nobody makes folders. |
| C16 | **Dashboard and roles** | One dashboard with every desk's waiting count and a cross-desk "late or due soon" list. Roles: manager (all desks), accounts, procurement, HR, office, admin; each person sees only their own desk. |

### The 10 rules (C7)

| ID | Rule | Default |
|---|---|---|
| R01 | Required fields present | supplier name, supplier BIN, invoice no, date, grand total |
| R02 | Supplier BIN format | 13 digits; legacy 9/11-digit → warning |
| R03 | Invoice date sane | valid, not in the future, not older than 90 days |
| R04 | Line maths | qty × rate = line amount (± ৳1) |
| R05 | Subtotal | Σ line amounts = subtotal (± ৳1) |
| R06 | VAT arithmetic | VAT = subtotal × configured rate (default 15%, per-supplier override). *Arithmetic check only — not a legal/tax ruling.* |
| R07 | Grand total | subtotal + VAT − discount = grand total (± ৳1) |
| R08 | Duplicate bill | same supplier BIN + invoice no already in the system |
| R09 | PO exists | PO ref found in the PO register and its supplier BIN matches |
| R10 | Within PO | billed rate ≤ PO rate (+0% default), billed qty ≤ PO open qty |

Any field below the confidence threshold (default 80%) is shown as **Needs confirmation**, whatever the rules say. OCR confidence is not correctness.

---

## STRETCH — only after every CORE item passes its tests

| # | Feature | Why it's here |
|---|---|---|
| S1 | **Supplier memory** — when a reviewer corrects a field, store where it was on that supplier's layout; next bill from that supplier is read with that anchor first | The "gets smarter with every review" story, fully local |
| ~~S2~~ | ~~Document-type classifier~~ | Replaced by C11 Smart Inbox sorting (D13) |
| ~~S3~~ | ~~Dashboard trend chart~~ | Removed to make room for C11–C12 (D13) |

---

## OUT of v1 (do not build, do not mock as working)

Multi-company / SaaS tenancy · ERP or Tally integration · more than three mailboxes · WhatsApp intake · online tender portal (e-GP) submission · interview scheduling or HR records · delivery-challan or GRN matching (3-way match) · amount-in-words parsing · handwriting OCR beyond short fields · cloud LLM of any kind · general-purpose chatbot · automatic email sending · mobile app · payments · NBR portal lookups · legal compliance verdicts.

---

> Note: v1 serves one company in the UI, but the code is **built tenant-ready** (company_id on every table, OCR as background jobs, document types as config packs). That is structure, not a feature — see `docs/SCALING_PLAN.md` rules A1–A7.

## Definition of done for v1
1. A scanned Bangla-English bill and a digital PDF bill both go upload → review → approve → export on a laptop with **no internet**.
2. Every test document ends up filed in the right folder with its facts, linked to its related papers, and is found by searching a supplier name, a PO number and a Bangla word from the page.
3. A test mailbox delivers a bill, a tender, a CV and a letter; each is sorted to the right desk, the tender gets its checklist, the CV gets a criteria score with evidence, and the failed bill and the letter get reply drafts.
4. Every CORE item has at least one automated test.
5. OCR and AI-model numbers in `docs/OCR_EVALUATION.md` are **measured**, never estimated.
