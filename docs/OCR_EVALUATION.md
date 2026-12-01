# OCR strategy & evaluation plan

## Strategy (Bangla + English, all local)
1. **Don't OCR what you can read.** Digital PDFs → text layer first. OCR only pages with little or no text.
2. **Clean before you read.** Render at ~300 DPI → grayscale → denoise → deskew → adaptive threshold → crop margins. Keep the colour original for the review screen.
3. **One default engine, others behind an interface.** Default: **Tesseract 5** with `ben+eng`. Candidates are benchmarked on the same files on Day 3 of the build.
4. **Read numbers twice.** Amount/qty/rate regions are re-OCR'd with a digit-focused config (ASCII + Bangla digits whitelist) and cross-checked.
5. **Confidence routes to humans.** Field confidence = min word confidence in the field. Below threshold → *Needs confirmation*.
6. **Rules catch what OCR misses.** A misread digit usually breaks R04/R05/R07 arithmetic — the rule engine doubles as an OCR error detector.

## Candidates to benchmark (Dec 13)
| Engine | Bangla | Licence | Notes to verify |
|---|---|---|---|
| Tesseract 5 + `ben`, `eng` (tessdata_fast vs _best) | Yes | Apache-2.0 | Small, CPU-friendly; default choice |
| EasyOCR | Yes (`bn`) | Apache-2.0 | Pulls in PyTorch — large install, slower on CPU |
| PaddleOCR 3.x | Bengali listed in recent releases | Apache-2.0 | Check which model covers Bengali and its CPU speed on M2 |
| bbOCR (Bengali.AI × BRACU) | Bengali-focused | Check repo | Strong on Bangla documents; check English mix and install effort |

## Benchmark protocol (no numbers until measured)
- **Dataset (prepared before Dec 11 as data, not code):** ~20 bills — digital PDF, scanned PDF, phone photo, Bangla-only, English-only, mixed, with tables, with missing fields. Real bills only with the owner's permission and private details blacked out; otherwise hand-made synthetic bills clearly labelled *synthetic*.
- **Ground truth:** a spreadsheet of the correct value for every C5 field per bill.
- **Metrics:** character error rate · field exact-match % · line-item recall · seconds/page on the MacBook Air M2 · peak RAM · install size.
- **Decision rule:** keep Tesseract unless another engine beats it by ≥10 points field exact-match while staying under 10 s/page.

| Engine | Field exact-match | CER | s/page (M2) | Peak RAM | Install size |
|---|---|---|---|---|---|
| Tesseract fast | *measure Dec 13* | | | | |
| Tesseract best | | | | | |
| EasyOCR | | | | | |
| PaddleOCR | | | | | |

## Known failure cases to document honestly
Handwritten figures · rubber stamps over amounts · thermal-paper fade · photos at an angle with shadows · Bangla conjunct characters in small fonts · merged table cells.

## ExamFlow reference (lessons, not code)
ExamFlow's question-paper import already solved related problems (photo/PDF in, structured items out, teacher review, no API). Per the rulebook (§5.3), **none of its code is copied into this repo.** What we carry over is written here as notes only, after reviewing ExamFlow:
- *Preprocessing steps that worked:* — to fill from the ExamFlow review
- *Engine settings that worked for Bangla:* —
- *Where it broke:* —
- *Review-UI patterns teachers liked:* —
