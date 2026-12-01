# Round 1 submission — step by step

Round 1 needs **four public links** (rulebook §3): GitHub repo, live website, pitch deck PDF on Google Drive, and the video on YouTube.

| Date | What |
|---|---|
| **Dec 4, 2026** | Team registration closes |
| **Dec 5, 2026** | Submit the 4 links |
| Dec 9 | Top 50 announced |
| Dec 11, 12:00 PM | Build window opens. **No backend, database, API or AI code before this.** |

Do the steps in this order. The deck needs the website and GitHub links, so it comes after them.

---

## 0. Registration form (Step 01 · Team & Track)

| Field | Enter |
|---|---|
| Team Name | `REEED` |
| Problem Category / Track | **Industry & Enterprise Automation** (change it from the default "Agriculture") |
| Project Title | `Kagoj: AI paperwork automation for every office desk` |
| Target UN SDG Number | `8.2` |
| Leader Portal Password | Your own password, at least 8 characters. Keep it safe. |

Kagoj's second target, SDG 16.5, is in the deck and video; the form takes one number, so use 8.2.

---

## 1. GitHub repo (10 min)

The repo must be **public** and **created on or after Nov 25, 2026**. Make a new one; do not reuse an old repo.

1. Unzip `kagoj-round1.zip`. You get a folder `kagoj/`. Inside it, **`index.html` is at the top level** (next to `README.md`, `app/`, `assets/`, `css/`, `js/`, `vendor/`, `docs/`). It must stay there: Vercel only shows the site when `index.html` is at the root of the repo.
2. Go to github.com → **+** (top right) → **New repository**.
   - Name: `kagoj`
   - Visibility: **Public**
   - Do **not** tick "Add a README" (the folder already has one).
   - **Create repository**.
3. Upload the files. Either way works:
   - **Browser:** on the empty repo page click **uploading an existing file**. Open the `kagoj/` folder on your Mac, select **everything inside it** (not the folder itself), drag it into the page. Commit message: `Round 1: static frontend mockup and docs`. **Commit changes**.
   - **Terminal:**
     ```bash
     cd ~/Downloads/kagoj
     git init
     git add .
     git commit -m "Round 1: static frontend mockup and docs"
     git branch -M main
     git remote add origin https://github.com/tahsanmasum/kagoj.git
     git push -u origin main
     ```
**Already uploaded an old version (with a `frontend/` folder)?** In the repo, open `frontend/` → **⋯** (top right) → **Delete directory** → commit. Then upload the new files as above. Or in Terminal: `git rm -r frontend`, copy the new files in, `git add . && git commit -m "Move site to repo root" && git push`.

4. Check: the repo front page shows `index.html` in the file list (not inside any folder) and the animated README below it.

**Your GitHub link:** `https://github.com/tahsanmasum/kagoj`

> Rulebook note: commit in small, normal steps from here on. Bulk-uploading pre-written **functional** code is not allowed. This upload is only the static mockup and docs, which Round 1 asks for.

## 2. Website on Vercel (5 min)

1. Go to vercel.com → sign in **with GitHub**.
2. **Add New… → Project** → find `kagoj` → **Import**.
3. On the configure screen:
   - **Framework Preset:** `Other`
   - **Root Directory:** leave it as `./` (the root). Nothing to change.
   - Build Command, Output Directory, Install Command: leave empty / default.
4. **Deploy**. Wait about 30 seconds.
5. Click the preview. You should see the office scene and "Office paperwork, read and sorted in minutes."
6. Your address is already set as `kagoj-reeed.vercel.app`.

**Test before you submit**, in a private/incognito window and on your phone:
- Landing page scrolls through 9:00 → next morning; the toggle switches dark/light.
- **Open the demo** → login → pick a role → Dashboard, Smart Inbox, Files, Review, Tenders, CVs, Letters all open.

**Your website link:** `https://kagoj-reeed.vercel.app`

*Already made the Vercel project before?* Open it → **Settings → Build and Deployment → Root Directory** → make it empty (`./`) → Save → **Deployments → Redeploy**. Your link **https://kagoj-reeed.vercel.app** will then open the site.

*Backup if Vercel fails:* netlify.com → **Add new site → Deploy manually** → drag the whole `kagoj` folder in.

## 3. Pitch deck PDF on Google Drive (10 min)

1. Open the **Kagoj pitch deck** (the Slides artifact Claude made). On the last slide, replace
   `[your Vercel link]` and `[your GitHub link]` with your two real links.
   *(Or send Claude the two links and it will put them in and give you a new PDF.)*
2. Export → **PDF**. It is 7 pages (limit ≤ 7). Name it `Kagoj_Pitch_Deck_TeamREEED.pdf`.
3. Before exporting, confirm the prices on the business slide (Desk ৳5,000/month + ৳15,000 setup, Server ৳20,000/month). They are a **plan to validate in pilots** — change them if your team decided differently, and say the same numbers everywhere.
4. drive.google.com → **New → File upload** → the PDF.
5. Right-click the file → **Share** → under *General access* choose **Anyone with the link** → role **Viewer** → **Copy link** → Done.
6. Open that link in an incognito window. It must open without asking you to sign in.

**Your deck link:** `https://drive.google.com/file/d/…/view?usp=sharing`

## 4. Video on YouTube (10 min + processing)

1. studio.youtube.com → **Create → Upload videos** → `Kagoj_Round1_Video_4K.mp4` (2:20, 4K).
2. **Title:** `Kagoj — office paperwork, finally finished | Team REEED | Aethermind 2026`
3. **Description:** paste the text from section 6 below, with your real website and GitHub links in it.
4. Audience: **No, it's not made for kids**.
5. **Altered or synthetic content:** the narration is an AI voice. If YouTube asks, answer **Yes** (it is disclosed in the description and on the end card too).
6. Visibility: **Unlisted** (or Public). Not Private — judges can't open Private.
7. Wait until HD processing finishes, then open the link in an incognito window and play a few seconds.

**Your video link:** `https://youtu.be/…`

## 5. Register and submit

1. Register Team REEED on the official form **by Dec 4**.
2. Submit the four links **by Dec 5**:
   - GitHub repo — public
   - Live website (Vercel)
   - Pitch deck PDF — Google Drive, "Anyone with the link"
   - Video — YouTube, Unlisted/Public
3. Final check, all in incognito: every link opens without a sign-in.

## 6. YouTube description (copy, fill the two links)

```
Kagoj (কাগজ, "paper") — Team REEED · Aethermind 2026 · Industry & Enterprise Automation

Kagoj reads the paperwork of every office desk in Bangla and English — bills, tenders, CVs and letters — files each one, checks it and drafts the reply. A person approves every decision. It runs on the office's own computer with a free, open AI model. No paid AI, no cloud, zero software cost.

Live demo (Round 1 frontend mockup, sample data): https://kagoj-reeed.vercel.app
Code and docs: [YOUR GITHUB LINK]

0:00 Intro
0:04 Our problem set and solution
0:22 The website: light theme
0:43 The website: dark theme
0:54 Demo: Smart Inbox, Files, Accounts, Procurement, HR, Office
1:33 Next: Kagoj AI
1:48 Next: backend and data security
2:04 SDG 8.2 and 16.5

Disclosure: the narration is an AI-generated voice (Kokoro TTS, open source). The music is original. The screens shown are our real Round 1 frontend; Kagoj AI and the backend are planned for the Dec 11–20 build window. All documents shown are sample data.
```

## 7. Still open — fill before you submit

- [ ] README `AI & tool disclosure`: replace the `[TEAM: …]` line with the tool you used to make the character images. If it was an AI image tool, write that the images are AI-generated (§7.2).
- [ ] Deck last slide: your website and GitHub links.
- [ ] Confirm the prices (deck business slide and video future card say Desk ৳5,000 a month).
