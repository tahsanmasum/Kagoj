# Kagoj workflow — Nov 28 to Dec 21, 2026

Two phases, set by the rulebook:

| Phase | Dates | Allowed in the repo |
|---|---|---|
| **A. Prepare & Round 1** | Nov 28 → Dec 10 | Static frontend + documentation only. No backend, database, API or AI code. |
| **B. Build** | Dec 11, 12:00 PM → Dec 20, 11:59 PM | Everything. Written and committed in the window, ≥8 of 10 days, each coder from their own GitHub account. |
| Demo Day | Dec 21 | Setup 10:00–12:30 · code freeze 2:00 PM |

Key dates from the rulebook: **Dec 4** team registration deadline · **Dec 5** Round 1 submission · **Dec 9** Top 50 announced · **Dec 9 12:00 PM → Dec 11 11:59 AM** finalist confirmation (fee: 1,500 BDT for 2 members, 2,000 for 3, 2,500 for 4, by bKash or bank; only the first 40 teams to confirm get a slot).

---

## Phase A — what Claude delivers, what you do

### Sat Nov 28 (today)
- **Claude:** GSAP scroll-story landing page (dark + light), this workflow, updated repo zip.
- **You:** create a **new public GitHub repo** (today's date is after Nov 25 — fine), push the zip contents, deploy on Vercel (index.html is at the repository root, no settings needed). Check your Mac's RAM. Decide the team (2–4 members, at least one STEM).

### Sun Nov 29
- **Claude:** full-product screens in the mockup — Smart Inbox (mixed documents sorted into Bills / Tenders / Resumes / Letters), connect-mailbox screen, reply-draft composer.
- **You:** install the free tools on your Mac (nothing goes in the repo): Homebrew, Python 3.12, Tesseract with Bangla data, Ollama. Message 5 factory accounts/AP contacts for a 15-minute interview.

### Mon Nov 30
- **Claude:** Procurement workspace screens (tender checklist, quotation comparison) and HR workspace screens (job criteria, CV scores with reasons, hidden personal details), plus the office letters desk and the all-desk dashboard.
- **You:** first interviews. Ask: bills per month, minutes per bill, how they check against the PO, last costly mistake. Ask for 3–5 sample bills with private details blacked out.

### Tue Dec 1
- **Claude:** Office/manager dashboard and Admin screens (users & roles, mailboxes, licence, backups); light theme for the app screens.
- **You:** more interviews. Start the **test-document set** (data, not code): 20 bills, 5 tenders, 5 CVs, 5 letters (synthetic ones labelled *synthetic*), plus a spreadsheet of the correct values.

### Wed Dec 2
- **Claude:** pitch deck, ≤7 pages, with your interview numbers. Exported as PDF for Google Drive.
- **You:** send me the interview numbers. Review the deck and correct anything that sounds wrong.

### Thu Dec 3
- **Claude:** final video script + shot list; animated explainer segment if you want one (labelled *AI-generated*).
- **You:** record the team intro, SDG and future segments; screen-record the landing scroll story and review screen; edit to **≤ 3:00**; upload to YouTube (public or unlisted).

### Fri Dec 4 — registration deadline
- **You:** register the team. Check all four links in an incognito window: Drive PDF (*Anyone with the link can view*), YouTube, GitHub (public), Vercel.
- **Claude:** final README disclosures, compliance check of the repo (no backend/AI code).

### Sat Dec 5 — Round 1 submission
- **You:** submit early in the day, not at midnight.

### Sun Dec 6 → Tue Dec 8 — build preparation (no product code)
- **You + team:**
  - Learn FastAPI, SQLAlchemy and Git branching from tutorials in a **separate throwaway folder** — delete it after. Nothing from it is copied into Kagoj.
  - Turn `WORKFLOW.md` Phase B into GitHub Issues, one per task, assigned to a person.
  - Finish the test-document set and its correct-values spreadsheet.
  - Agree who owns what (suggested below).
- **Claude:** write the Phase B task tickets with acceptance tests; review the test set.

### Wed Dec 9 — Top 50
- If selected: **pay the finalist fee as soon as the window opens at 12:00 PM** — only the first 40 to confirm get a slot. Submit the TrxID form with the receipt screenshot.

### Thu Dec 10
- Check every machine: Python, Tesseract, Ollama, Git with each member signed in to their own GitHub account. Rest.

---

## Phase B — the 10-day build (Release 1)

Suggested owners: **Tahsan** — lead, frontend wiring, review screen · **Member 2** — backend, database, auth, rules · **Member 3** — OCR, extraction, AI model, email · **Member 4** — tests, data, pitch, demo script. Every owner commits every day from their own account.

| Day | Date | Build | Done when |
|---|---|---|---|
| 1 | Fri Dec 11 (from 12:00 PM) | Backend skeleton, config, database with `company_id` everywhere, migrations, sign-in and roles | Login works; a Reviewer can't reach Admin routes |
| 2 | Sat Dec 12 | Upload + file checks + storage interface + background job worker; PO register import | Bad files rejected; job runs outside the request |
| 3 | Sun Dec 13 | Reader: text layer, OpenCV clean-up, Tesseract ben+eng. **OCR + AI model benchmark** | Real numbers in `OCR_EVALUATION.md`; model chosen |
| 4 | Mon Dec 14 | Header field extraction + normalisation (Bangla digits, dates, BIN) | Field tests pass on the test set |
| 5 | Tue Dec 15 | Line items + rule engine R01–R10 | One passing test per rule |
| 6 | Wed Dec 16 | Review API wired to the review screen; audit trail | Edit → re-check → approve with reason, all logged |
| 7 | Thu Dec 17 | **Smart Inbox + Files:** IMAP fetch from the test mailboxes, AI sorting to the four desks, automatic filing and renaming, linking related papers, FTS5 search; inbox and Files screens wired | A bill, a tender, a CV and a letter each reach the right desk, and each is found by search |
| 8 | Fri Dec 18 | **Reply drafts** (bills and letters, Bangla/English) with the local model; CSV/XLSX/PDF exports; all-desk dashboard and roles | Failed bill and a letter get drafts; export opens in Excel |
| 9 | Sat Dec 19 | **Procurement, HR, office desks** on the same pipeline: tender checklist + quotation comparison (C13), CV criteria scoring with hidden personal details (C14), letters list (C15). Supplier memory only if all of this is green | A tender gives a checklist; a CV gets a score with the line behind each point |
| 10 | Sun Dec 20 | End-to-end tests, offline install from scratch, README disclosures, demo rehearsal ×2. Last push before 11:59 PM | Full demo works twice in a row with Wi-Fi off |

### Demo Day — Mon Dec 21
10:00–12:30 set up on the laptop, Wi-Fi off, run the demo once · **2:00 PM code freeze** · 8-min demo · 5-min business · 5-min Q&A.

**8-minute demo order:** landing scroll story (30 s) → Smart Inbox pulls a bill, a tender, a CV and a letter from email and sends each to its desk (1 min) → bill read and checked, line 2 flagged above PO rate, approve with reason, audit trail (2.5 min) → tender checklist with two documents missing (1 min) → CV scored with names hidden (1 min) → letter reply drafted in Bangla (1 min) → "everything ran on this laptop, offline, ৳0" (1 min).

## Rules we never break
- No backend/database/API/AI code before Dec 11, 12:00 PM — not in the repo, not "saved for later".
- No bulk uploads: small commits, many times a day.
- Every AI tool and open-source library is listed in the README.
- Anything fully AI-generated in the video is labelled.
