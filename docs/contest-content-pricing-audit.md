# Website-Wide Contest Details & Pricing Audit Report

**Project:** `E:\Projects\innovation hunt`  
**Authoritative Source:** `assets/overview.md` (last modified `2026-12-27 01:57:02`)  
**Centralized Data Source:** `src/data/tracksData.js` (consumed by `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/showcase`, `/track/hackathon`, `/track/robotics`, `/track/pitch`)

---

## 1. Complete Comparison Report (Existing Website vs. `assets/overview.md`)

### A. Research & Innovation Pitch (`id: "pitch"`)

| Contest | Information Field | Existing Website Value | New `overview.md` Value | Classification | Required Action | Affected Locations |
|---|---|---|---|---|---|---|
| Research & Innovation Pitch | Registration Fee — Solo (1 participant) | `৳400` | **`৳350`** | **UPDATED** | Update to `৳350` | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Research & Innovation Pitch | Registration Fee — Duo (2 participants) | `৳700` | `৳700` | **UNCHANGED** | Keep | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Research & Innovation Pitch | Registration Fee — Trio (3 participants) | `৳1,000` | **`৳1,050`** | **UPDATED** | Update to `৳1,050` | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Research & Innovation Pitch | Fee Summary Label | `৳400 solo · ৳700 duo · ৳1,000 trio` | **`৳350 solo · ৳700 duo · ৳1,050 trio`** | **UPDATED** | Update summary label | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/pitch` |
| Research & Innovation Pitch | Title, Overview, 4 Idea Types, 10 Rules, International Note, Benefits, Awards, Event Date/Venue | Matches `overview.md` | Identical | **UNCHANGED** | Keep | `/track/pitch` (`src/data/tracksData.js`) |

### B. Innovation & Project Showcase (`id: "showcase"`)

| Contest | Information Field | Existing Website Value | New `overview.md` Value | Classification | Required Action | Affected Locations |
|---|---|---|---|---|---|---|
| Innovation & Project Showcase | Registration Fee — 1 person | `৳350` | **`৳300`** | **UPDATED** | Update to `৳300` | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/showcase` |
| Innovation & Project Showcase | Registration Fee — 2 / 3 / 4 people | `৳600` / `৳900` / `৳1,200` | `৳600` / `৳900` / `৳1,200` | **UNCHANGED** | Keep | `/track/showcase` |
| Innovation & Project Showcase | Fee Summary Label | `৳350 – ৳1,200 (1–4 members)` | **`৳300 – ৳1,200 (1–4 members)`** | **UPDATED** | Update summary label | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/showcase` |
| Innovation & Project Showcase | Title, Overview, Eligibility, Team Size, 4 Project Types, 8 Themes, 8 Rules, 100-Mark Rubric, International Note, Benefits, Awards, Event Date/Venue | Matches `overview.md` | Identical | **UNCHANGED** | Keep | `/track/showcase` (`src/data/tracksData.js`, `src/data/roundData.js`) |

### C. Hackathon (`id: "hackathon"`)

| Contest | Information Field | Existing Website Value | New `overview.md` Value | Classification | Required Action | Affected Locations |
|---|---|---|---|---|---|---|
| Hackathon | All Fields (Overview, Eligibility, Team Size, Top 30 Finalists, 4 Indicative Themes, 12 Rules, 11-Row Timeline, Preliminary & Final Rubrics, Fees `Free` / `To Be Confirmed`, Preliminary & Finalist Benefits, `৳15,000` Prize Pool, Awards, Event Date/Venue) | Matches `overview.md` | Identical | **UNCHANGED** | Keep | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/hackathon`, `/track/programming` |

### D. Line Follower Robot (LFR) Challenge (`id: "robotics"`)

| Contest | Information Field | Existing Website Value | New `overview.md` Value | Classification | Required Action | Affected Locations |
|---|---|---|---|---|---|---|
| LFR Challenge | Registration Fee — Solo (1 participant) | `৳750` | **`৳500`** | **UPDATED** | Update to `৳500` | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/robotics` |
| LFR Challenge | Registration Fee — Duo (2 participants) | `৳1,200` | **`৳1,000`** | **UPDATED** | Update to `৳1,000` | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/robotics` |
| LFR Challenge | Registration Fee — Trio (3 participants) | `৳1,500` | `৳1,500` | **UNCHANGED** | Keep | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/robotics` |
| LFR Challenge | Fee Summary Label | `৳750 solo · ৳1,200 duo · ৳1,500 trio` | **`৳500 solo · ৳1,000 duo · ৳1,500 trio`** | **UPDATED** | Update summary label | `/`, `/competitions`, `/registration`, `/round/noakhali`, `/track/robotics` |
| LFR Challenge | Registration Fee Calculation Note | `Registration fees are charged per team.` | **`Registration fees are calculated at ৳500 per participant, with the total fee determined by team size.`** | **UPDATED** | Update `pricingNote` | `/track/robotics` (`src/data/tracksData.js`) |
| LFR Challenge | Title, Overview, Eligibility, Team Size, Robot Specs (`25 cm` / `2 kg`), Track Specs, Format (`3 min` / `5 min`), Rules, Scoring (`+10`/`−5`), Ranking Criteria, Benefits, `৳10,000` Prize Pool, Awards, Event Date/Venue | Matches `overview.md` | Identical | **UNCHANGED** | Keep | `/track/robotics` (`src/data/tracksData.js`) |

### E. Non-Contest / Unchanged Site Information
- **General Attendee Pass (`৳350`, non-competitor visitor pass):** Not present in `overview.md` → **UNCHANGED** (preserved as valid website information).
- **International Opportunities (IGSO 2027, INNOVERSE):** Consistent with `overview.md` → **UNCHANGED**.

---

## 2. Updates Applied & Verification Results

### Files & Components Modified
- **Modified:** `src/data/tracksData.js` (single centralized source of truth for all 4 contests)
- **Components consuming updated data automatically (no hardcoded JSX prices):**
  - `src/components/TrackGrid.jsx` (`TrackCard` on `/`, `/competitions`, `/round/noakhali`)
  - `src/components/OverviewPricing.jsx` (`/registration`, `/round/noakhali`)
  - `src/app/track/[id]/page.js` (`/track/showcase`, `/track/hackathon`, `/track/robotics`, `/track/pitch`)

### Summary of Pricing Changes Applied
1. **Innovation & Project Showcase (`showcase`)**:
   - `1 person`: `৳350` → **`৳300`** (`2/3/4 people` unchanged at `৳600` / `৳900` / `৳1,200`)
   - Summary `fee`: `"৳350 – ৳1,200 (1–4 members)"` → **`"৳300 – ৳1,200 (1–4 members)"`**
2. **Line Follower Robot (LFR) Challenge (`robotics`)**:
   - `Solo (1 participant)`: `৳750` → **`৳500`**
   - `Duo (2 participants)`: `৳1,200` → **`৳1,000`** (`Trio` unchanged at `৳1,500`)
   - Summary `fee`: `"৳750 solo · ৳1,200 duo · ৳1,500 trio"` → **`"৳500 solo · ৳1,000 duo · ৳1,500 trio"`**
   - `pricingNote`: `"Registration fees are charged per team."` → **`"Registration fees are calculated at ৳500 per participant, with the total fee determined by team size."`**
3. **Research & Innovation Pitch (`pitch`)**:
   - `Solo (1 participant)`: `৳400` → **`৳350`** (`Duo` unchanged at `৳700`)
   - `Trio (3 participants)`: `৳1,000` → **`৳1,050`**
   - Summary `fee`: `"৳400 solo · ৳700 duo · ৳1,000 trio"` → **`"৳350 solo · ৳700 duo · ৳1,050 trio"`**
4. **Hackathon (`hackathon`)**:
   - All fields verified identical to `assets/overview.md` (no changes needed).

### Unresolved Ambiguities
- **None.**

### Tests Performed & Actual Results
1. **Project-wide stale price scan (`src/`):** Searched for `৳400`, `৳750`, `৳350 – ৳1,200`, `1,200 duo`, `1,000 trio`, and `charged per team` → **0 matches**.
2. **Production build (`npm run build`):** Compiled in `1490ms`, linted and type-checked cleanly, generated `24/24` routes with **0 errors**.
3. **Live route verification (`npm run start` on `http://localhost:3000`):**
   - `/` → **HTTP 200** (all 4 updated fee summaries verified; `0` old prices)
   - `/competitions` → **HTTP 200** (`0` missing, `0` old prices)
   - `/registration` → **HTTP 200** (`0` missing, `0` old prices)
   - `/round/noakhali` → **HTTP 200** (`0` missing, `0` old prices)
   - `/track/showcase` → **HTTP 200** (`৳300`, `৳600`, `৳900`, `৳1,200` verified; `0` old prices)
   - `/track/hackathon` → **HTTP 200** (`Free preliminary · Final fee To Be Confirmed`, `৳15,000` verified)
   - `/track/robotics` → **HTTP 200** (`৳500`, `৳1,000`, `৳1,500`, `calculated at ৳500 per participant` verified; `0` old prices)
   - `/track/pitch` → **HTTP 200** (`৳350`, `৳700`, `৳1,050` verified; `0` old prices)
   - `/general` → **HTTP 200** (General Attendee Pass `৳350` preserved untouched)
   - Server stopped cleanly after verification.
4. **Remaining issues / notes:**
   - **Note on PDF guidebooks:** The previously downloaded PDF guidebooks in `public/guidebooks/` still contain the earlier fee numbers (`350` for Showcase 1-person, `750/1,200` for LFR, `400/1,000` for Pitch). If you regenerate updated PDFs in `assets/` with the new `overview.md` prices, let me know and I will sync them into `public/guidebooks/`.
