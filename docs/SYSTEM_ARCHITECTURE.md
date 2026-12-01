# System architecture (planned — implementation starts Dec 11, 12:00 PM)

> This is a design document. No backend, database or AI code exists in this repository before the official build window.

## Shape
```
Browser (static HTML/CSS/JS)
   │  fetch() + session cookie
   ▼
FastAPI app  ── routers/ (thin: auth, bills, po, rules, reports)
   │
   ├── services/        orchestrates one bill through the pipeline
   ├── pipeline/
   │     intake.py      file signature check, page count, safe name, store original (read-only)
   │     read.py        text layer (pypdfium2/pdfplumber) or render → preprocess → OCR
   │     preprocess.py  OpenCV: grayscale, denoise, deskew, adaptive threshold, upscale to ~300 DPI
   │     ocr.py         engine interface; Tesseract (ben+eng) default; others pluggable for benchmark
   │     extract.py     header fields via bilingual anchors + regex; line items via table/row clustering
   │     normalise.py   Bangla digits, dates, amounts, BIN
   │     rules/         one file per rule R01–R10 + rules.yaml config
   │     memory.py      (S1) per-supplier field anchors learned from corrections
   ├── reporting/       CSV/XLSX export, PDF validation report
   └── storage          SQLite via SQLAlchemy (PostgreSQL later); files on local disk outside web root
```
The pipeline modules import nothing from FastAPI, so they're testable from the command line and reusable.

## Built to scale (see SCALING_PLAN.md)
- Every table carries `company_id`; one query helper always filters by it.
- Upload creates a **job**; a separate worker process runs read → extract → check. Scale by adding workers.
- Storage, database and document type (config pack) are swappable by configuration.
- One licence check: signed file, verified offline; expired = no new uploads, nothing deleted.

## Data flow for one bill
1. **Upload** → intake validates type/size/pages, stores the original under a random name, creates a bill record (`status = received`).
2. **Read** → per page: text layer if it has enough characters, else OCR. Output: words with text, box, page, confidence.
3. **Extract** → header fields + line items, each with source page/box/confidence.
4. **Normalise** → typed values.
5. **Check** → each enabled rule returns `{rule, status: pass|warn|fail, checked, found, why, action}`.
6. **Review** → reviewer edits/confirms; every change is an audit event; edits re-run the rules on the server.
7. **Decide** → approve / approve-with-exception (reason required) / reject.
8. **Export** → CSV/XLSX rows and a PDF report marking machine vs human-verified values.

## Conceptual entities (not a schema)
Company settings · User (role) · PO line · Bill · Page · Extracted field (value, source, confidence, verified-by) · Line item · Rule result · Audit event · Supplier memory (S1).
Concrete tables are designed and written during the build window.

## Security plan
Hashed passwords (argon2/bcrypt) · backend role checks on every route · server-side sessions with HttpOnly, SameSite cookies · file-signature checks, size and page limits · random stored filenames, no user paths (no traversal) · originals never served from a public folder; downloads go through an authorised route · ORM/parameterised queries · secrets in `.env` · audit log never stores full document text · no document ever sent to an external service.

## Deployment plan
| Part | Where | Why |
|---|---|---|
| Round 1 mockup | Vercel Hobby (or GitHub Pages / Cloudflare Pages) | Free static hosting; Hobby is non-commercial-only, fine for a competition mockup |
| Demo Day product | **The team's laptop, fully offline** | Venue Wi-Fi and free tiers can't be trusted with OCR |
| Optional public link | Laptop/backend + a free tunnel, or a free backend tier if one still exists | Hugging Face now gates Docker/Gradio Spaces behind a paid plan; Render-style free tiers sleep. Verify on Dec 11 before relying on any |
| Customer install | Factory PC/server, Docker or a plain Python install | Data never leaves the factory |
