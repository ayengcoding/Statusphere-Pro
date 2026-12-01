/**
 * Statusphere LCT40 Cell Filter & Alerts - Module 2: config.js
 * Contains cell configurations, tester mappings, storage management,
 * crew presets, background gradient definitions, and core normalization helpers.
 */
(() => {
  'use strict';

  const S = (window.StatusphereMech = window.StatusphereMech || {});

  const CELL_KEYS = ['CELL1', 'CELL2', 'CELL3', 'CELL4', 'CELL5', 'CELL6', 'CELL7', 'CELL8'];

  const CELL_TESTER_MAP = {
    CELL1: ['04LCT', '38LCT', '50LCT', '36LCT', '10LCT', '15LCT', '99LCT', '07LCT', '70LCT', '49LCT', '16LCT', '85LCT'],
    CELL2: ['24LCT', '68LCT', '34LCT', '63LCT', '97LCT', '25STSLM2', '10STSLM2', '22STSLM2', '61LCT', '80LCT'],
    CELL3: ['26LCT', '108LCT', '105LCT', '39LCT', '44LCT', '60LCT', '78LCT', '11LCT', '01LCT', '98LCT'],
    CELL4: ['14STSLM2', '02STSLM2', '12STSLM2', '31STSGP2', '05STSLM2', '05STSGP2', '16STSGP', '32STSGP', '26STSGP2'],
    CELL5: ['15STSGP', '12STSGP', '01STSGP', '05STSGP', '09STSGP', '07STSGP', '15STSLM2', '21STSLM2'],
    CELL6: ['31QCTS', '69QCTS', '26QCTS', '29QCTS', '68QCTS', '76QCTS', '12QCTS', '11QCTS', '80QCTS', '13QCTS', '23QCTS'],
    CELL7: ['16QCTS', '89QCTS', '78QCTS', '54QCTS', '21QCTS', '84QCTS', '39QCTS', '72QCTS', '37QCTS', '56QCTS', '51QCTS', '81QCTS'],
    CELL8: ['59QCTS', '01QCTS', '38QCTS', '79QCTS', '82QCTS', '87QCTS', '05QCTS', '20QCTS', '30QCTS', '08QCTS']
  };

  const NI_CELLS = new Set(['CELL4', 'CELL5']);
  const INT_5040_CELLS = new Set(['CELL6', 'CELL7', 'CELL8']);
  const STSLM2_IDS = new Set(['25STSLM2', '10STSLM2', '22STSLM2']);

  const DEFAULT_CELL_SCHEDULE = {
    CELL1: { owner: 'Sir Ariel', absent: false, coveredBy: '' },
    CELL2: { owner: 'JP', absent: false, coveredBy: '' },
    CELL3: { owner: 'Sir July', absent: false, coveredBy: '' },
    CELL4: { owner: 'Unassigned', absent: false, coveredBy: '' },
    CELL5: { owner: 'Unassigned', absent: false, coveredBy: '' },
    CELL6: { owner: 'JP', absent: false, coveredBy: '' },
    CELL7: { owner: 'Joms', absent: false, coveredBy: '' },
    CELL8: { owner: 'Robin', absent: false, coveredBy: '' }
  };

  const CREW_PAIR_PRESETS = {
    'C-1&2': {
      CELL1: 'Chem', CELL2: 'Kath', CELL3: 'Cedie',
      CELL6: 'JP', CELL7: 'Joms', CELL8: 'Robin'
    },
    'C-2&3': {
      CELL1: 'Charlie', CELL2: 'Kath', CELL3: 'Cedie',
      CELL6: 'Jumar', CELL7: 'Joms', CELL8: 'Robin'
    },
    'C-3&4': {
      CELL1: 'Charlie', CELL2: 'Thea', CELL3: 'Prince',
      CELL6: 'Jumar', CELL7: 'Trisha', CELL8: 'Aleixa'
    },
    'C-4&5': {
      CELL1: 'JV', CELL2: 'Thea', CELL3: 'Prince',
      CELL6: 'Mias', CELL7: 'Trisha', CELL8: 'Aleixa'
    },
    'C-5&6': {
      CELL1: 'JV', CELL2: 'JP', CELL3: 'JMR',
      CELL6: 'Mias', CELL7: 'Bianca', CELL8: 'Glenn'
    },
    'C-6&7': {
      CELL1: 'Ariel', CELL2: 'JP', CELL3: 'JMR',
      CELL6: 'Bhaves', CELL7: 'Bianca', CELL8: 'Glenn'
    },
    'C-7&1': {
      CELL1: 'Ariel', CELL2: 'Chem', CELL3: 'July',
      CELL6: 'Bhaves', CELL7: 'Jayson', CELL8: 'JP'
    }
  };

  const TECH_NAME_ALIASES = {
    jp: ['john paul'],
    jv: ['john victor'],
    jmr: ['john mark']
  };

  const SCHEDULE_STORAGE_KEY = 'mech_cell_schedule_v5';
  const PRESET_STORAGE_KEY = 'mech_active_crew_preset_v1';
  const CREW_SHIFT_STORAGE_KEY = 'mech_active_crew_shift_v1';
  const CREW_GROUP_SCOPE_KEY = 'mech_crew_group_scope_v1';
  const SHIFT_REPAIR_KEY = 'mech_12h_shift_interval_details_v5';
  const ACTIVE_TAB_STORAGE_KEY = 'mech_manager_active_tab_v1';
  const BREAK_COVER_STORAGE_KEY = 'mech_break_cover_tech_v1';
  const HIST_GROUP_STORAGE_KEY = 'mech_hist_scan_group_v2';
  const HIST_SPAN_STORAGE_KEY = 'mech_hist_scan_span_v1';
  const FULL_MODE_STORAGE_KEY = 'mech_manager_full_mode_v1';
  const BG_GRADIENT_STORAGE_KEY = 'mech_bg_gradient_theme_v1';
  const GLASS_STORAGE_KEY = 'mech_glassmorphism_v1';
  const HISTORY_INDEX_PATH = '/gt/equiptrkhist/testerhist/page/index';
  const VIEWER_INDEX_PATH = '/gt/equiptrkviewer/tester_viewer/page/index';
  const TARGET_FOCUS_GROUPS = ['INT LCT40', 'INT NI', 'INT 5040'];

  const HEADER_BG_BANNER_URL =
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Knowledge_Is_Human_Homepage_Animated_Banner.gif/960px-Knowledge_Is_Human_Homepage_Animated_Banner.gif?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20231023200634';

  const BG_GRADIENT_THEMES = [
    { value: 'none', label: 'Default (None)' },
    { value: 'mech-grad-slate-mist', label: '1. Slate Mist' },
    { value: 'mech-grad-ocean-breeze', label: '2. Ocean Breeze' },
    { value: 'mech-grad-mint-meadow', label: '3. Mint Meadow' },
    { value: 'mech-grad-warm-sunset', label: '4. Warm Sunset' },
    { value: 'mech-grad-lavender-haze', label: '5. Lavender Haze' },
    { value: 'mech-grad-golden-sand', label: '6. Golden Sand' },
    { value: 'mech-grad-arctic-frost', label: '7. Arctic Frost' },
    { value: 'mech-grad-rose-quartz', label: '8. Rose Quartz' },
    { value: 'mech-grad-sky-horizon', label: '9. Sky Horizon' },
    { value: 'mech-grad-peach-blossom', label: '10. Peach Blossom' },
    { value: 'mech-grad-sage-linen', label: '11. Sage Linen' },
    { value: 'mech-grad-lilac-cloud', label: '12. Lilac Cloud' }
  ];

  const BG_GRADIENT_CLASSES = BG_GRADIENT_THEMES.map((t) => t.value).filter((v) => v !== 'none');

  const KUDOS_QUOTES = [
    '“Excellence is not an act, but a habit.” — Solid teamwork from {C_A}, {C_B}, and {C_C}!',
    '“Small daily improvements over time lead to stunning results.” — Big energy across the active cells!',
    '“Great things in business are never done by one person; they are done by a team of people.” — Let’s keep this momentum rolling!',
    '“Stay sharp, move fast, and finish strong.” — {C_A}, {C_B}, and {C_C} are locked in!',
    '“Pasok ng pasok, wala namang bitaw!  - Mark L.”',
    '“Di bale ng tamad di naman pagod!  - July R.”'
  ];

  const KUDOS_PEEP_GIF_URL = 'https://i.pinimg.com/originals/be/fb/8a/befb8ace0162fe2ca86ec0426ce06940.gif';
  const DOWN_PEEP_GIF_URL = 'https://i.pinimg.com/originals/76/ac/f2/76acf2613cd00198554521e2784f59ad.gif';

  const WARN_THRESHOLD_MINS = 45;
  const LONG_DOWN_THRESHOLD_MINS = 60;
  const QUOTE_ROTATE_INTERVAL_MS = 300000;
  const USER_INTERACTION_GRACE_MS = 2000;
  const LIVE_SCAN_INTERVAL_MS = 3000;
  const ENDORSE_CONFIRM_MS = 4500;
  const HISTORY_SCAN_CONCURRENCY = 6;
  const FOCUS_GROUP_CACHE_TTL_MS = 300000;
  const CACHE_TTL_MS = 30000;
  const FETCH_ERROR_COOLDOWN_MS = 120000;
  const REMINDER_INTERVAL_MS = 60000;

  const MECHANICAL_ALLOWED_REASONS = new Set([
    'HANDLER PROBLEM',
    'UNITS SEARCH-LM',
    'UNIT SEARCH-LM',
    'UNITS SEARCH LM',
    'UNIT SEARCH LM'
  ]);

  const ELECTRICAL_EXCLUDED_REASONS = new Set([
    'YIELD ISSUE',
    'UMAINT - YIELD ISSUE',
    'UMAINT YIELD ISSUE',
    'YIELD OVER-REJECTION'
  ]);

  // Storage helper
  function storageGet(key, fallback) {
    try { return window.localStorage.getItem(key) || fallback; } catch (_) { return fallback; }
  }

  function storageSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_) {}
  }

  function cloneDefaultSchedule() {
    const out = {};
    CELL_KEYS.forEach((key) => { out[key] = { ...DEFAULT_CELL_SCHEDULE[key] }; });
    return out;
  }

  function loadStoredSchedule() {
    const base = cloneDefaultSchedule();
    try {
      const raw = window.localStorage.getItem(SCHEDULE_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : S.memoryFallbackSchedule;
      if (!parsed) return base;
      CELL_KEYS.forEach((key) => {
        if (parsed[key]) {
          base[key] = {
            owner: String(parsed[key].owner ?? base[key].owner).trim() || 'Unassigned',
            absent: Boolean(parsed[key].absent),
            coveredBy: String(parsed[key].coveredBy ?? '').trim()
          };
        }
      });
      return base;
    } catch (_) {
      return S.memoryFallbackSchedule ? { ...base, ...S.memoryFallbackSchedule } : base;
    }
  }

  // Mutable state stored in S.state for cross-module coordination
  S.state = {
    cellSchedule: loadStoredSchedule(),
    activeCrewPreset: storageGet(PRESET_STORAGE_KEY, 'CUSTOM'),
    activeCrewShiftId: storageGet(CREW_SHIFT_STORAGE_KEY, ''),
    activeCrewGroupScope: storageGet(CREW_GROUP_SCOPE_KEY, 'CELLS_1_3'),
    activeManagerTab: storageGet(ACTIVE_TAB_STORAGE_KEY, 'roster'),
    breakCoverTech: storageGet(BREAK_COVER_STORAGE_KEY, '').trim(),
    selectedHistGroup: storageGet(HIST_GROUP_STORAGE_KEY, 'OUR_GROUPS'),
    selectedHistSpan: storageGet(HIST_SPAN_STORAGE_KEY, 'CURRENT_SHIFT'),
    isManagerFullMode: storageGet(FULL_MODE_STORAGE_KEY, 'false') === 'true',
    selectedBgGradient: storageGet(BG_GRADIENT_STORAGE_KEY, 'none'),
    isGlassEnabled: storageGet(GLASS_STORAGE_KEY, 'true') !== 'false',
    isScheduleManagerOpen: false,
    activeBottomCardTab: 'main',
    isApplyingFilter: false,
    scheduledApplyTimer: null,
    currentAlertSignature: '',
    currentLongDownSignature: '',
    lastSignalTimestamp: 0,
    lastLongDownSignalTimestamp: 0,
    lastQuoteRotateTimestamp: Date.now(),
    lastUserUiInteraction: 0,
    isAlertMinimized: false,
    isLongDownMinimized: false,
    isKudosMinimized: false,
    kudosQuoteIndex: 0,
    activeWaitingItems: [],
    activeAcknowledgedItems: [],
    activeLongDownItems: [],
    visibleRowCountMain: 0,
    visibleRowCountWaiting: 0,
    hadWaitingBefore: false,
    fetchErrorUntil: 0,
    intNiCache: { timestamp: 0, mainRowsHtml: [], waitingRowsHtml: [], promise: null },
    focusGroupTesterCache: {},
    historyScanRunId: 0,
    historyExpandedTechs: new Set(),
    historyScanState: {
      isScanning: false,
      progressDone: 0,
      progressTotal: 0,
      currentTesterLabel: '',
      lastScannedAt: 0,
      groupKey: '',
      spanKey: '',
      windowLabel: '',
      summary: null,
      errorMessage: ''
    }
  };

  if (S.state.activeCrewGroupScope !== 'CELLS_1_3' && S.state.activeCrewGroupScope !== 'CELLS_6_8') {
    S.state.activeCrewGroupScope = 'CELLS_1_3';
  }

  function getScopedCrewCellKeys() {
    return S.state.activeCrewGroupScope === 'CELLS_6_8' ? ['CELL6', 'CELL7', 'CELL8'] : ['CELL1', 'CELL2', 'CELL3'];
  }

  function getScopedCrewDisplaySummary(presetKey = S.state.activeCrewPreset) {
    const keys = getScopedCrewCellKeys();
    const p = CREW_PAIR_PRESETS[presetKey];
    const a = p ? p[keys[0]] : formatEffectiveOwner(keys[0]);
    const b = p ? p[keys[1]] : formatEffectiveOwner(keys[1]);
    const c = p ? p[keys[2]] : formatEffectiveOwner(keys[2]);
    return `${keys[0].replace('CELL', 'C')}: ${a} | ${keys[1].replace('CELL', 'C')}: ${b} | ${keys[2].replace('CELL', 'C')}: ${c}`;
  }

  function formatEffectiveOwner(cellKey) {
    const entry = S.state.cellSchedule[cellKey] || DEFAULT_CELL_SCHEDULE[cellKey];
    if (!entry) return 'Unassigned';
    if (entry.absent) return (entry.coveredBy || '').trim() || (entry.owner || '').trim() || 'Unassigned';
    return (entry.owner || '').trim() || 'Unassigned';
  }

  function formatCellLabel(cellKey) {
    return (cellKey || '').replace('CELL', 'Cell ');
  }

  function saveScheduleToStorage(nextSchedule, presetLabel = 'CUSTOM') {
    const clean = cloneDefaultSchedule();
    CELL_KEYS.forEach((key) => {
      const entry = nextSchedule[key] || clean[key];
      clean[key] = {
        owner: String(entry.owner ?? '').trim() || 'Unassigned',
        absent: Boolean(entry.absent),
        coveredBy: entry.absent ? String(entry.coveredBy ?? '').trim() : ''
      };
    });
    const shiftInfo = S.getCurrent12HourShiftInfo ? S.getCurrent12HourShiftInfo() : { shiftId: '' };
    S.state.cellSchedule = clean;
    S.state.activeCrewPreset = presetLabel || 'CUSTOM';
    S.state.activeCrewShiftId = shiftInfo.shiftId;
    storageSet(SCHEDULE_STORAGE_KEY, JSON.stringify(clean));
    storageSet(PRESET_STORAGE_KEY, S.state.activeCrewPreset);
    storageSet(CREW_SHIFT_STORAGE_KEY, S.state.activeCrewShiftId);
    return true;
  }

  function applyCrewPresetImmediately(presetKey) {
    if (!CREW_PAIR_PRESETS[presetKey]) return;
    const nextSchedule = cloneDefaultSchedule();
    CELL_KEYS.forEach((k) => { nextSchedule[k] = { ...S.state.cellSchedule[k] }; });
    getScopedCrewCellKeys().forEach((k) => {
      if (CREW_PAIR_PRESETS[presetKey][k]) {
        nextSchedule[k] = { owner: CREW_PAIR_PRESETS[presetKey][k], absent: false, coveredBy: '' };
      }
    });
    saveScheduleToStorage(nextSchedule, presetKey);
    if (S.renderScheduleManagerPanel) S.renderScheduleManagerPanel();
    if (!S.state.isScheduleManagerOpen || isTesterViewerPage()) {
      const mainTable = document.querySelector('#table_viewer');
      const waitingTable = document.querySelector('#table_viewer_waiting');
      if (mainTable || waitingTable) {
        if (S.scanMechanicalItems && S.renderMechanicalAlert) {
          const { waitingItems, acknowledgedItems, longDownItems } = S.scanMechanicalItems(mainTable, waitingTable);
          S.renderMechanicalAlert(waitingItems, acknowledgedItems, longDownItems, false);
        }
      }
    }
  }

  function getKnownMechanicNames() {
    const names = new Set([
      'Sir Ariel', 'JP', 'Sir JM', 'Sir July',
      'Joms', 'Robin', 'Jumar', 'Trisha', 'Aleixa', 'Mias', 'Bianca', 'Glenn', 'Bhaves', 'Jayson',
      'Unassigned'
    ]);
    CELL_KEYS.forEach((k) => {
      if (S.state.cellSchedule[k]?.owner) names.add(S.state.cellSchedule[k].owner);
      if (S.state.cellSchedule[k]?.coveredBy) names.add(S.state.cellSchedule[k].coveredBy);
    });
    Object.values(CREW_PAIR_PRESETS).forEach((preset) => {
      CELL_KEYS.forEach((k) => { if (preset[k]) names.add(preset[k]); });
    });
    if (S.state.breakCoverTech) names.add(S.state.breakCoverTech);
    return [...names].filter(Boolean);
  }

  function formatQuoteTemplate(rawQuote) {
    const keys = getScopedCrewCellKeys();
    return rawQuote
      .replace(/\{C_A\}/g, formatEffectiveOwner(keys[0]))
      .replace(/\{C_B\}/g, formatEffectiveOwner(keys[1]))
      .replace(/\{C_C\}/g, formatEffectiveOwner(keys[2]));
  }

  function markUserUiInteraction() {
    S.state.lastUserUiInteraction = Date.now();
  }

  function isInUserInteractionGrace() {
    return S.state.isScheduleManagerOpen || Date.now() - S.state.lastUserUiInteraction < USER_INTERACTION_GRACE_MS;
  }

  function normalizeTesterId(rawId) {
    const cleaned = (rawId || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim().toUpperCase();
    const lctMatch = cleaned.match(/^0*(\d+)(LCT)$/);
    return lctMatch ? `${lctMatch[1]}${lctMatch[2]}` : cleaned;
  }

  function normalizeStatusText(rawText) {
    return (rawText || '')
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/\u0196/g, 'I')
      .replace(/\u0555/g, 'O')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
  }

  function normalizeReasonText(rawText) {
    return normalizeStatusText(rawText);
  }

  function parseDurationMinutes(rawDuration) {
    if (!rawDuration) return 0;
    const match = String(rawDuration).replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
    return match ? parseFloat(match[1]) : 0;
  }

  function isMechanicalAttendableRow(status, statusReason, causeCode) {
    const normStatus = normalizeReasonText(status);
    const normReason = normalizeReasonText(statusReason);
    const normCause = normalizeReasonText(causeCode);
    const combined = `${normStatus} | ${normReason} | ${normCause}`;

    if (
      normReason.includes('YIELD ISSUE') ||
      normCause.includes('YIELD ISSUE') ||
      combined.includes('YIELD ISSUE') ||
      ELECTRICAL_EXCLUDED_REASONS.has(normReason) ||
      ELECTRICAL_EXCLUDED_REASONS.has(normCause)
    ) {
      return false;
    }

    if (MECHANICAL_ALLOWED_REASONS.has(normReason) || MECHANICAL_ALLOWED_REASONS.has(normCause)) return true;

    const compactReason = normReason.replace(/[\s\-_]+/g, ' ');
    const compactCause = normCause.replace(/[\s\-_]+/g, ' ');
    return (
      compactReason.includes('HANDLER PROBLEM') ||
      compactCause.includes('HANDLER PROBLEM') ||
      compactReason.includes('UNITS SEARCH LM') ||
      compactCause.includes('UNITS SEARCH LM') ||
      compactReason.includes('UNIT SEARCH LM') ||
      compactCause.includes('UNIT SEARCH LM')
    );
  }

  function buildNormalizedSet(cellKey) {
    if (!cellKey || !CELL_TESTER_MAP[cellKey]) return null;
    return new Set(CELL_TESTER_MAP[cellKey].map(normalizeTesterId));
  }

  function getCellForTesterId(normId) {
    for (const cellKey of CELL_KEYS) {
      const normalizedIds = new Set((CELL_TESTER_MAP[cellKey] || []).map(normalizeTesterId));
      if (normalizedIds.has(normId)) return cellKey;
    }
    return null;
  }

  function isTesterViewerPage() {
    const path = (window.location.pathname || '').toLowerCase();
    return path.includes('/tester_viewer') || Boolean(document.querySelector('#equiptrkviewer-filter-form'));
  }

  function isTesterHistoryPage() {
    const path = (window.location.pathname || '').toLowerCase();
    return path.includes('/testerhist') || Boolean(document.querySelector('#equiptrkid-filter-form'));
  }

  function getRequiredFocusGroupForCell(cellKey) {
    if (!cellKey) return null;
    if (NI_CELLS.has(cellKey)) return 'INT NI';
    if (INT_5040_CELLS.has(cellKey)) return 'INT 5040';
    return null;
  }

  function matchesFocusGroupLabel(focusGroupSelect, expectedLabel) {
    if (!focusGroupSelect || !expectedLabel) return false;
    const upper = expectedLabel.trim().toUpperCase();
    const val = (focusGroupSelect.value || '').trim().toUpperCase();
    const selectedText = (focusGroupSelect.selectedOptions?.[0]?.textContent || '').trim().toUpperCase();
    return val === upper || selectedText === upper;
  }

  function syncFocusGroupToTarget(focusGroupSelect, targetLabel) {
    if (!focusGroupSelect || !targetLabel) return false;
    if (matchesFocusGroupLabel(focusGroupSelect, targetLabel)) return false;

    const upper = targetLabel.trim().toUpperCase();
    const targetOption = [...focusGroupSelect.options].find((opt) => {
      const v = (opt.value || '').trim().toUpperCase();
      const t = (opt.textContent || '').trim().toUpperCase();
      return v === upper || t === upper;
    });
    if (!targetOption) return false;

    focusGroupSelect.value = targetOption.value;
    focusGroupSelect._syncCustomUi?.();
    focusGroupSelect.dispatchEvent(new Event('change', { bubbles: true }));

    const form = focusGroupSelect.closest('form') || document.querySelector('#equiptrkviewer-filter-form');
    const submitBtn = form?.querySelector('#edit-btn-view, input[type="submit"][value="Go"], button[type="submit"]');
    if (submitBtn) {
      submitBtn.click();
    } else if (form && typeof form.requestSubmit === 'function') {
      form.requestSubmit();
    }
    return true;
  }

  function getColumnIndex(table, possibleHeaders) {
    if (!table) return -1;
    const headerRow = table.querySelector('tr');
    if (!headerRow) return -1;
    const headers = [...headerRow.querySelectorAll('th')].map((th) =>
      th.textContent.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
    );
    for (const target of possibleHeaders) {
      const idx = headers.indexOf(target.toLowerCase());
      if (idx !== -1) return idx;
    }
    return -1;
  }

  function extractCellText(row, colIdx) {
    if (colIdx < 0 || !row.cells[colIdx]) return '';
    const cell = row.cells[colIdx];
    const link = cell.querySelector('a');
    return (link ? link.textContent : cell.textContent)
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getDataRows(table) {
    if (!table) return [];
    return [...table.querySelectorAll('tr')].filter((row) => row.querySelectorAll('td').length > 0);
  }

  function removeScrapedRows(table) {
    if (!table) return;
    table.querySelectorAll('tr[data-cell-scraped="true"]').forEach((tr) => tr.remove());
  }

  // Export to namespace
  Object.assign(S, {
    CELL_KEYS,
    CELL_TESTER_MAP,
    NI_CELLS,
    INT_5040_CELLS,
    STSLM2_IDS,
    DEFAULT_CELL_SCHEDULE,
    CREW_PAIR_PRESETS,
    TECH_NAME_ALIASES,
    SCHEDULE_STORAGE_KEY,
    PRESET_STORAGE_KEY,
    CREW_SHIFT_STORAGE_KEY,
    CREW_GROUP_SCOPE_KEY,
    SHIFT_REPAIR_KEY,
    ACTIVE_TAB_STORAGE_KEY,
    BREAK_COVER_STORAGE_KEY,
    HIST_GROUP_STORAGE_KEY,
    HIST_SPAN_STORAGE_KEY,
    FULL_MODE_STORAGE_KEY,
    BG_GRADIENT_STORAGE_KEY,
    GLASS_STORAGE_KEY,
    HISTORY_INDEX_PATH,
    VIEWER_INDEX_PATH,
    TARGET_FOCUS_GROUPS,
    HEADER_BG_BANNER_URL,
    BG_GRADIENT_THEMES,
    BG_GRADIENT_CLASSES,
    KUDOS_QUOTES,
    KUDOS_PEEP_GIF_URL,
    DOWN_PEEP_GIF_URL,
    WARN_THRESHOLD_MINS,
    LONG_DOWN_THRESHOLD_MINS,
    QUOTE_ROTATE_INTERVAL_MS,
    USER_INTERACTION_GRACE_MS,
    LIVE_SCAN_INTERVAL_MS,
    ENDORSE_CONFIRM_MS,
    HISTORY_SCAN_CONCURRENCY,
    FOCUS_GROUP_CACHE_TTL_MS,
    CACHE_TTL_MS,
    FETCH_ERROR_COOLDOWN_MS,
    REMINDER_INTERVAL_MS,
    MECHANICAL_ALLOWED_REASONS,
    ELECTRICAL_EXCLUDED_REASONS,
    storageGet,
    storageSet,
    cloneDefaultSchedule,
    loadStoredSchedule,
    saveScheduleToStorage,
    applyCrewPresetImmediately,
    formatEffectiveOwner,
    formatCellLabel,
    getScopedCrewCellKeys,
    getScopedCrewDisplaySummary,
    getKnownMechanicNames,
    formatQuoteTemplate,
    markUserUiInteraction,
    isInUserInteractionGrace,
    normalizeTesterId,
    normalizeStatusText,
    normalizeReasonText,
    parseDurationMinutes,
    isMechanicalAttendableRow,
    buildNormalizedSet,
    getCellForTesterId,
    isTesterViewerPage,
    isTesterHistoryPage,
    getRequiredFocusGroupForCell,
    matchesFocusGroupLabel,
    syncFocusGroupToTarget,
    getColumnIndex,
    extractCellText,
    getDataRows,
    removeScrapedRows
  });
})();
