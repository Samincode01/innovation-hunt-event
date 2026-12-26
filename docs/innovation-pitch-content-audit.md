# Innovation Pitch Content Audit & Verification Report

**Project Directory:** `E:\Projects\innovation hunt`  
**Authoritative Source:** `assets/updated_overview.docx` (last modified `2026-12-26 16:12:16`)  
**Contest Audited:** Research & Innovation Pitch (`id: "pitch"`, route `/track/pitch`)  
**Centralized Data Source:** `src/data/tracksData.js` (consumed by `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch`)

---

## 1. Detailed Comparison Report (Pre-Update)

| Information Field | Existing Website Value | Updated DOCX Value | Classification | Required Action | Website Locations |
|---|---|---|---|---|---|
| Contest Title | `Research & Innovation Pitch` | `Research & Innovation Pitch` | **UNCHANGED** | Keep | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Competition Overview | `Research & Innovation Pitch is a three-minute idea presentation competition where students present original research ideas, technological concepts, innovative projects or creative solutions to real-world problems. A physical model, working prototype, completed research paper or experimental results are not required.` | Identical | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`) |
| Idea Types (4 items) | Experimental Research Idea, Technology & Innovation Idea, Data-driven Research Idea, Innovative Problem-solving Idea (full descriptions) | Identical | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`) |
| Rules & Competition Format (10 items) | 250-word English abstract (Times New Roman 12 pt), printed copy on competition day, exactly 3 slides (PPTX/PDF) submitted on competition day via USB/email/WhatsApp, 3-minute English presentation, no mandatory prototype/paper/data, originality/no plagiarism, final authority decision | Identical | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`) |
| Registration Fee — Solo (1 participant) | `৳400` | `৳400` | **UNCHANGED** | Keep | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Registration Fee — Duo (2 participants) | `৳400` (`fee` summary: `৳400 solo · ৳400 duo · ৳1,000 trio`) | **`৳700`** | **UPDATED** | Update `pricing` row to `৳700` and summary `fee` to `৳400 solo · ৳700 duo · ৳1,000 trio` | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` (`src/data/tracksData.js`) |
| Registration Fee — Trio (3 participants) | `৳1,000` | `৳1,000` | **UNCHANGED** | Keep | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Participant Benefits | `Lunch`, `Official event T-shirt`, `Certificate of Participation` | `Lunch`, `Official event T-shirt`, `Certificate of Participation` | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`) |
| Awards | `All registered participants receive a Certificate of Participation. Winners will additionally receive medals in recognition of their achievements. No cash prize is offered for this segment.` | `Winners will additionally receive medals in recognition of their achievements.` (Certificate of Participation listed under Participant Benefits) | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`) |
| International Opportunities | IGSO 2027 in Thailand & planned INNOVERSE 2027 in Indonesia; international registration, airfare, visa, accommodation & travel expenses borne by participants | Identical | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`), `/round/noakhali` (`src/data/pagesData.js`) |
| Event Date & Venue | `29 January 2027`, `To Be Confirmed` | `29 January 2027`, `To Be Confirmed` | **UNCHANGED** | Keep | `/`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Eligibility | `School, College and University (undergraduate)` | Not repeated in DOCX Pitch section | **UNCHANGED** | Keep (valid website info not removed by DOCX) | `/`, `/competitions`, `/round/noakhali`, `/track/pitch` |
| Team Size | `1–3 members` | Implied by Solo (1), Duo (2), Trio (3) | **UNCHANGED** | Keep | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Education Categories | School, College, University (judged separately) | Not repeated in DOCX Pitch section | **UNCHANGED** | Keep (valid website info not removed by DOCX) | `/track/pitch` (`src/data/roundData.js`) |
| Judging Criteria (Rubric) | Originality 25, Scientific method 25, Impact 20, Feasibility 15, Communication 15 | Not repeated in DOCX Pitch section | **UNCHANGED** | Keep (valid website info not removed by DOCX) | `/track/pitch` (`src/data/tracksData.js`) |
| Rulebook Download | `/assets/Research_Innovation_Pitch_Guide.pdf` (auto-download enabled) | N/A | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`) |

---

## 2. Updates Applied

- **File modified:** `src/data/tracksData.js` (single centralized source of truth for all tracks)
- **Components consuming updated data automatically (no JSX hardcoding):**
  - `src/components/TrackGrid.jsx` (`TrackCard` on `/`, `/competitions`, `/round/noakhali`)
  - `src/components/OverviewPricing.jsx` (`/registration`, `/round/noakhali`)
  - `src/app/track/[id]/page.js` (`/track/pitch` sidebar fee summary and registration fee `DataTable`)
- **Fields updated:**
  - `fee`: `"৳400 solo · ৳400 duo · ৳1,000 trio"` → **`"৳400 solo · ৳700 duo · ৳1,000 trio"`**
  - `pricing` row 2: `["Duo (2 participants)", "৳400"]` → **`["Duo (2 participants)", "৳700"]`**
- **Old information removed:** Outdated `"৳400 duo"` / `["Duo (2 participants)", "৳400"]` pricing reference.
- **Unchanged information verified:** Contest title, competition overview, 4 idea types, 10 rules & submission instructions, Solo (`৳400`) & Trio (`৳1,000`) fees, participant benefits (`Lunch`, `Official event T-shirt`, `Certificate of Participation`), awards, international opportunities note, event date (`29 January 2027`) & venue (`To Be Confirmed`), plus valid website fields not repeated in the DOCX Pitch section (eligibility, team size `1–3 members`, education categories, 5-criteria rubric, rulebook PDF download).
- **Unresolved ambiguities:** **None** (the previous Duo `৳400` ambiguity was resolved in the updated `assets/updated_overview.docx` as `৳700`).

---

## 3. Verification & Test Results

1. **Stale-value scan across `src/`:**
   - Searched for `400 duo` and `350 solo` across all files in `src/` → **0 matches**.
2. **Production build (`npm run build`):**
   - Compiled in `1537ms`, linted and type-checked with **0 errors**, generated all `24/24` routes.
3. **Live route & content verification (`npm run start` on `http://localhost:3000`):**
   - `/` → **HTTP 200** (`৳400 solo · ৳700 duo · ৳1,000 trio` present; `৳400 duo` absent)
   - `/competitions` → **HTTP 200** (`৳400 solo · ৳700 duo · ৳1,000 trio` present; `৳400 duo` absent)
   - `/registration` → **HTTP 200** (`৳400 solo · ৳700 duo · ৳1,000 trio` present; `৳400 duo` absent)
   - `/round/noakhali` → **HTTP 200** (`৳400 solo · ৳700 duo · ৳1,000 trio` present; `৳400 duo` absent)
   - `/track/pitch` → **HTTP 200** (updated fee summary, Solo `৳400`, Duo `৳700`, Trio `৳1,000`, `Research_Innovation_Pitch_Guide.pdf`, `Certificate of Participation`, `Official event T-shirt` all verified; `৳400 duo` absent)
   - Unrelated contest pages verified untouched: `/track/showcase`, `/track/hackathon`, `/track/robotics` → all **HTTP 200** with their respective pricing intact.
   - Guidebook download: `/assets/Research_Innovation_Pitch_Guide.pdf` → **HTTP 200**, `Content-Disposition: attachment`, `218,603` bytes.
   - Server stopped cleanly after verification.
4. **Remaining inconsistencies / unverified items:**
   - **Content inconsistencies:** None.
   - **Visual/mobile browser rendering:** Verified statically via unchanged CSS/layout and live HTML responses; interactive GUI browser visual inspection for mobile viewport overflow was not separately opened in this run (no CSS or layout changes were made).
