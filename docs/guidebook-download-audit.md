# Contest Guidebook PDF Download Audit & Repair Report

**Project Directory:** `E:\Projects\innovation hunt`  
**Framework:** Next.js `15.5.31` (App Router, JavaScript/JSX)

---

## 1. All Guidebook PDFs Discovered (Pre-Fix Audit)

| Location | Filename | Size (bytes) | Modified | SHA-256 (prefix) | Status |
|---|---|---:|---|---|---|
| `assets/` | `Project_Showcase_Guide.pdf` | 304,206 | 2026-12-26 15:21:47 | `1526E2EB5368` | **Updated source** (verified: BDT 350/600/900/1,200) |
| `assets/` | `Hackathon_Guide.pdf` | 330,592 | 2026-12-26 15:21:15 | `DE592526C623` | **Updated source** (verified: Free prelim, Final TBC, Top 30, 27 Dec 2026) |
| `assets/` | `LFR_Guide.pdf` | 280,057 | 2026-12-26 16:39:29 | `514273FF3601` | **Updated source** (verified: Solo 750 / Duo 1,200 / Trio 1,500, 25 cm / 2 kg, +10/−5 scoring) |
| `assets/` | `Research_Innovation_Pitch_Guide.pdf.pdf` | 240,740 | 2026-12-26 16:16:12 | `D1E56E0198EB` | **Updated source** (verified: 400 / 700 / 1,000, printed abstract & 3 slides on competition day; note double `.pdf.pdf` extension) |
| `assets/` | `IGSO_2027_Project_Rulebook_English.pdf` | 2,031,334 | 2026-12-24 23:16:07 | `D3C00555E360` | **Current source** (IGSO 2027) |
| `assets/` | `INNOVERSE_Guidebook.pdf` | 284,877 | 2026-12-23 02:49:54 | `E2427484C6B3` | **Current source** (INNOVERSE) |
| `public/assets/` | `LFR_Guide.pdf` | 3,681 | 2026-12-24 23:27:09 | `FEC94F808BA7` | **Outdated copy** (served previously) |
| `public/assets/` | `Research_Innovation_Pitch_Guide.pdf` | 218,603 | 2026-12-26 15:21:43 | `DB1C11A65153` | **Outdated copy** (served previously) |
| `public/assets/` | `Hackathon_Guide.pdf`, `Project_Showcase_Guide.pdf`, `IGSO_2027_Project_Rulebook_English.pdf`, `INNOVERSE_Guidebook.pdf` | Same as `assets/` | Same | Same | Previously synced under `/assets/` |

---

## 2. Confirmed Root Causes of Outdated Downloads

1. **Updated PDFs were added only to root `assets/`, not `public/`**: Next.js serves static downloadable files from `public/`. The newly updated `assets/LFR_Guide.pdf` (`280,057` bytes, 16:39) and `assets/Research_Innovation_Pitch_Guide.pdf.pdf` (`240,740` bytes, 16:16) were never copied into `public/`, so visitors downloading from `/assets/LFR_Guide.pdf` and `/assets/Research_Innovation_Pitch_Guide.pdf` received the older copies (`3,681` bytes and `218,603` bytes).
2. **Double `.pdf.pdf` extension on the updated Pitch guidebook**: The updated Pitch PDF in `assets/` is named `Research_Innovation_Pitch_Guide.pdf.pdf`, so simple filename matching against `Research_Innovation_Pitch_Guide.pdf` did not pick it up.
3. **Browser/CDN caching on reused `/assets/*.pdf` URLs**: Serving replaced PDFs from the same `/assets/*.pdf` paths without explicit `Cache-Control` revalidation headers allowed browsers and CDNs to serve cached old copies.

---

## 3. Authoritative Contest-to-PDF Mapping

| Contest / Opportunity | Route | Updated Source File (`assets/`) | Public Download URL | Download Filename |
|---|---|---|---|---|
| Innovation & Project Showcase | `/track/showcase` | `assets/Project_Showcase_Guide.pdf` | `/guidebooks/Project_Showcase_Guide.pdf` | `Project_Showcase_Guide.pdf` |
| Hackathon | `/track/hackathon` (`/track/programming`) | `assets/Hackathon_Guide.pdf` | `/guidebooks/Hackathon_Guide.pdf` | `Hackathon_Guide.pdf` |
| Line Follower Robot (LFR) Challenge | `/track/robotics` | `assets/LFR_Guide.pdf` | `/guidebooks/LFR_Guide.pdf` | `LFR_Guide.pdf` |
| Research & Innovation Pitch | `/track/pitch` | `assets/Research_Innovation_Pitch_Guide.pdf.pdf` | `/guidebooks/Research_Innovation_Pitch_Guide.pdf` | `Research_Innovation_Pitch_Guide.pdf` |
| IGSO 2027 | `/global/igso` | `assets/IGSO_2027_Project_Rulebook_English.pdf` | `/guidebooks/IGSO_2027_Project_Rulebook_English.pdf` | `IGSO_2027_Project_Rulebook_English.pdf` |
| INNOVERSE | `/global/innoverse` | `assets/INNOVERSE_Guidebook.pdf` | `/guidebooks/INNOVERSE_Guidebook.pdf` | `INNOVERSE_Guidebook.pdf` |

No contests had undetermined PDFs, and no two contests share the same PDF.

---

## 4. Files Copied, Created & Modified

- **Copied into `public/guidebooks/`** (source files in `assets/` and historical files in `public/assets/` left intact):
  - `public/guidebooks/Project_Showcase_Guide.pdf`
  - `public/guidebooks/Hackathon_Guide.pdf`
  - `public/guidebooks/LFR_Guide.pdf`
  - `public/guidebooks/Research_Innovation_Pitch_Guide.pdf` (copied from `assets/Research_Innovation_Pitch_Guide.pdf.pdf` with clean single `.pdf` filename)
  - `public/guidebooks/IGSO_2027_Project_Rulebook_English.pdf`
  - `public/guidebooks/INNOVERSE_Guidebook.pdf`
- **Created:** `src/data/guidebooks.js` — centralized guidebook registry (`guidebooks` and `getGuidebookUrl(id)`).
- **Modified:**
  - `src/data/tracksData.js` — replaced all 4 hardcoded `/assets/*.pdf` strings with `getGuidebookUrl(...)`.
  - `src/data/opportunitiesData.js` — replaced both hardcoded `/assets/*.pdf` strings with `getGuidebookUrl(...)`.
  - `next.config.mjs` — added `Content-Disposition: attachment` and `Cache-Control: public, max-age=0, must-revalidate` for `/guidebooks/:file(.*\\.pdf)`.

---

## 5. Tests Performed & Actual Results

1. **Obsolete reference scan (`src/`):** Searched for `/assets/.*\.pdf` across all files in `src/` → **0 matches**.
2. **Production build (`npm run build`):** Compiled in `1668ms`, `24/24` routes generated, **0 errors**.
3. **Live end-to-end download & SHA-256 verification (`npm run start` on `http://localhost:3000`):**
   - Verified every contest and global opportunity page renders the exact `/guidebooks/<filename>.pdf` link with matching `download="<filename>.pdf"` attribute.
   - Downloaded every PDF over HTTP and verified:
     - `/track/showcase` → `/guidebooks/Project_Showcase_Guide.pdf` | **HTTP 200** | `Content-Disposition: attachment` | `Cache-Control: public, max-age=0, must-revalidate` | valid `%PDF-` header | SHA-256 `1526E2EB5368` **matches `assets/` source**
     - `/track/hackathon` → `/guidebooks/Hackathon_Guide.pdf` | **HTTP 200** | `Content-Disposition: attachment` | `Cache-Control: public, max-age=0, must-revalidate` | valid `%PDF-` header | SHA-256 `DE592526C623` **matches `assets/` source**
     - `/track/robotics` → `/guidebooks/LFR_Guide.pdf` | **HTTP 200** | `Content-Disposition: attachment` | `Cache-Control: public, max-age=0, must-revalidate` | valid `%PDF-` header | SHA-256 `514273FF3601` **matches `assets/` source**
     - `/track/pitch` → `/guidebooks/Research_Innovation_Pitch_Guide.pdf` | **HTTP 200** | `Content-Disposition: attachment` | `Cache-Control: public, max-age=0, must-revalidate` | valid `%PDF-` header | SHA-256 `D1E56E0198EB` **matches `assets/` source**
     - `/global/igso` → `/guidebooks/IGSO_2027_Project_Rulebook_English.pdf` | **HTTP 200** | `Content-Disposition: attachment` | `Cache-Control: public, max-age=0, must-revalidate` | valid `%PDF-` header | SHA-256 `D3C00555E360` **matches `assets/` source**
     - `/global/innoverse` → `/guidebooks/INNOVERSE_Guidebook.pdf` | **HTTP 200** | `Content-Disposition: attachment` | `Cache-Control: public, max-age=0, must-revalidate` | valid `%PDF-` header | SHA-256 `E2427484C6B3` **matches `assets/` source**
   - Confirmed all 6 downloaded PDFs have **unique SHA-256 hashes** (zero accidental shared PDFs).
   - Server stopped cleanly after verification.
