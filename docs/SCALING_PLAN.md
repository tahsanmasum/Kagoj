# Scaling plan — from one laptop to many factories

> Planning document. Nothing here adds features to v1 (see `SCOPE.md`). It decides **how v1 is built** so it can grow without a rewrite, and what happens after Demo Day.

## The idea: one codebase, three ways to run it (the ExamFlow model)

ExamFlow scales by keeping individual teachers on its own cloud while institutions run on **their own database**, with manually issued licences and an "expired = no new work, nothing deleted" rule. Kagoj uses the same model, turned around: factories care most about confidential bills, so **self-hosted comes first and cloud comes last**.

```mermaid
flowchart LR
  code["One Kagoj codebase<br/>(same release, same migrations)"]
  code --> desk["Kagoj Desk<br/>1 factory · 1 PC<br/>SQLite · offline"]
  code --> server["Kagoj Server<br/>factory group · own server<br/>PostgreSQL · worker pool"]
  code --> cloud["Kagoj Cloud (later)<br/>small factories & suppliers<br/>REEED-hosted · multi-tenant"]
  lic["REEED licence file<br/>(signed, works offline)"] -.-> desk & server
```

| Mode | Who | Runs where | Database | Files | OCR capacity | When |
|---|---|---|---|---|---|---|
| **Kagoj Desk** | One factory's accounts desk | A PC in the factory | SQLite | Local disk | 1 worker | Pilots, Jan 2027 |
| **Kagoj Server** | Multi-factory groups | The group's own server / VM | PostgreSQL | Local disk or S3-compatible (MinIO) | N workers | After 3 paying Desk sites |
| **Kagoj Cloud** | Small factories, suppliers, consultants | REEED-hosted | PostgreSQL, one DB per tenant or `company_id` isolation | Object storage | Shared worker pool | Only when revenue covers hosting |

The switch between modes is **configuration**, not a fork: `DATABASE_URL`, `STORAGE_BACKEND`, `WORKERS`, `LICENCE_FILE`.

---

## Seven architecture rules for the v1 build (Dec 11–20)

These cost almost nothing to do during the build and are very expensive to add later. They are **not** new features: the v1 UI still serves one company.

| # | Rule | Why it matters for scale |
|---|---|---|
| A1 | **Every table carries `company_id`** from day one; every query is filtered by it in one shared helper | Multi-factory and cloud become a UI change, not a data migration. Mixing two factories' bills is the worst possible bug. |
| A2 | **OCR runs as a background job**, never inside the upload request. v1: a simple job table polled by one worker process | OCR is the bottleneck. Scaling = adding workers. The API stays fast while bills are read. |
| A3 | **Database only through SQLAlchemy + Alembic migrations** | SQLite → PostgreSQL by changing `DATABASE_URL`. Customers can upgrade without losing data. |
| A4 | **File storage behind one interface** (`save`, `open`, `delete`) with a local-disk backend | Swap in S3-compatible storage for Server/Cloud without touching the pipeline. |
| A5 | **Document types are config packs, not code** — a pack = fields + bilingual anchors + line-item columns + rule set (YAML) | New workflows (delivery challan, GRN, tender) become a new pack, not a new module. This is how Kagoj grows from one workflow to a platform. |
| A6 | **Rules and thresholds are per company** in the database, defaults from the pack | Each factory tunes VAT rates, tolerances and blocking rules without a release. |
| A7 | **Licence check in one place**: a signed licence file (company, mode, bill quota, expiry) verified offline with REEED's public key | Same as ExamFlow v46: manual licences, no payment gateway. Expired or blocked = **no new uploads; viewing, approving and exporting still work; nothing deleted.** |

Add `docs/DECISION_LOG.md` D10–D12 when these are confirmed.

---

## Product scaling: workflows as packs

| Pack | Documents | New checks | Status |
|---|---|---|---|
| **P1 Supplier bill vs PO** | Bill / Mushak-6.3 | R01–R10 | v1 |
| P2 Delivery challan / GRN | Challan, goods-received note | Received qty vs billed qty (3-way match) | First paid upgrade |
| P3 Supplier quotation → comparative statement | 3+ quotations | Lowest compliant bid, missing terms | After P2 |
| P4 Tender document checklist | Tender + submission docs | Required attachments present, dates | Later; never a legal verdict |

Each pack reuses the same pipeline: intake → read → extract → normalise → rules → review → export. Only the pack file changes.

## Data scaling: supplier memory as the moat

- **Within a company (v1 stretch S1):** each reviewer correction teaches Kagoj that supplier's layout. More bills → fewer corrections. This is the reason a factory won't switch away.
- **Across companies (Cloud only, opt-in):** share **layout anchors only** (where the invoice number sits on supplier X's bill), never document content or amounts. The same trims supplier bills dozens of factories, so one factory's corrections help the next. Needs a clear consent screen and written terms before it exists.

## Capacity: what scales and how

| Load grows in… | Bottleneck | Fix, in order |
|---|---|---|
| Bills per day | OCR CPU time | More worker processes → more cores → second machine pulling from the same job table |
| Stored bills | Disk | Storage interface → MinIO/S3; archive originals older than the retention period |
| Users / factories | Database writes | PostgreSQL (Server mode), connection pooling |
| Document variety | Extraction accuracy | Supplier memory, per-pack anchors, OCR benchmark rerun per new pack |

Measure before scaling: seconds per page and peak RAM per worker go into `OCR_EVALUATION.md` on Dec 13. Capacity planning uses those numbers, not guesses.

## Operations a self-hosted product needs (post-competition)

- **One-command install** for Desk (packaged Python app or Docker) and Server (Docker Compose: API, worker, PostgreSQL).
- **Backups:** nightly copy of DB + files to a second drive; one-command restore. Test restore at every pilot.
- **Updates:** versioned releases; migrations run on start; changelog in plain Bangla/English.
- **REEED Admin Monitor** (like ExamFlow v47): licences issued, expiry dates, version each site runs. Sites report usage only if they opt in and only when online — counts, never document content.
- **Support:** remote session by appointment; error logs that never contain bill text.

## Go-to-market scaling (no marketing budget)

ExamFlow grew teacher by teacher. Factories buy differently: **one buyer, longer decision, bigger ticket.**

1. **Pilots (Jan–Mar 2027):** 2–3 factories, free or token price, in exchange for before/after numbers (minutes per bill, issues caught before payment). These numbers become the sales deck.
2. **Paid Desk licences:** priced by bills per month. Land in one accounts desk, expand to P2 (challan/GRN) and to other factories in the same group (Server mode).
3. **Channel partners:** VAT consultants and audit/accounting firms each serve many factories; one partner can bring ten clients. Offer them a partner licence and revenue share.
4. **Industry presence:** trade-association events and factory compliance/finance meetups — show the review screen catching an over-billed line live.
5. **Cloud last:** only for small factories and suppliers who can't run a PC install, once hosting is paid for by licence revenue.

## Milestones

| When | Milestone | Proof |
|---|---|---|
| Dec 21, 2026 | v1 on Demo Day, built to rules A1–A7 | Offline demo, tests green |
| Jan 2027 | First pilot install (Desk) | Install + backup + restore done on-site |
| Mar 2027 | 3 pilots, measured results | Minutes per bill before/after, issues caught |
| Q2 2027 | First paid licences; P2 pack | Signed licences, 3-way match working |
| H2 2027 | Kagoj Server for a factory group; partner channel | ≥1 group install, ≥1 partner |
| 2028 | Kagoj Cloud, if revenue covers hosting | Hosting cost < 20% of revenue |

## What could break the plan

| Risk | Mitigation |
|---|---|
| Building scale features before v1 works | `SCOPE.md` wins. Rules A1–A7 are structure only; no multi-company UI in v1 |
| Self-hosted support load (many sites, many versions) | One-command install, auto-migrations, Admin Monitor showing versions |
| Cloud hosting cost of CPU-heavy OCR | Cloud only when paid for; workers sized from measured s/page |
| Factories won't share data for pilots | Offer the local install — nothing leaves their building |
| Licence copying | Licence bound to company name and BIN; quota counter; acceptable risk at this stage |
