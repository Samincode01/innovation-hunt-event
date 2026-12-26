# Next.js Stability Audit & Repair Report

**Project:** `E:\Projects\innovation hunt`  
**Framework:** Next.js `15.5.31` (App Router, JavaScript/JSX)  
**Runtime:** Node.js `v24.13.0`, npm `11.6.2`, React `19.3.1`, React DOM `19.3.1`  
**Environment:** Windows PowerShell

---

## 1. Confirmed Root Causes

1. **Concurrent Next.js processes sharing the same `.next` directory on Windows**
   - During the diagnostic audit, an active `next dev` process tree was running in the background (`PID 25272`: `next dev`, and child `PID 25016`: `next/dist/server/lib/start-server.js`).
   - Running `npm run build` or `npm run clean` while `next dev` was still running deleted or overwrote `.next/server/chunks/` on disk while the in-memory `next dev` webpack runtime continued running.
2. **Automatic `.next` deletion inside `predev`**
   - `package.json` previously contained:
     ```json
     "predev": "node -e \"const fs=require('fs');if(fs.existsSync('.next/BUILD_ID'))fs.rmSync('.next',{recursive:true,force:true})\""
     ```
   - Automatically deleting `.next` inside `predev` introduces race conditions and partial-delete risks on Windows if another Next.js process holds file locks, and encourages running `dev` and `build` against the same `.next` output without stopping running processes first.

### Codebase Audit Findings (No Code Defects Found)
- **Routing:** Pure App Router under `src/app/` with no `pages/`, `src/pages/`, `_app.js`, or `_document.js` conflicts.
- **Webpack & Build Config:** `next.config.mjs` has no custom Webpack overrides, no custom `distDir`, and no experimental flags. `jsconfig.json` maps `@/*` cleanly to `./src/*`.
- **Server/Client Boundaries & Hooks:** All client components using React hooks or DOM event listeners (`Header.jsx`, `InnovatorsDirectory.jsx`, `PeopleStrips.jsx`) properly declare `"use client"`. No hooks are called conditionally, no browser globals (`window`, `document`, `localStorage`) are accessed during SSR, and no files import from or write to `.next`.
- **Dynamic Imports:** None used; all route and component imports resolve statically.

---

## 2. Why the Missing Chunk Error Occurred

When `next dev` runs, `.next/server/webpack-runtime.js` loads server chunks dynamically by numeric chunk ID (e.g., `./611.js`, `./78.js`).  
Because `npm run build` / `npm run clean` was executed while the `next dev` process (`PID 25272` / `25016`) was still alive, the production build replaced the `.next/server/` directory with a new production chunk graph. On the next request to `/` or `/track/[id]`, the still-running dev server's `webpack-runtime.js` tried to `require('./611.js')` (a dev chunk that no longer existed on disk), throwing `MODULE_NOT_FOUND` and returning HTTP `500`.

---

## 3. Why Fast Refresh Triggered Full Reloads

Fast Refresh relies on the development server successfully serving updated HMR/React Refresh payloads and server responses. When the corrupted `.next` state caused an unhandled `MODULE_NOT_FOUND` / HTTP `500` server error during navigation or recompilation, the client runtime encountered a runtime error and fell back to a full page reload (`Fast Refresh had to perform a full reload due to a runtime error.`).  
Static analysis of all client components confirmed there were no React hook rule violations, missing exports, or hydration-breaking browser API calls during SSR causing Fast Refresh failures.

---

## 4. Files and Configurations Changed

- **`package.json`**
  - Removed the `predev` automatic `.next` deletion hook so Next.js manages its own `.next` development output.
  - Ordered scripts cleanly (`dev`, `build`, `start`, `lint`, `clean`).
  - Hardened the explicit `clean` script with Windows-safe retry options:
    ```json
    "clean": "node -e \"require('fs').rmSync('.next',{recursive:true,force:true,maxRetries:3,retryDelay:100})\""
    ```
- **`docs/nextjs-stability-report.md`** (this report).

No changes were made to visual styles, layouts, components, routes, or `next.config.mjs`.

---

## 5. Dependencies Changed

- **None.** Existing versions (`next@15.5.31`, `react@19.3.1`, `react-dom@19.3.1`) are mutually compatible and the existing `package-lock.json` integrity was preserved.
- Note: `npm ls --depth=0` reported two extraneous optional native helper packages (`@emnapi/runtime@1.11.3`, `@img/sharp-wasm32@0.35.6`) in `node_modules` that do not affect build or runtime stability.

---

## 6. Tests Performed and Actual Results

All tests were executed sequentially with zero overlapping Next.js processes:

1. **Stopped stale Next.js processes:** Terminated `PID 25272` (`next dev`) and `PID 25016` (`start-server.js`).
2. **Cleaned `.next`:** `npm run clean` exited with code `0`.
3. **Verified dependencies:** `npm ls --depth=0` confirmed `next@15.5.31`, `react@19.3.1`, `react-dom@19.3.1`.
4. **Development server test (`npm run dev`):**
   - Verified all 21 routes returned **HTTP 200**: `/`, `/about`, `/competitions`, `/contact`, `/general`, `/global/igso`, `/global/innoverse`, `/innovators`, `/involved`, `/opportunities`, `/opportunities/global`, `/opportunities/workshops`, `/privacy`, `/registration`, `/results`, `/round/noakhali`, `/track/showcase`, `/track/hackathon`, `/track/robotics`, `/track/pitch`, `/track/programming`.
   - Performed a second warm-cache navigation pass across `/`, `/track/robotics`, `/track/pitch`, and `/registration` — all returned **HTTP 200**.
   - Inspected dev server `stdout` and `stderr`: **0 errors, 0 `Cannot find module` errors, 0 HTTP 500s**.
   - Stopped the dev server cleanly.
5. **Production build test (`npm run build`):**
   - Compiled cleanly in `3.8s`, linted and type-checked cleanly, generated all `24/24` static/SSG routes, exited with code `0`.
6. **Production server test (`npm run start`):**
   - Verified 14 production routes (`/`, `/about`, `/competitions`, `/registration`, `/round/noakhali`, `/track/robotics`, `/track/showcase`, `/track/hackathon`, `/track/pitch`, `/global/igso`, `/global/innoverse`, `/innovators`, `/results`, `/contact`) — all returned **HTTP 200** with **0 stderr errors**.
   - Stopped the production server cleanly.

---

## 7. Operational Guidelines to Prevent Recurrence

- Run **only one** `npm run dev` server at a time for this project.
- Always stop `npm run dev` (`Ctrl + C`) **before** running `npm run build`, `npm run start`, or `npm run clean`.
- If switching between `npm run build` and `npm run dev` ever produces stale cache symptoms, stop all Next.js processes first, then run `npm run clean` once before starting `npm run dev`.

---

## 8. Remaining Items Not Directly Verified

- **Live browser DevTools console & interactive Fast Refresh HMR edit test:** All routes were verified over HTTP against both `npm run dev` and `npm run start` with server stdout/stderr inspection (0 errors), and all client components were statically audited for hook/SSR/hydration issues. Interactive browser DevTools console output during live file editing was not opened in a GUI browser during this run.
