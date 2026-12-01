<div align="center">

<a href="https://kagoj-reeed.vercel.app"><img src="docs/media/banner.svg" alt="Kagoj (কাগজ): office paperwork, finally finished. Bills, tenders, CVs and letters fly into the office computer and come out sorted and checked." width="100%"></a>

<p>
<a href="https://kagoj-reeed.vercel.app"><img alt="Live site" src="https://img.shields.io/badge/live-kagoj--reeed.vercel.app-f2683f?style=flat-square"></a>
<img alt="Aethermind 2026" src="https://img.shields.io/badge/Aethermind%202026-Industry%20%26%20Enterprise%20Automation-1c2a26?style=flat-square">
<img alt="Round 1: frontend only" src="https://img.shields.io/badge/round%201-static%20frontend-3c8c6e?style=flat-square">
<img alt="Bangla and English" src="https://img.shields.io/badge/language-%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%20%2B%20English-40514b?style=flat-square">
<img alt="Software cost zero taka" src="https://img.shields.io/badge/software%20cost-%E0%A7%B30-f2683f?style=flat-square">
<img alt="No build step" src="https://img.shields.io/badge/build%20step-none-7a8a84?style=flat-square">
</p>

**One web system for every office desk in Bangladesh.** Kagoj reads bills, tenders, CVs and letters<br>in Bangla and English, files each one, checks it and drafts the reply. A person approves every decision.

<a href="https://kagoj-reeed.vercel.app"><b>Open the live site</b></a>
&nbsp;·&nbsp; <a href="#the-problem-set">Problem set</a>
&nbsp;·&nbsp; <a href="#scroll-the-website">Website</a>
&nbsp;·&nbsp; <a href="#how-a-paper-flows">How it works</a>
&nbsp;·&nbsp; <a href="#every-desk">Every desk</a>
&nbsp;·&nbsp; <a href="#your-data-stays-in-your-office">Your data</a>
&nbsp;·&nbsp; <a href="#what-comes-next">Next</a>
&nbsp;·&nbsp; <a href="#run-it-yourself">Run it</a>

<sub>A product by <b>Team REEED</b> for Aethermind 2026, BRAC University Computer Club.</sub>

</div>

<br>

## The problem set

| | |
|---|---|
| **Category** | 2.5 · Industry & Enterprise Automation |
| **Problem** | Slow paperwork in offices and factories |
| **What we saw** | Every bill, tender, CV and letter is read by a person, typed again into Excel and checked by eye. Bills get paid twice, tender deadlines slip, CVs pile up. |
| **Our solution** | **Kagoj (কাগজ, "paper")** — a web system that reads, sorts and checks every paper, for accountants, procurement, HR and office managers, powered by a free, open AI model that runs inside the office. |

<br>

## Scroll the website

The landing page tells one office worker's day as you scroll: the first file at 9:00, the pile by 11:00, a bill paid twice at 6 PM, a missed tender at 8 PM, then the next morning with Kagoj. It works in light and dark.

<table>
<tr>
<td width="50%" valign="top" align="center"><img src="docs/media/scroll-light.webp" alt="Scrolling the Kagoj landing page in the light theme: the clock moves from 9:00 to the next morning while her mood changes" width="100%"><br><sub><b>Light theme.</b> Her day goes wrong, then Kagoj takes over.</sub></td>
<td width="50%" valign="top" align="center"><img src="docs/media/scroll-dark.webp" alt="Scrolling the Kagoj landing page in the dark theme: desk cards stack, then how it works and the checks" width="100%"><br><sub><b>Dark theme.</b> The four desks stack as you scroll, then how it works.</sub></td>
</tr>
</table>

<p align="center"><a href="https://kagoj-reeed.vercel.app"><b>Scroll it yourself →</b></a> &nbsp; Use the moon/sun button in the top bar to switch theme.</p>

<br>

## How a paper flows

<img src="docs/media/flow.svg" alt="Six steps: collect, read, sort, check, file, approve." width="100%">

<details>
<summary><b>One bill, step by step</b></summary>
<br>

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#eef3ef','primaryBorderColor':'#f2683f','primaryTextColor':'#1c2a26','lineColor':'#7a8a84','secondaryColor':'#ffffff','tertiaryColor':'#ffffff','fontSize':'14px'}}}%%
flowchart TD
  A([Supplier emails a bill<br/>or someone uploads a photo]) --> B[Read the page<br/>Bangla + English]
  B --> C[Sort: it's a bill<br/>→ Accounts desk]
  C --> D[Extract fields<br/>supplier, BIN, PO, lines, VAT]
  D --> E{10 fixed checks<br/>maths, VAT, BIN,<br/>duplicate, PO rate}
  E -- all pass --> F[Ready to approve]
  E -- a check fails --> G[Flag the exact line<br/>and draft the reply]
  F --> H([A person approves])
  G --> H
  H --> I[(Filed and linked<br/>to its PO and supplier)]
```

- **Nothing is decided by the AI alone.** Approve, reject and send are always a person's click.
- **Every check has a reason.** "Line 2: billed ৳92.00, PO rate ৳88.00" — not a score.

</details>

<details>
<summary><b>The same idea on every desk</b></summary>
<br>

| Desk | Paper | What Kagoj does |
|---|---|---|
| **Accounts** | Supplier bills | Matches each line to the purchase order, catches duplicates, wrong VAT and price above PO |
| **Procurement** | Tender notices | Pulls out the deadline, security money and required documents, ticks what you already have |
| **HR** | CVs | Scores only on your written criteria, hides name, photo, age and religion while scoring |
| **Office** | Letters and notices | Sorts by sender and due date, drafts the reply in Bangla or English |
| **Everyone** | Everything | Smart Inbox sorts it, Files keeps it named, linked and searchable |

</details>

<br>

## Every desk

<img src="docs/media/screens/smart2.webp" alt="Smart Inbox with mail and uploads sorted into bills, tenders, CVs and letters, and the reason for each" width="100%">
<p align="center"><sub><b>Smart Inbox.</b> Mail and uploads in one list, each sorted to a desk with the reason it was sorted that way.</sub></p>

<table>
<tr>
<td width="50%" valign="top" align="center"><img src="docs/media/screens/review_lines.webp" alt="Review screen comparing each bill line with the purchase order; line 2 is above the PO rate" width="100%"><br><sub><b>Accounts.</b> Line 2 billed at ৳92, the PO says ৳88. Caught before payment.</sub></td>
<td width="50%" valign="top" align="center"><img src="docs/media/screens/review_checks.webp" alt="The ten checks for one bill, with one failed and the reason" width="100%"><br><sub><b>Ten checks.</b> Each one says what it checked, what it found and what to do.</sub></td>
</tr>
<tr>
<td width="50%" valign="top" align="center"><img src="docs/media/screens/tenders.webp" alt="Tender checklist with deadline, security money and missing documents" width="100%"><br><sub><b>Procurement.</b> Deadline, security money and the two missing documents.</sub></td>
<td width="50%" valign="top" align="center"><img src="docs/media/screens/hr.webp" alt="CV ranking against written criteria with personal details hidden" width="100%"><br><sub><b>HR.</b> CVs ranked on written criteria. Personal details hidden.</sub></td>
</tr>
<tr>
<td width="50%" valign="top" align="center"><img src="docs/media/screens/office.webp" alt="Letters with a Bangla reply draft" width="100%"><br><sub><b>Office.</b> A reply drafted in Bangla, ready to edit and send.</sub></td>
<td width="50%" valign="top" align="center"><img src="docs/media/screens/files.webp" alt="Files library: every paper named, filed and linked to related papers" width="100%"><br><sub><b>Files.</b> Every paper files itself, linked to the papers it belongs with.</sub></td>
</tr>
</table>

<img src="docs/media/screens/dash.webp" alt="Manager dashboard showing every desk's waiting count and cross-desk deadlines" width="100%">
<p align="center"><sub><b>Dashboard.</b> The manager sees every desk and every deadline on one screen.</sub></p>

<details>
<summary><b>All pages in the demo</b></summary>
<br>

All pages work in dark and light themes. Sample data only. Sign in as any role from the login page.

| Page | File | Shows |
|---|---|---|
| Landing | `index.html` | GSAP scroll story, the four desks, how it works, checks, security, deployment |
| Sign in | `app/login.html` | Sign in as manager, accounts, procurement, HR, office or admin (mockup) |
| Dashboard | `app/dashboard.html` | Every desk's waiting count, cross-desk deadlines, accounts queue |
| Smart Inbox | `app/smart-inbox.html` | Mail + uploads sorted into bills, tenders, CVs and letters, each with the reason |
| Files | `app/library.html` | Every document filed by desk, type, company and month; linked papers; search |
| Bills | `app/inbox.html` | Search and filter bills by status |
| Upload | `app/upload.html` | Bill upload + PO register import, simulated pipeline |
| Review | `app/review.html` | Original bill beside extracted fields, 10 checks, approve/reject, reply draft |
| Checks | `app/rules.html` | R01–R10 configuration |
| Reports | `app/reports.html` | Exports and audit trail |
| Procurement | `app/tenders.html` | Tender checklist, quotation comparison |
| HR | `app/hr.html` | Criteria-based CV scoring with hidden personal details |
| Office | `app/office.html` | Letters by due date, editable reply drafts in Bangla or English |
| Settings | `app/admin.html` | Users by desk, connected mailboxes, local AI model, licence, backups |

</details>

<br>

## Your data stays in your office

<img src="docs/media/privacy.svg" alt="Kagoj AI, APIs, database and data server run inside your office, each encrypted. Admins and the makers cannot see the data." width="100%">

Data is the biggest issue in a product like this, so it is designed in from the start:

- **Runs inside the office.** Kagoj AI, the APIs, the database and the data server sit on the office's own computer or server. Documents never go to a cloud AI.
- **Encrypted servers and encrypted data.** Data is encrypted at rest and in transit.
- **No one else can read it.** Not an admin, and not us, the makers.
- **A person decides.** Every approval, rejection and sent message is a person's click, recorded in the audit trail.

<br>

## What comes next

The Round 1 rules allow only a static frontend before **Dec 11, 12:00 PM**. In the build window, **Dec 11 – Dec 20, 2026**, we add:

| Piece | What it does |
|---|---|
| **Kagoj AI** | Our own assistant, built on a free, open model from Hugging Face and run locally. It reads the whole system and does the routine work for each desk. |
| **Backend + APIs** | Python and FastAPI: upload, inbox, review, tenders, CVs, letters, files and search. |
| **Database** | SQLite with full-text search (FTS5), so every paper is searchable in Bangla and English. |
| **Data server + encryption** | Inside the customer's office. Servers and data encrypted. |

<details>
<summary><b>Planned architecture</b></summary>
<br>

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#eef3ef','primaryBorderColor':'#f2683f','primaryTextColor':'#1c2a26','lineColor':'#7a8a84','clusterBkg':'#ffffff','clusterBorder':'#d5dfd9','fontSize':'14px'}}}%%
flowchart LR
  M((Mailboxes)) --> API
  U((Uploads)) --> API
  P((Staff)) <--> W
  subgraph O[Inside the customer's office · encrypted]
    W[Web app<br/>this frontend] <--> API[FastAPI]
    API --> OCR[OpenCV + Tesseract<br/>Bangla + English]
    API --> AI[Kagoj AI<br/>free open model, local]
    API --> R[Rule engine<br/>fixed checks]
    API <--> DB[(SQLite + FTS5)]
  end
```

More detail: [`docs/SYSTEM_ARCHITECTURE.md`](docs/SYSTEM_ARCHITECTURE.md) and [`SCOPE.md`](SCOPE.md).

</details>

<br>

## Run it yourself

No build step and no dependencies. `index.html` is at the root of this repository.

```bash
git clone <this repo> kagoj && cd kagoj
python3 -m http.server 8080
# open http://localhost:8080
```

**Deploy on Vercel:** Add New → Project → import this repo → Framework **Other** → Deploy. No settings to change, because `index.html` is at the root. Live copy: **[kagoj-reeed.vercel.app](https://kagoj-reeed.vercel.app)**.

<details>
<summary><b>What's in this repository</b></summary>
<br>

| Path | Purpose |
|---|---|
| `index.html` | The landing page (scroll story) |
| `app/` | The demo: dashboard, Smart Inbox, Files, review, procurement, HR, office, settings |
| `css/`, `js/`, `assets/` | Styles, scripts, logo, character drawings |
| `vendor/` | GSAP, ScrollTrigger and Lenis, served locally |
| `docs/` | Product, architecture, roadmap, scaling, OCR, costs, compliance, decision log |
| `docs/media/` | The images and animations in this README |
| `SCOPE.md` | The locked v1 package: what Kagoj does and does not do |
| `SUBMISSION.md` | Round 1 submission steps |

</details>

<details>
<summary><b>Repository status (Round 1 rules)</b></summary>
<br>

This repo contains **only a static frontend mockup and documentation**, as required by rulebook §3.2 / §5.3. There is no backend, database, API or AI/ML code. All data in the mockup is labelled as sample data. Functional code will be written and committed during the official build window (Dec 11, 12:00 PM – Dec 20, 11:59 PM, 2026).

</details>

<details>
<summary><b>Read the docs</b></summary>
<br>

- [`docs/PROJECT_OVERVIEW.md`](docs/PROJECT_OVERVIEW.md) — customer, workflow, SDG, business model, risks
- [`docs/SYSTEM_ARCHITECTURE.md`](docs/SYSTEM_ARCHITECTURE.md) — planned architecture
- [`docs/PRODUCT_ROADMAP.md`](docs/PRODUCT_ROADMAP.md) — modules, roles, releases
- [`docs/SCALING_PLAN.md`](docs/SCALING_PLAN.md) — Desk → Server → Cloud
- [`docs/WORKFLOW.md`](docs/WORKFLOW.md) — day-by-day plan
- [`docs/OCR_EVALUATION.md`](docs/OCR_EVALUATION.md) — OCR strategy and benchmark plan
- [`docs/COST_AND_LICENSES.md`](docs/COST_AND_LICENSES.md) — zero-cost dependency report
- [`docs/COMPLIANCE.md`](docs/COMPLIANCE.md) — competition checklist
- [`docs/DECISION_LOG.md`](docs/DECISION_LOG.md) · [`docs/DEVELOPMENT_LOG.md`](docs/DEVELOPMENT_LOG.md) · [`docs/PITCH_VIDEO_SCRIPT.md`](docs/PITCH_VIDEO_SCRIPT.md)

</details>

<details>
<summary><b>SDG targets</b></summary>
<br>

| Target | Indicator we measure in pilots |
|---|---|
| **8.2** Productivity through technology | Minutes per document, before and after Kagoj |
| **16.5** Less fraud and waste | Wrong or duplicate bills caught before payment, per 100 bills |

</details>

<br>

## AI & tool disclosure (rulebook §7.2)

- **AI assistance:** Claude (Anthropic) was used to help plan the product, write documentation, write the static frontend mockup code and draft the pitch deck. The office room and its animation on the landing page are hand-coded SVG written with Claude's help (AI-assisted artwork). The character images in `assets/story/` come from the team's own artwork (one drawing per feeling: calm, tensed, angry, sad, happy). Each was upscaled with the free Real-ESRGAN anime model (BSD-3) and cut out with the free isnet-anime model; the drawings themselves were not changed. [TEAM: name the tool used to make the character images here. If it was an AI image tool, these images must be labelled as AI-generated.] No AI model runs inside the Round 1 mockup.
- **README media:** the animated SVGs in `docs/media/` are hand-coded with Claude's help; the scroll clips and screenshots are recordings of this mockup.
- **Animation:** GSAP 3.13 and ScrollTrigger (GreenSock), free under the GSAP Standard "No Charge" License; Lenis 1.3 smooth scrolling (MIT). All served from `vendor/`.
- **Fonts:** Schibsted Grotesk, Noto Sans Bengali, JetBrains Mono, Caveat — Google Fonts, SIL Open Font License.
- **Planned open-source libraries (build window):** listed with licences in `docs/COST_AND_LICENSES.md`.
- **Round 1 video (4K):** real scroll recordings of this landing page in light and dark themes, plus motion graphics built in HTML with GSAP using screenshots of this mockup; rendered frame by frame and encoded with FFmpeg. The **narration is an AI-generated voice**: Kokoro TTS (Apache 2.0, `af_heart` voice), run locally and free; Bangla words use Bangla pronunciation (phonemes from espeak-ng's Bengali voice). The background music and sound effects are original, synthesised in Python for this video. The voice is labelled on the end card and in the YouTube description.
- **AI-generated media:** any fully AI-generated image, audio or video segment is labelled where it appears.

## Licence

MIT — see [`LICENSE`](LICENSE).
