# Kagoj — full product roadmap

**Kagoj is a local, free, AI-assisted back office for Bangladeshi factories and offices.**
It collects documents from email and uploads, reads them in Bangla and English, sorts and files them, and does the routine work of each office role: the accountant, the procurement officer, HR and the office admin. A person approves every decision.

Every release is the real product, not a demo. Release 1 is what can be built properly in the competition window. Everything after it extends the same codebase (see `SCALING_PLAN.md` rules A1–A7).

## Non-negotiables for every release
- **৳0 to run.** Open-source software, open-weight AI models run locally, no paid APIs, no credit cards.
- **Documents never leave the building.** No cloud AI, no cloud OCR.
- **AI writes, a person decides.** Kagoj drafts, sorts, scores and flags. People send, approve, reject and hire.
- **Numbers are checked by rules, not by the AI model.** Amounts, VAT, quantities and dates go through OCR + deterministic rules.
- **Every action is in the audit trail.**

---

## The full product: 8 modules

| # | Module | What it does | Free technology |
|---|---|---|---|
| M1 | **Intake** | Manual upload; connected email inboxes checked on a schedule; attachments pulled in | IMAP/SMTP (Gmail app password, any company mail server) |
| M2 | **Reader** | Text layer for digital files; OpenCV clean-up + OCR for scans and photos | pypdfium2, pdfplumber, OpenCV, Tesseract (ben+eng) |
| M3 | **Organizer** | Sorts every document (bill, tender, quotation, resume, letter, other); files by sender, date, type; finds duplicates; full-text search in Bangla and English | Local AI model + rules; SQLite FTS5 search |
| M4 | **Role workspaces** | Each role sees its own queue and tools (below) | Document packs (config) |
| M5 | **Assistant** | Summarises documents, drafts reply emails and letters, answers questions about the company's own documents with links to the source | Local open-weight LLM via Ollama or llama.cpp; local embedding model |
| M6 | **Review & approval** | Side-by-side original and extracted data, edit, confirm, approve or reject with reason | — |
| M7 | **Reports & audit** | CSV/Excel/PDF exports, audit trail, per-role reports | openpyxl, ReportLab |
| M8 | **Admin** | Users, roles, rules, email accounts, licences, backups, updates | Signed licence file, Alembic migrations |

## Role workspaces (M4)

| Role | Kagoj does | Person does |
|---|---|---|
| **Accountant** | Reads supplier bills, checks maths, VAT, duplicates and the PO; later 3-way match with delivery challan/GRN; drafts "please send a corrected bill" emails | Confirms uncertain values, approves payment, sends the email |
| **Procurement officer** | Pulls tender notices and documents from email; extracts deadline, security amount, eligibility, required documents; builds a submission checklist; compares supplier quotations into a comparative statement | Decides whether to bid, picks the supplier |
| **HR manager** | Reads resumes (PDF/Word/photo); extracts education, experience and skills; scores each against criteria **HR writes**; shows the reason for every score; drafts interview-invite and regret emails | Sets criteria, shortlists, interviews, hires |
| **Office admin** | Sorts incoming letters and notices; drafts replies, circulars and office letters in Bangla or English; tracks what's waiting for an answer | Edits and sends |
| **Manager** | One dashboard across roles: what's waiting, what's overdue, what was flagged | Decides on exceptions |

### Fairness rules for HR (built in, not optional)
- Name, photo, age, gender, religion, marital status and home district are **hidden while scoring**.
- Scores come only from the criteria HR wrote, each with a visible reason.
- Kagoj **never rejects a candidate automatically.** It sorts; a person decides.
- Candidates' data is deleted after the retention period the company sets.

### Email rules (built in)
- Kagoj **reads** connected inboxes and **drafts** replies. It never sends without a person pressing Send.
- Email passwords are stored encrypted on the company's machine, never in logs.
- Only mail matching the company's filters is pulled in (for example: has an attachment, from known suppliers, subject contains "tender").

---

## Releases

| Release | When | Ships | Main proof |
|---|---|---|---|
| **R1 — Every desk** | Dec 11–20, 2026 (competition build); Demo Day Dec 21 | Smart Inbox (up to 3 mailboxes + uploads) sorting to four desks; accounts: bill vs PO with 10 checks (C1–C10); procurement: tender checklist and quotation comparison (C13); HR: criteria scoring with hidden personal details (C14); office: letters and reply drafts (C15); all-desk dashboard and roles (C16); every document filed, linked and searchable by itself (C17) | Works offline on a laptop, end to end |
| **R2 — Depth** | Jan–Feb 2027 | First pilot installs; interview-invite/regret drafts; "waiting for reply" tracker | A real office runs a week of paperwork in Kagoj |
| **R3 — More checks** | Mar–Apr 2027 | 3-way match (challan/GRN) for accounts; comparative statement export for procurement; retention settings for HR | Pilot desks use it daily |
| **R4 — Assistant** | May–Jun 2027 | Ask questions about the company's documents and get answers with sources, on the local model | Answers checked against the source page |
| **R5 — Kagoj Server** | H2 2027 | Factory groups: PostgreSQL, several OCR/AI workers, many factories in one install | One group install |
| **R6 — Kagoj Cloud** | 2028, only if licence revenue pays for hosting | Hosted for small offices and suppliers | Hosting cost covered |

Dates are targets for a student team. Each release starts only when the previous one works in a real office.

---

## The local AI model (M3, M5)

- **Where it comes from:** a free download of an open-weight model from Hugging Face. No account payment, no API.
- **Where it runs:** on the same computer as Kagoj, through Ollama or llama.cpp (both free and open source).
- **What it does:** sorting documents, summarising, drafting emails and letters, extracting fields from free-form text (tenders, resumes), answering questions about stored documents.
- **What it never does:** calculating or approving money, making hiring decisions, sending email.
- **How it's chosen:** benchmarked on Dec 13 alongside OCR on our own test documents — sorting accuracy, Bangla draft quality, seconds per document, RAM. It must have an open licence that allows commercial use.
- **Hardware:** model size is picked to fit the target machine's RAM. Smaller machines get a smaller model; slower, not broken.
- **Honest limit:** a laptop-sized model is slower and weaker in Bangla than paid cloud AI. Kagoj is designed so that a weak draft costs a person a few seconds of editing, never a wrong payment.

## What stays out of the product
Automatic sending of email · automatic hiring or rejection · legal or tax-compliance verdicts · paid AI or OCR APIs · sending documents to any outside service · a general-purpose chatbot unrelated to the company's documents.
