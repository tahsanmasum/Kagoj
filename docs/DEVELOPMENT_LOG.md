# Development log & build-window plan

## Pre-build (Nov 25 – Dec 10) — static + docs only
- 2026-11-28: Scope locked, Phase 1 docs, Round 1 static mockup.
- Next: pitch deck (≤7 pages), 3-min video, factory interviews, test-document set (data only).

## Build window plan (Dec 11 12:00 PM → Dec 20 11:59 PM)
Commit every day. Each coder pushes from their own account.

| Day | Date | Goal (CORE items) | Exit test |
|---|---|---|---|
| 1 | Fri Dec 11 (from 12:00) | Backend skeleton, config, DB setup, C1 sign-in & roles | Login works, roles enforced on one route |
| 2 | Sat Dec 12 | C3 upload & file validation, C2 PO CSV/XLSX import | Bad files rejected; PO rows stored |
| 3 | Sun Dec 13 | C4 read: text layer + preprocessing + Tesseract; **OCR benchmark** | OCR_EVALUATION table filled with real numbers |
| 4 | Mon Dec 14 | C5 header fields + C6 normalisation (Bangla digits, dates, BIN) | Field tests on the dataset |
| 5 | Tue Dec 15 | C5 line-item extraction (digital + scanned) | Line recall measured |
| 6 | Wed Dec 16 | C7 rule engine R01–R10 + rules config | One unit test per rule |
| 7 | Thu Dec 17 | C8 review API wired to the frontend review screen; C9 audit | Edit → re-check → approve with reason |
| 8 | Fri Dec 18 | C10 CSV/XLSX + PDF report; dashboard real counts | Export opens in Excel; report marks verified values |
| 9 | Sat Dec 19 | S1 supplier memory (if core green), bug fixing | Second bill from same supplier extracts better |
| 10 | Sun Dec 20 | End-to-end tests, offline laptop install, README disclosures, demo rehearsal | Full demo offline, twice in a row |
