# Zero-cost dependency & licence report

Legend — **FOSS**: free & open source · **Free-tier**: free with restrictions · **Paid**: not allowed as an essential part.

| Component | Technology | Licence | Type | Cost | Runs locally |
|---|---|---|---|---|---|
| Frontend | HTML, CSS, vanilla JS | Web standards | FOSS | ৳0 | Yes |
| Animation | GSAP 3.13 + ScrollTrigger (vendored in `frontend/vendor/`) | GSAP Standard "No Charge" License | Free but proprietary | ৳0 | Yes |
| Smooth scrolling | Lenis 1.3 (vendored) | MIT | FOSS | ৳0 | Yes |
| Fonts | Schibsted Grotesk, Noto Sans Bengali, JetBrains Mono, Caveat (Google Fonts) | SIL OFL 1.1 | FOSS | ৳0 | Yes (can self-host) |
| Backend | Python 3.11+, FastAPI, Uvicorn | PSF / MIT / BSD | FOSS | ৳0 | Yes |
| Uploads | python-multipart | Apache-2.0 | FOSS | ৳0 | Yes |
| Database | SQLite | Public domain | FOSS | ৳0 | Yes |
| ORM | SQLAlchemy | MIT | FOSS | ৳0 | Yes |
| PDF text/render | pypdfium2, pdfplumber | Apache-2.0/BSD, MIT | FOSS | ৳0 | Yes |
| PDF (avoid by default) | PyMuPDF | **AGPL-3.0** | FOSS, copyleft | ৳0 | Yes — only if repo is AGPL-compatible |
| Image processing | OpenCV (opencv-python-headless), Pillow | Apache-2.0, MIT-CMU | FOSS | ৳0 | Yes |
| OCR | Tesseract 5 + ben/eng data, pytesseract | Apache-2.0 | FOSS | ৳0 | Yes |
| Spreadsheets | openpyxl, pandas | MIT, BSD-3 | FOSS | ৳0 | Yes |
| PDF reports | ReportLab (open-source edition) | BSD | FOSS | ৳0 | Yes |
| Local AI runner | Ollama or llama.cpp | MIT | FOSS | ৳0 | Yes |
| Local AI model | Open-weight LLM from Hugging Face (chosen Dec 13) | Must allow commercial use — verify per model | Free download | ৳0 | Yes |
| Search embeddings (R4) | Open-weight embedding model | Verify per model | Free download | ৳0 | Yes |
| Email | Python imaplib / smtplib (standard library) | PSF | FOSS | ৳0 | Yes (needs network to the mail server) |
| Full-text search | SQLite FTS5 | Public domain | FOSS | ৳0 | Yes |
| Password hashing | argon2-cffi or bcrypt | MIT / Apache-2.0 | FOSS | ৳0 | Yes |
| Version control | Git, GitHub public repo | — | Free | ৳0 | — |
| Static hosting | Vercel Hobby | Proprietary | Free-tier, **non-commercial only** | ৳0 | No |
| Static hosting alt. | GitHub Pages / Cloudflare Pages | Proprietary | Free-tier | ৳0 | No |
| Backend hosting | Team laptop (Demo Day), factory PC (customers) | — | Self-hosted | ৳0 | Yes |
| Backend hosting (optional) | Free tunnel or free PaaS tier | Proprietary | Free-tier, verify Dec 11 | ৳0 | No |

**Not used:** Hugging Face hosted Inference API (tiny monthly free credit, then paid; sends documents off-site).

**Conclusion:** every essential part is FOSS and runs offline. The only parts that are not self-hosted are the static mockup host and an optional public backend link — neither is essential.
Re-check hosting terms on Dec 11: Hugging Face currently requires a paid plan for new Docker/Gradio Spaces, so it is **not** in the plan.
