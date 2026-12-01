# Kagoj — check the supplier bill before you pay it

**Aethermind 2026 · Category 2.5 Industry & Enterprise Automation · Problem: slow paperwork in offices and factories**
A GHUM product.

Kagoj is a local, free, AI-assisted back office for factories and offices in Bangladesh. It collects documents from email and uploads, reads them in Bangla and English, sorts and files them, and does the routine paperwork of every office role: accounts (bills checked against purchase orders), procurement (tenders read for deadlines, security money and required documents), HR (CVs ranked against written criteria) and office management (letters sorted, replies drafted). A person approves every decision. Everything runs locally. No paid AI APIs.

> **Repository status (Round 1):** this repo contains **only a static frontend mockup and documentation**, as required by rulebook §3.2 / §5.3. There is no backend, database, API or AI/ML code. All sample data in the mockup is labelled as sample data. Functional code will be written and committed during the official build window (Dec 11, 12:00 PM – Dec 20, 11:59 PM, 2026).

## Read first
- [`SUBMISSION.md`](SUBMISSION.md) — Round 1 deploy and submission steps
- [`SCOPE.md`](SCOPE.md) — the locked v1 package: what Kagoj does and does not do
- [`docs/PROJECT_OVERVIEW.md`](docs/PROJECT_OVERVIEW.md) — customer, workflow, SDG, business model, risks
- [`docs/SYSTEM_ARCHITECTURE.md`](docs/SYSTEM_ARCHITECTURE.md) — planned architecture
- [`docs/WORKFLOW.md`](docs/WORKFLOW.md) — day-by-day plan, Nov 28 → Dec 21
- [`docs/PRODUCT_ROADMAP.md`](docs/PRODUCT_ROADMAP.md) — the full product: modules, roles, releases
- [`docs/SCALING_PLAN.md`](docs/SCALING_PLAN.md) — how Kagoj grows: Desk → Server → Cloud
- [`docs/OCR_EVALUATION.md`](docs/OCR_EVALUATION.md) — OCR strategy and benchmark plan
- [`docs/COST_AND_LICENSES.md`](docs/COST_AND_LICENSES.md) — zero-cost dependency report
- [`docs/COMPLIANCE.md`](docs/COMPLIANCE.md) — competition checklist
- [`docs/DECISION_LOG.md`](docs/DECISION_LOG.md) · [`docs/DEVELOPMENT_LOG.md`](docs/DEVELOPMENT_LOG.md) · [`docs/PITCH_VIDEO_SCRIPT.md`](docs/PITCH_VIDEO_SCRIPT.md)

## Run the mockup locally
No build step, no dependencies.
```bash
cd frontend
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy the mockup (Vercel, free Hobby plan)
1. Push this repo to GitHub (repo must be created on/after Nov 25, 2026).
2. Vercel → *Add New Project* → import the repo.
3. Framework preset **Other**, **Root Directory = `frontend`**, no build command.
4. Deploy and submit the URL.
Alternative: GitHub Pages (Settings → Pages → deploy from branch, folder `/frontend` via a `docs`-style copy) or Cloudflare Pages with output directory `frontend`.

## Mockup pages
All pages work in dark and light themes (toggle in the top bar). Sample data only.

| Page | File | Shows |
|---|---|---|
| Landing | `frontend/index.html` | GSAP scroll story (a day in the office before and after Kagoj), the four desks, how it works, checks, security, deployment |
| Sign in | `frontend/app/login.html` | Sign in as manager, accounts, procurement, HR, office or admin (mockup) |
| Dashboard | `frontend/app/dashboard.html` | Every desk's waiting count, cross-desk deadlines, accounts queue |
| Smart Inbox | `frontend/app/smart-inbox.html` | Mail + uploads sorted into bills, tenders, CVs and letters, each with the reason |
| Files | `frontend/app/library.html` | Every document filed by desk, type, company and month; linked papers; search across everything |
| Bills | `frontend/app/inbox.html` | Search/filter bills by status |
| Upload | `frontend/app/upload.html` | Bill upload + PO register import, simulated pipeline |
| Review | `frontend/app/review.html` | Original bill beside extracted fields, 10 checks, approve/reject, reply draft |
| Checks | `frontend/app/rules.html` | R01–R10 configuration |
| Reports | `frontend/app/reports.html` | Exports and audit trail |
| Procurement | `frontend/app/tenders.html` | Tender checklist, quotation comparison |
| HR | `frontend/app/hr.html` | Criteria-based CV scoring with hidden personal details |
| Office | `frontend/app/office.html` | Letters by due date, editable reply drafts in Bangla or English |
| Settings | `frontend/app/admin.html` | Users by desk, connected mailboxes, local AI model, licence, backups |

## AI & tool disclosure (rulebook §7.2)
- **AI assistance:** Claude (Anthropic) was used to help plan the product, write documentation, write the static frontend mockup code and draft the pitch deck. The office room and its animation on the landing page are hand-coded SVG written with Claude's help (AI-assisted artwork). The character images in `frontend/assets/story/` come from the team's own artwork (one drawing per feeling: calm, tensed, angry, sad, happy). Each was upscaled with the free Real-ESRGAN anime model (BSD-3) and cut out with the free isnet-anime model; the drawings themselves were not changed. [TEAM: name the tool used to make the character images here. If it was an AI image tool, these images must be labelled as AI-generated.] No AI model runs inside the Round 1 mockup.
- **Animation:** GSAP 3.13 and ScrollTrigger (GreenSock), free under the GSAP Standard "No Charge" License; Lenis 1.3 smooth scrolling (MIT). All served from `frontend/vendor/`.
- **Fonts:** Schibsted Grotesk, Noto Sans Bengali, JetBrains Mono, Caveat — Google Fonts, SIL Open Font License.
- **Planned open-source libraries (build window):** listed with licences in `docs/COST_AND_LICENSES.md`.
- **Round 1 video (4K):** real scroll recordings of this landing page in light and dark themes, plus motion graphics built in HTML with GSAP using screenshots of this mockup; rendered frame by frame and encoded with FFmpeg. The **narration is an AI-generated voice**: Kokoro TTS (Apache 2.0, `af_heart` voice), run locally and free; Bangla words use Bangla pronunciation (phonemes from espeak-ng's Bengali voice). The background music and sound effects are original, synthesised in Python for this video. The voice is labelled on the end card and in the YouTube description.
- **AI-generated media:** any fully AI-generated image, audio or video segment is labelled where it appears.

## Licence
MIT — see [`LICENSE`](LICENSE).
