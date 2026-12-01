# Statusphere LCT40 Cell Filter & Mechanical Alerts
**Chrome Manifest V3 Extension** (Optimized Modular Edition)

---

## ⚡ Performance Optimization Overview
In the original implementation, the extension was packed into a single monolithic `content.js` file exceeding **4,094 lines** (~202 KB). This caused:
1. **Severe Script Parsing & Execution Lag** on heavy Statusphere equipment tracker pages.
2. **Crash on Focus Group / History Scan**: A missing function bug (`resolveTesterListForGroup` called at line 1558 was never defined in the original codebase), causing unhandled `ReferenceError`s and deadlocked background tasks.
3. **MutationObserver Feedback Loops**: MutationObserver was reacting to its own injected DOM elements (`.mech-cselect`, modal class updates, scraped row insertions), causing runaway scheduling loops.
4. **Unbounded Network Requests**: Scraping 30+ tester history pages had no request abort timeouts, freezing the tab if an intranet endpoint took too long.

### Modular Architecture (6 Focused Files)
The extension is now divided into 6 modular files loaded in order via Manifest V3's sequential content script loader, communicating cleanly through an isolated-world namespace (`window.StatusphereMech`):

1. **`links_data.js` (Module 1)**: System links directory (Intest, Opcenter, Statusphere, STSLM, manuals), FontAwesome SVG icon injector, toast notification system, and interactive searchable quick-links modal.
2. **`config.js` (Module 2)**: Cell 1–8 tester mappings (LCT40, INT NI, INT 5040), crew shift schedule presets, normalized tester/status resolution, duration parsers, and local storage management.
3. **`audio_hype.js` (Module 3)**: Lightweight Web Audio tone synthesizer (zero external audio file dependencies), shift soundboard (`HYPE_SFX`: chime, level-up, rimshot, hype cheer), desktop notifications for long downs (≥1 hour), and celebration banner.
4. **`history_scanner.js` (Module 4)**: 12-hour shift interval logic (Shift A / Shift B), shift repair telemetry tracking, complete implementation of `resolveTesterListForGroup` with focus group caching, timeout-guarded history scraping (`AbortController` 8-second timeout), technician aggregation, and shift repair report generator.
5. **`ui_components.js` (Module 5)**: High-performance DOM components: custom dropdown replacements (`upgradeSelectToCustom`), peeping GIF toppers, mechanical waiting alert popup & bottom dock, long down watch dock, kudos praise cards, schedule manager panel, and background gradient engine.
6. **`content.js` (Module 6)**: Orchestrator: live DOM observation with re-entrancy prevention, STSLM2 / INT NI cross-group row scraper, Cell 1–8 table filtering, dynamic row renumbering, header count syncing, and live 3-second polling interval.

---

## 🚀 How to Install in Google Chrome

1. Open Google Chrome.
2. In the address bar, type `chrome://extensions` and press **Enter**.
3. Toggle on **"Developer mode"** in the top-right corner.
4. Click the **"Load unpacked"** button in the top-left toolbar.
5. Select this folder (containing `manifest.json`, `style.css`, and the 6 `.js` files).
6. The extension is now active! Navigate to any Analog Devices Statusphere page matching `*://*.analog.com/*` (e.g. `/gt/equiptrkviewer/tester_viewer`).

---

## 🛠️ Supported Pages & Features
- **Equipment Viewer** (`/gt/equiptrkviewer/tester_viewer`):
  - Adds **"Cell / Group"** selector: All Cells, Cell 1 (INT LCT40), Cell 2 (INT LCT40), Cell 3 (INT LCT40), Cell 4 (INT NI), Cell 5 (INT NI), Cell 6 (INT 5040), Cell 7 (INT 5040), Cell 8 (INT 5040).
  - Cross-group scraping: automatically fetches and appends INT NI and STSLM2 rows when selecting Cell 2, Cell 4, or Cell 5 without leaving your focus group.
  - Mechanical waiting alert modal with RTJ badges (amber badge for prompt handling).
  - Long Down Watch modal for mechanical downs running ≥ 60 minutes.
  - Kudos celebration card with motivational rotating quotes and celebration fanfare.
  - Schedule Manager modal: configure shift pairings, break cover tech, and crew presets with instant local persistence.
  - Background theme selector: customize Statusphere's background with subtle gradient themes and glassmorphism.
- **Tester History** (`/gt/equiptrkhist/testerhist`):
  - 12h shift mechanical repair telemetry dock with live technician fix tally, total repair time, and formatted clipboard summary.
