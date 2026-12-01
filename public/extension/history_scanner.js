/**
 * Statusphere LCT40 Cell Filter & Alerts - Module 4: history_scanner.js
 * Contains 12h shift interval telemetry, equipment history scraping,
 * repair aggregation by technician, and report generator.
 */
(() => {
  'use strict';

  const S = (window.StatusphereMech = window.StatusphereMech || {});

  function getCurrent12HourShiftInfo(nowMs = Date.now()) {
    const d = new Date(nowMs);
    const hour = d.getHours();
    const start = new Date(d);
    start.setMinutes(0, 0, 0);

    let shiftLabel = 'Day (9AM–9PM)';
    if (hour >= 9 && hour < 21) {
      start.setHours(9);
      shiftLabel = 'Day (9AM–9PM)';
    } else if (hour >= 21) {
      start.setHours(21);
      shiftLabel = 'Night (9PM–9AM)';
    } else {
      start.setDate(start.getDate() - 1);
      start.setHours(21);
      shiftLabel = 'Night (9PM–9AM)';
    }

    const shiftId = `${shiftLabel}|${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(start.getDate()).padStart(2, '0')}T${String(start.getHours()).padStart(2, '0')}`;
    return { shiftId, shiftLabel, shiftStartMs: start.getTime(), shiftEndMs: start.getTime() + 12 * 3600 * 1000 };
  }

  function isCrewConfirmedForCurrentShift() {
    return S.state.activeCrewShiftId === getCurrent12HourShiftInfo().shiftId;
  }

  function getHistoryWindowConfig(spanKey, nowMs = Date.now()) {
    const shift = getCurrent12HourShiftInfo(nowMs);
    switch (spanKey) {
      case 'PREV_SHIFT': {
        const endMs = shift.shiftStartMs - 1;
        const startMs = shift.shiftStartMs - 12 * 3600 * 1000;
        const prevShift = getCurrent12HourShiftInfo(startMs + 60000);
        return { spanKey, label: `Prev Shift: ${prevShift.shiftLabel}`, durHr: '24', startMs, endMs };
      }
      case '24H':
        return { spanKey, label: 'Last 24 Hours', durHr: '24', startMs: nowMs - 24 * 3600 * 1000, endMs: nowMs + 60000 };
      case '7D':
        return { spanKey, label: 'Last 7 Days', durHr: '168', startMs: nowMs - 7 * 24 * 3600 * 1000, endMs: nowMs + 60000 };
      case '14D':
        return { spanKey, label: 'Last 14 Days', durHr: '336', startMs: nowMs - 14 * 24 * 3600 * 1000, endMs: nowMs + 60000 };
      case 'CURRENT_SHIFT':
      default:
        return { spanKey: 'CURRENT_SHIFT', label: `Current Shift: ${shift.shiftLabel}`, durHr: '24', startMs: shift.shiftStartMs, endMs: shift.shiftEndMs };
    }
  }

  function parseTransDateMs(rawDateText, referenceMs = Date.now()) {
    if (!rawDateText) return null;
    const cleaned = String(rawDateText).replace(/\s+/g, ' ').trim();
    const refDate = new Date(referenceMs);

    const slashMatch = cleaned.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm)$/i);
    if (slashMatch) {
      const monthIdx = parseInt(slashMatch[1], 10) - 1;
      const day = parseInt(slashMatch[2], 10);
      let year = slashMatch[3] ? parseInt(slashMatch[3], 10) : refDate.getFullYear();
      if (year < 100) year += 2000;
      let hours = parseInt(slashMatch[4], 10);
      const minutes = parseInt(slashMatch[5], 10);
      const seconds = slashMatch[6] ? parseInt(slashMatch[6], 10) : 0;
      const meridiem = slashMatch[7].toLowerCase();
      if (hours === 12 && meridiem === 'am') hours = 0;
      else if (hours >= 1 && hours < 12 && meridiem === 'pm') hours += 12;
      const candidate = new Date(year, monthIdx, day, hours, minutes, seconds, 0);
      if (!slashMatch[3] && candidate.getTime() - referenceMs > 180 * 24 * 3600 * 1000) {
        candidate.setFullYear(year - 1);
      }
      return candidate.getTime();
    }

    const m = cleaned.match(/^(?:[A-Za-z]{3}\s+)?([A-Za-z]{3}),?\s*(\d{1,2}),\s*(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*|:)(am|pm)$/i);
    if (!m) {
      const parsed = Date.parse(cleaned);
      return Number.isNaN(parsed) ? null : parsed;
    }

    const monthMap = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
    const monthIdx = monthMap[m[1].toLowerCase()];
    if (monthIdx === undefined) return null;

    const day = parseInt(m[2], 10);
    let hours = parseInt(m[3], 10);
    const minutes = parseInt(m[4], 10);
    const seconds = m[5] ? parseInt(m[5], 10) : 0;
    const meridiem = m[6].toLowerCase();

    if (hours === 12 && meridiem === 'am') hours = 0;
    else if (hours >= 1 && hours < 12 && meridiem === 'pm') hours += 12;

    const year = refDate.getFullYear();
    const candidate = new Date(year, monthIdx, day, hours, minutes, seconds, 0);
    if (candidate.getTime() - referenceMs > 180 * 24 * 3600 * 1000) {
      candidate.setFullYear(year - 1);
    }
    return candidate.getTime();
  }

  function formatMinutesCompact(mins) {
    const val = Number(mins) || 0;
    const totalSecs = Math.round(val * 60);
    if (totalSecs < 60) return `${val.toFixed(2)}m (${totalSecs}s)`;
    const wholeMins = Math.floor(totalSecs / 60);
    const remSecs = totalSecs % 60;
    return `${val.toFixed(2)}m (${wholeMins}m ${remSecs}s)`;
  }

  function formatHoursAndMinutes(mins) {
    const val = Number(mins) || 0;
    const totalMins = Math.round(val);
    const hrs = Math.floor(totalMins / 60);
    const rem = totalMins % 60;
    return hrs <= 0 ? `${val.toFixed(2)} mins` : `${hrs}h ${rem}m (${val.toFixed(2)} mins)`;
  }

  function loadShiftRepairData() {
    const shift = getCurrent12HourShiftInfo();
    const fresh = {
      shiftId: shift.shiftId,
      shiftLabel: shift.shiftLabel,
      shiftStartMs: shift.shiftStartMs,
      activeIntervals: {},
      completedByTech: {}
    };
    try {
      const raw = window.localStorage.getItem(S.SHIFT_REPAIR_KEY);
      if (!raw) return fresh;
      const parsed = JSON.parse(raw);
      if (parsed.shiftId !== shift.shiftId) return fresh;
      return { ...fresh, activeIntervals: parsed.activeIntervals || {}, completedByTech: parsed.completedByTech || {} };
    } catch (_) {
      return fresh;
    }
  }

  function saveShiftRepairData(data) {
    try { window.localStorage.setItem(S.SHIFT_REPAIR_KEY, JSON.stringify(data)); } catch (_) {}
  }

  function resetCurrentShiftRepairData() {
    const shift = getCurrent12HourShiftInfo();
    const fresh = { shiftId: shift.shiftId, shiftLabel: shift.shiftLabel, shiftStartMs: shift.shiftStartMs, activeIntervals: {}, completedByTech: {} };
    saveShiftRepairData(fresh);
    return fresh;
  }

  function ensureTechFixBucket(data, techName) {
    const name = (techName || 'Unassigned').trim() || 'Unassigned';
    if (!data.completedByTech[name]) {
      data.completedByTech[name] = { fixes: 0, totalRepairMins: 0, intervals: [] };
    } else if (!Array.isArray(data.completedByTech[name].intervals)) {
      data.completedByTech[name].intervals = [];
    }
    return data.completedByTech[name];
  }

  function resolveTechForRow(empName, cellKey) {
    if (empName && !/^n\/?a$/i.test(empName) && !/^unassigned$/i.test(empName)) return empName.trim();
    if (S.state.breakCoverTech) return S.state.breakCoverTech;
    return S.formatEffectiveOwner(cellKey);
  }

  function matchTechToAssignedCell(techName) {
    const rawLower = (techName || '').toLowerCase();
    const tokens = new Set(rawLower.split(/[^a-z0-9]+/).filter(Boolean));
    for (const cellKey of S.getScopedCrewCellKeys()) {
      const owner = S.formatEffectiveOwner(cellKey).toLowerCase().replace(/^sir\s+/i, '').trim();
      if (!owner || owner === 'unassigned') continue;
      const ownerTokens = owner.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
      const matched = ownerTokens.some((ot) => {
        if (tokens.has(ot)) return true;
        const aliases = S.TECH_NAME_ALIASES[ot];
        return aliases ? aliases.some((al) => rawLower.includes(al)) : false;
      });
      if (matched) return cellKey;
    }
    return null;
  }

  function recordShiftTechTelemetry(mainTable, waitingTable) {
    const data = loadShiftRepairData();
    const nowMs = Date.now();
    const shiftStartMs = data.shiftStartMs;
    const seenNow = new Map();
    const shiftIntervalSums = new Map();

    [mainTable, waitingTable].filter(Boolean).forEach((table) => {
      const transColIdx = S.getColumnIndex(table, ['Trans Date', 'Transdate', 'Start Date']);
      const durColIdx = S.getColumnIndex(table, ['Duration (Min.)', 'Duration (mins)', 'Duration']);
      const statusColIdx = S.getColumnIndex(table, ['Status']);
      const reasonColIdx = S.getColumnIndex(table, ['Status Reason']);
      const causeColIdx = S.getColumnIndex(table, ['Cause Code', 'Causecode']);
      const empColIdx = S.getColumnIndex(table, ['Employee ID', 'Employeeid']);
      const testerHandlerColIdx = S.getColumnIndex(table, ['Tester/Handler ID', 'Tester ID']);
      const handlerColIdx = S.getColumnIndex(table, ['Handler ID']);
      const eventColIdx = S.getColumnIndex(table, ['Event Executed', 'Eventexecuted']);
      if (testerHandlerColIdx < 0) return;

      S.getDataRows(table).forEach((row) => {
        const rawTrans = transColIdx >= 0 ? S.extractCellText(row, transColIdx) : '';
        const rowTimeMs = parseTransDateMs(rawTrans, nowMs);
        if (rowTimeMs !== null && rowTimeMs < shiftStartMs) return;

        const rawTesterHandler = S.extractCellText(row, testerHandlerColIdx);
        const rawTesterId = rawTesterHandler.split('/')[0].trim() || rawTesterHandler;
        const normTesterId = S.normalizeTesterId(rawTesterId);
        const cellKey = S.getCellForTesterId(normTesterId) || 'CELL4';
        const status = S.normalizeStatusText(S.extractCellText(row, statusColIdx) || '');
        const reason = S.extractCellText(row, reasonColIdx) || '';
        const causeCode = S.extractCellText(row, causeColIdx) || '';
        const durMins = durColIdx >= 0 ? S.parseDurationMinutes(S.extractCellText(row, durColIdx)) : 0;
        const handlerId = handlerColIdx >= 0 && S.extractCellText(row, handlerColIdx)
          ? S.extractCellText(row, handlerColIdx)
          : (rawTesterHandler.includes('/') ? rawTesterHandler.split('/')[1].trim() : 'N/A');
        const eventExecuted = (eventColIdx >= 0 ? S.extractCellText(row, eventColIdx) : '').toLowerCase();
        const empName = empColIdx >= 0 ? S.extractCellText(row, empColIdx) : '';
        const tech = resolveTechForRow(empName, cellKey);

        const isMechDown = S.isMechanicalAttendableRow(status, reason, causeCode);
        const isTrailingStandby = /standby/i.test(status) && /dt\s*transition/i.test(reason + ' ' + causeCode);
        if (!isMechDown && !isTrailingStandby) return;

        const intervalKey = `${cellKey}|${normTesterId}|${handlerId}`;
        const existingSum = shiftIntervalSums.get(intervalKey);
        const isWaiting = eventExecuted.includes('waiting') || /waiting/i.test(status);

        if (!existingSum) {
          shiftIntervalSums.set(intervalKey, { tech, cellKey, testerId: rawTesterId, handlerId, sumMins: durMins, isAck: !isWaiting && isMechDown });
        } else {
          existingSum.sumMins = Math.max(existingSum.sumMins, durMins);
          if (isMechDown && !isWaiting) existingSum.isAck = true;
          if (empName && !/^n\/?a$/i.test(empName)) existingSum.tech = empName.trim();
        }
      });
    });

    shiftIntervalSums.forEach((info, intervalKey) => {
      seenNow.set(intervalKey, info);
      const existing = data.activeIntervals[intervalKey];
      if (!existing) {
        data.activeIntervals[intervalKey] = {
          tech: info.tech,
          cellKey: info.cellKey,
          testerId: info.testerId,
          handlerId: info.handlerId,
          ackedAtMs: info.isAck ? nowMs : null,
          lastSeenMs: nowMs,
          clearedSinceMs: null,
          intervalMins: info.sumMins
        };
      } else {
        existing.tech = S.state.breakCoverTech && /^Unassigned$/i.test(info.tech) ? S.state.breakCoverTech : info.tech;
        existing.lastSeenMs = nowMs;
        existing.clearedSinceMs = null;
        existing.intervalMins = Math.max(existing.intervalMins || 0, info.sumMins);
        if (info.isAck && !existing.ackedAtMs) existing.ackedAtMs = nowMs;
      }
    });

    Object.keys(data.activeIntervals).forEach((intervalKey) => {
      if (!seenNow.has(intervalKey)) {
        const iv = data.activeIntervals[intervalKey];
        if (!iv.clearedSinceMs) {
          iv.clearedSinceMs = nowMs;
          return;
        }
        if (nowMs - iv.clearedSinceMs >= S.ENDORSE_CONFIRM_MS) {
          const anchorMs = iv.ackedAtMs || iv.lastSeenMs || nowMs;
          const fallbackMins = Math.max(0.01, (nowMs - anchorMs) / 60000);
          const repairMins = iv.intervalMins && iv.intervalMins > 0 ? iv.intervalMins : fallbackMins;
          const bucket = ensureTechFixBucket(data, iv.tech);
          bucket.fixes += 1;
          bucket.totalRepairMins = Number(((bucket.totalRepairMins || 0) + repairMins).toFixed(4));
          bucket.intervals.push({ testerId: iv.testerId, handlerId: iv.handlerId, cellKey: iv.cellKey, durationMins: repairMins });
          delete data.activeIntervals[intervalKey];
        }
      }
    });

    saveShiftRepairData(data);
    return data;
  }

  function getHistoryGroupOptions() {
    const scopedKeys = S.getScopedCrewCellKeys();
    const opts = [
      { value: 'OUR_GROUPS', label: 'Our Groups (INT LCT40 + INT NI + INT 5040)' },
      { value: 'FG_INT_LCT40', label: 'Focus Group: INT LCT40' },
      { value: 'FG_INT_NI', label: 'Focus Group: INT NI' },
      { value: 'FG_INT_5040', label: 'Focus Group: INT 5040' },
      { value: 'ACTIVE_CELLS', label: 'Active Cells Only (Cell 1–3)' },
      { value: 'CELL1', label: `Cell 1 (${S.formatEffectiveOwner('CELL1')})` },
      { value: 'CELL2', label: `Cell 2 (${S.formatEffectiveOwner('CELL2')})` },
      { value: 'CELL3', label: `Cell 3 (${S.formatEffectiveOwner('CELL3')})` },
      { value: 'CELL6', label: `Cell 6 (${S.formatEffectiveOwner('CELL6')})` },
      { value: 'CELL7', label: `Cell 7 (${S.formatEffectiveOwner('CELL7')})` },
      { value: 'CELL8', label: `Cell 8 (${S.formatEffectiveOwner('CELL8')})` }
    ];
    if (scopedKeys[0] === 'CELL6') {
      opts.splice(5, 0, { value: 'CELLS_6_8', label: 'Cells 6–8 (INT 5040)' });
    }
    if (S.isTesterHistoryPage()) {
      const cur = document.querySelector('#edit-tester-id')?.value || 'Current';
      opts.unshift({ value: 'CURRENT_TESTER', label: `Current Page (${cur})` });
    }
    return opts;
  }

  function extractHistoryFormMeta(doc) {
    const form = doc.querySelector('#equiptrkid-filter-form') || doc.querySelector('form[data-drupal-selector="equiptrkid-filter-form"]');
    const rawAction = form?.getAttribute('action') || S.HISTORY_INDEX_PATH;
    const actionUrl = new URL(rawAction, window.location.origin).toString();
    const formBuildId = form?.querySelector('input[name="form_build_id"]')?.value || '';
    const formId = form?.querySelector('input[name="form_id"]')?.value || 'equiptrkId_filter_form';
    const select = doc.querySelector('#edit-tester-id');
    const testerOptions = select
      ? [...select.querySelectorAll('option')].map((o) => (o.value || o.textContent || '').trim()).filter(Boolean)
      : [];
    const normalizedToOption = new Map();
    testerOptions.forEach((optVal) => {
      normalizedToOption.set(S.normalizeTesterId(optVal), optVal);
      normalizedToOption.set(optVal.toUpperCase(), optVal);
    });
    const selectedTester = select?.querySelector('option[selected]')?.value || select?.value || '';
    return { actionUrl, formBuildId, formId, testerOptions, normalizedToOption, selectedTester };
  }

  async function fetchHistoryIndexMeta(preferCurrentDoc = false) {
    if (preferCurrentDoc && S.isTesterHistoryPage()) {
      const meta = extractHistoryFormMeta(document);
      if (meta.formBuildId && meta.testerOptions.length) return meta;
    }
    const resp = await fetch(new URL(S.HISTORY_INDEX_PATH, window.location.origin).toString(), {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store'
    });
    if (!resp.ok) throw new Error(`History page GET failed (${resp.status})`);
    return extractHistoryFormMeta(new DOMParser().parseFromString(await resp.text(), 'text/html'));
  }

  async function fetchFocusGroupTesterIds(targetGroups, historyMeta) {
    const now = Date.now();
    const uncached = targetGroups.filter(
      (g) => !S.state.focusGroupTesterCache[g] || now - S.state.focusGroupTesterCache[g].ts >= S.FOCUS_GROUP_CACHE_TTL_MS
    );

    if (uncached.length > 0) {
      const viewerUrl = new URL(S.VIEWER_INDEX_PATH, window.location.origin).toString();
      const getViewerForm = async () => {
        const resp = await fetch(viewerUrl, { method: 'GET', credentials: 'same-origin', cache: 'no-store' });
        if (!resp.ok) throw new Error(`Viewer GET failed (${resp.status})`);
        return new DOMParser().parseFromString(await resp.text(), 'text/html');
      };

      const extractViewerTesterIds = (doc) => {
        const ids = [];
        ['#table_viewer', '#table_viewer_waiting'].forEach((sel) => {
          const table = doc.querySelector(sel);
          if (!table) return;
          const tIdx = S.getColumnIndex(table, ['Tester ID', 'Tester/Handler ID']);
          if (tIdx < 0) return;
          S.getDataRows(table).forEach((row) => {
            const raw = S.extractCellText(row, tIdx).split('/')[0].trim();
            if (raw) ids.push(raw);
          });
        });
        return [...new Set(ids)];
      };

      try {
        const getDoc = await getViewerForm();
        const form = getDoc.querySelector('#equiptrkviewer-filter-form');
        const actionUrl = new URL(form?.getAttribute('action') || S.VIEWER_INDEX_PATH, window.location.origin).toString();
        let formBuildId = form?.querySelector('input[name="form_build_id"]')?.value || '';
        const formId = form?.querySelector('input[name="form_id"]')?.value || 'equiptrkviewer_filter_form';
        const typeSelect = getDoc.querySelector('#edit-tester-type');
        const typeOptions = typeSelect
          ? [...typeSelect.querySelectorAll('option')].map((o) => ({
              val: (o.value || '').trim(),
              txt: (o.textContent || '').trim()
            }))
          : [];

        const findOptionVal = (targetLabel) => {
          const upper = targetLabel.toUpperCase();
          const exact = typeOptions.find((o) => o.val.toUpperCase() === upper || o.txt.toUpperCase() === upper);
          return exact ? exact.val : targetLabel;
        };

        const defaultMultiParams = [];
        if (form) {
          form.querySelectorAll('select[multiple]').forEach((sel) => {
            [...sel.querySelectorAll('option[selected]')].forEach((opt) => {
              if (sel.name && opt.value) defaultMultiParams.push([sel.name, opt.value]);
            });
          });
        }

        for (const groupLabel of uncached) {
          const optVal = findOptionVal(groupLabel);
          const postGroup = async (buildId) => {
            const body = new URLSearchParams();
            body.set('tester_type', optVal);
            body.set('cause_code', '');
            defaultMultiParams.forEach(([k, v]) => body.append(k, v));
            body.set('op', 'Go');
            if (buildId) body.set('form_build_id', buildId);
            body.set('form_id', formId);

            const postResp = await fetch(actionUrl, {
              method: 'POST',
              credentials: 'same-origin',
              cache: 'no-store',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: body.toString()
            });
            if (!postResp.ok) throw new Error(`Viewer POST failed (${postResp.status}) for ${groupLabel}`);
            return new DOMParser().parseFromString(await postResp.text(), 'text/html');
          };

          let postDoc = await postGroup(formBuildId);
          const nextBuildId = postDoc.querySelector('#equiptrkviewer-filter-form input[name="form_build_id"]')?.value;
          if (nextBuildId) formBuildId = nextBuildId;

          const extracted = extractViewerTesterIds(postDoc);
          S.state.focusGroupTesterCache[groupLabel] = { ts: Date.now(), ids: extracted };
        }
      } catch (err) {
        // Fallback to static mapping if viewer fetch fails
      }
    }

    const testerToGroup = new Map();
    const combinedRaw = [];

    targetGroups.forEach((groupLabel) => {
      const ids = S.state.focusGroupTesterCache[groupLabel]?.ids || [];
      ids.forEach((rawId) => {
        const norm = S.normalizeTesterId(rawId);
        if (!testerToGroup.has(norm)) testerToGroup.set(norm, groupLabel);
        combinedRaw.push(rawId);
      });
    });

    if (targetGroups.includes('INT LCT40')) {
      [...S.CELL_TESTER_MAP.CELL1, ...S.CELL_TESTER_MAP.CELL2, ...S.CELL_TESTER_MAP.CELL3]
        .filter((id) => /LCT$/i.test(id))
        .forEach((id) => {
          const norm = S.normalizeTesterId(id);
          if (!testerToGroup.has(norm)) testerToGroup.set(norm, 'INT LCT40');
          combinedRaw.push(id);
        });
    }
    if (targetGroups.includes('INT NI')) {
      [...S.STSLM2_IDS, ...S.CELL_TESTER_MAP.CELL4, ...S.CELL_TESTER_MAP.CELL5].forEach((id) => {
        const norm = S.normalizeTesterId(id);
        if (!testerToGroup.has(norm)) testerToGroup.set(norm, 'INT NI');
        combinedRaw.push(id);
      });
    }
    if (targetGroups.includes('INT 5040')) {
      [...S.CELL_TESTER_MAP.CELL6, ...S.CELL_TESTER_MAP.CELL7, ...S.CELL_TESTER_MAP.CELL8].forEach((id) => {
        const norm = S.normalizeTesterId(id);
        if (!testerToGroup.has(norm)) testerToGroup.set(norm, 'INT 5040');
        combinedRaw.push(id);
      });
    }

    const mappedSet = new Set();
    const result = [];
    combinedRaw.forEach((rawId) => {
      const norm = S.normalizeTesterId(rawId);
      const exact = historyMeta?.normalizedToOption.get(norm) || historyMeta?.normalizedToOption.get(rawId.toUpperCase()) || rawId;
      if (historyMeta?.testerOptions?.length && !historyMeta.normalizedToOption.has(norm) && !historyMeta.normalizedToOption.has(rawId.toUpperCase())) {
        return;
      }
      if (!mappedSet.has(exact)) {
        mappedSet.add(exact);
        result.push(exact);
      }
    });

    return { testers: result, testerToGroup };
  }

  /**
   * Resolves the list of tester IDs to scan based on the user's selected group.
   * FIX: This was missing in the original monolithic script causing errors!
   */
  async function resolveTesterListForGroup(groupKey, initialMeta) {
    let targetGroups = [];
    let explicitTesters = [];
    const testerToGroup = new Map();

    if (groupKey === 'OUR_GROUPS') {
      targetGroups = ['INT LCT40', 'INT NI', 'INT 5040'];
    } else if (groupKey === 'FG_INT_LCT40') {
      targetGroups = ['INT LCT40'];
    } else if (groupKey === 'FG_INT_NI') {
      targetGroups = ['INT NI'];
    } else if (groupKey === 'FG_INT_5040') {
      targetGroups = ['INT 5040'];
    } else if (groupKey === 'ACTIVE_CELLS') {
      explicitTesters = [...S.CELL_TESTER_MAP.CELL1, ...S.CELL_TESTER_MAP.CELL2, ...S.CELL_TESTER_MAP.CELL3];
    } else if (groupKey === 'CELLS_6_8') {
      explicitTesters = [...S.CELL_TESTER_MAP.CELL6, ...S.CELL_TESTER_MAP.CELL7, ...S.CELL_TESTER_MAP.CELL8];
    } else if (S.CELL_TESTER_MAP[groupKey]) {
      explicitTesters = [...S.CELL_TESTER_MAP[groupKey]];
    } else if (groupKey === 'CURRENT_TESTER') {
      const cur = document.querySelector('#edit-tester-id')?.value || initialMeta?.selectedTester;
      if (cur) explicitTesters = [cur];
    } else {
      targetGroups = ['INT LCT40', 'INT NI', 'INT 5040'];
    }

    if (targetGroups.length > 0) {
      return await fetchFocusGroupTesterIds(targetGroups, initialMeta);
    }

    const result = [];
    const seen = new Set();
    explicitTesters.forEach((rawId) => {
      const norm = S.normalizeTesterId(rawId);
      const exact = initialMeta?.normalizedToOption.get(norm) || initialMeta?.normalizedToOption.get(rawId.toUpperCase()) || rawId;
      if (!seen.has(exact)) {
        seen.add(exact);
        result.push(exact);
        const cell = S.getCellForTesterId(norm) || 'OTHER';
        testerToGroup.set(norm, cell);
      }
    });

    return { testers: result, testerToGroup };
  }

  async function fetchSingleTesterHistoryDoc(testerOptionValue, durHr, metaState) {
    const postOnce = async (meta) => {
      const body = new URLSearchParams();
      body.set('tester_id', testerOptionValue);
      body.set('dur_hr', String(durHr));
      body.set('text_search', '');
      body.set('op', 'Go');
      if (meta.formBuildId) body.set('form_build_id', meta.formBuildId);
      body.set('form_id', meta.formId || 'equiptrkId_filter_form');

      // 8 second timeout to avoid indefinite hanging
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      try {
        const resp = await fetch(meta.actionUrl, {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        if (!resp.ok) throw new Error(`POST failed (${resp.status}) for ${testerOptionValue}`);
        return new DOMParser().parseFromString(await resp.text(), 'text/html');
      } catch (e) {
        clearTimeout(timeoutId);
        throw e;
      }
    };

    let doc = await postOnce(metaState.meta);
    let returnedMeta = extractHistoryFormMeta(doc);

    if (returnedMeta.selectedTester && S.normalizeTesterId(returnedMeta.selectedTester) !== S.normalizeTesterId(testerOptionValue)) {
      metaState.meta = await fetchHistoryIndexMeta(false);
      doc = await postOnce(metaState.meta);
      returnedMeta = extractHistoryFormMeta(doc);
    }
    if (returnedMeta.formBuildId) metaState.meta.formBuildId = returnedMeta.formBuildId;
    return doc;
  }

  function parseTesterHistoryDoc(doc, fallbackTesterId, windowStartMs, windowEndMs, nowMs = Date.now(), testerToGroup = null) {
    const table = doc.querySelector('table.testerhist');
    if (!table) return { fixes: [], activeRepairs: [] };

    const transColIdx = S.getColumnIndex(table, ['Trans Date', 'Transdate', 'Start Date']);
    const durColIdx = S.getColumnIndex(table, ['Duration (Min.)', 'Duration (mins)', 'Duration']);
    const statusColIdx = S.getColumnIndex(table, ['Status']);
    const reasonColIdx = S.getColumnIndex(table, ['Status Reason']);
    const causeColIdx = S.getColumnIndex(table, ['Cause Code', 'Causecode']);
    const commentsColIdx = S.getColumnIndex(table, ['Comments']);
    const empColIdx = S.getColumnIndex(table, ['Employee ID', 'Employeeid']);
    const testerHandlerColIdx = S.getColumnIndex(table, ['Tester/Handler ID', 'Tester ID']);
    const eventColIdx = S.getColumnIndex(table, ['Event Executed', 'Eventexecuted']);
    const stageColIdx = S.getColumnIndex(table, ['Stage Name']);
    const repairColIdx = S.getColumnIndex(table, ['Repair Code']);

    const rows = S.getDataRows(table).slice().reverse();
    const fixes = [];
    let episodeTechDurs = Object.create(null);
    let episodeTechOrder = [];
    let currentProgress = null;

    const resetEpisode = () => {
      episodeTechDurs = Object.create(null);
      episodeTechOrder = [];
      currentProgress = null;
    };

    rows.forEach((row) => {
      const rawTrans = transColIdx >= 0 ? S.extractCellText(row, transColIdx) : '';
      const rowTimeMs = parseTransDateMs(rawTrans, nowMs);
      const durMins = durColIdx >= 0 ? S.parseDurationMinutes(S.extractCellText(row, durColIdx)) : 0;
      const status = S.normalizeStatusText(statusColIdx >= 0 ? S.extractCellText(row, statusColIdx) : '');
      const reason = reasonColIdx >= 0 ? S.extractCellText(row, reasonColIdx) : '';
      const causeCode = causeColIdx >= 0 ? S.extractCellText(row, causeColIdx) : '';
      const comments = commentsColIdx >= 0 ? S.extractCellText(row, commentsColIdx) : '';
      const empName = (empColIdx >= 0 ? S.extractCellText(row, empColIdx) : '').trim();
      const rawTesterHandler = testerHandlerColIdx >= 0 ? S.extractCellText(row, testerHandlerColIdx) : fallbackTesterId;
      const testerId = (rawTesterHandler.split('/')[0] || fallbackTesterId || '').trim();
      const handlerId = rawTesterHandler.includes('/') ? rawTesterHandler.split('/')[1].trim() : 'N/A';
      const normTesterId = S.normalizeTesterId(testerId || fallbackTesterId);
      const cellKey = S.getCellForTesterId(normTesterId) || testerToGroup?.get(normTesterId) || 'OTHER';
      const eventExecuted = (eventColIdx >= 0 ? S.extractCellText(row, eventColIdx) : '').trim().toLowerCase();
      const stageName = (stageColIdx >= 0 ? S.extractCellText(row, stageColIdx) : '').trim().toUpperCase();
      const repairCode = (repairColIdx >= 0 ? S.extractCellText(row, repairColIdx) : '').trim().toUpperCase();

      const isMech = S.isMechanicalAttendableRow(status, reason, causeCode);
      if (!isMech) {
        if (eventExecuted !== 'equipmentsetstatus' || status !== 'UMAINT') resetEpisode();
        return;
      }

      if (eventExecuted === 'waiting' || stageName === 'REASSIGN') {
        currentProgress = null;
        return;
      }

      if (eventExecuted === 'jobprogress') {
        const techName = empName && !/^n\/?a$/i.test(empName) ? empName : 'Unassigned';
        if (!Object.prototype.hasOwnProperty.call(episodeTechDurs, techName)) {
          episodeTechDurs[techName] = 0;
          episodeTechOrder.push(techName);
        }
        episodeTechDurs[techName] = Number((episodeTechDurs[techName] + durMins).toFixed(4));

        if (!currentProgress || currentProgress.tech !== techName) {
          currentProgress = {
            tech: techName,
            cellKey,
            testerId: testerId || fallbackTesterId,
            handlerId,
            reason: reason || causeCode || 'Mechanical',
            causeCode,
            startText: rawTrans,
            lastMs: rowTimeMs,
            durationMins: durMins
          };
        } else {
          currentProgress.durationMins = Number((currentProgress.durationMins + durMins).toFixed(4));
          currentProgress.lastMs = rowTimeMs ?? currentProgress.lastMs;
          if (causeCode) currentProgress.causeCode = causeCode;
        }
        return;
      }

      if (eventExecuted === 'jobcomplete') {
        const isEndorsed = stageName === 'ENDORSE' || repairCode.includes('ENDORSED TO OTHER GROUP');
        if (isEndorsed) {
          resetEpisode();
          return;
        }

        const techName = empName && !/^n\/?a$/i.test(empName)
          ? empName
          : (currentProgress?.tech || episodeTechOrder[episodeTechOrder.length - 1] || 'Unassigned');

        const techDur = Object.prototype.hasOwnProperty.call(episodeTechDurs, techName)
          ? episodeTechDurs[techName]
          : (currentProgress?.durationMins || durMins);

        const inWindow = rowTimeMs === null || (rowTimeMs >= windowStartMs && rowTimeMs <= windowEndMs);
        if (inWindow) {
          fixes.push({
            tech: techName,
            cellKey,
            testerId: testerId || fallbackTesterId,
            handlerId,
            reason: reason || causeCode || 'Mechanical',
            causeCode,
            repairCode,
            comments,
            durationMins: Number((techDur || 0).toFixed(2)),
            completedAtMs: rowTimeMs,
            completedAtText: rawTrans
          });
        }
        resetEpisode();
      }
    });

    const activeRepairs = [];
    if (currentProgress) {
      const inWindow = currentProgress.lastMs === null || (currentProgress.lastMs >= windowStartMs && currentProgress.lastMs <= windowEndMs);
      if (inWindow) {
        activeRepairs.push({
          ...currentProgress,
          totalEpisodeMins: Number((episodeTechDurs[currentProgress.tech] ?? currentProgress.durationMins ?? 0).toFixed(2))
        });
      }
    }

    return { fixes, activeRepairs };
  }

  function aggregateHistoryResults(allFixes, allActiveRepairs, testersScannedCount, errors) {
    const byTech = Object.create(null);
    const byTester = Object.create(null);
    let totalFixes = 0;
    let totalRepairMins = 0;

    allFixes.forEach((fix) => {
      totalFixes += 1;
      totalRepairMins = Number((totalRepairMins + (fix.durationMins || 0)).toFixed(4));

      if (!byTech[fix.tech]) {
        byTech[fix.tech] = { tech: fix.tech, fixes: 0, totalRepairMins: 0, avgRepairMins: 0, items: [] };
      }
      const tb = byTech[fix.tech];
      tb.fixes += 1;
      tb.totalRepairMins = Number((tb.totalRepairMins + (fix.durationMins || 0)).toFixed(4));
      tb.avgRepairMins = tb.fixes > 0 ? Number((tb.totalRepairMins / tb.fixes).toFixed(2)) : 0;
      tb.items.push(fix);

      if (!byTester[fix.testerId]) {
        byTester[fix.testerId] = { testerId: fix.testerId, cellKey: fix.cellKey, fixes: 0, totalRepairMins: 0 };
      }
      byTester[fix.testerId].fixes += 1;
      byTester[fix.testerId].totalRepairMins = Number((byTester[fix.testerId].totalRepairMins + (fix.durationMins || 0)).toFixed(4));
    });

    Object.values(byTech).forEach((tb) => tb.items.sort((a, b) => (b.completedAtMs || 0) - (a.completedAtMs || 0)));

    const sortedTechs = Object.values(byTech).sort((a, b) => (b.fixes !== a.fixes ? b.fixes - a.fixes : b.totalRepairMins - a.totalRepairMins));
    const sortedTesters = Object.values(byTester).sort((a, b) => (b.fixes !== a.fixes ? b.fixes - a.fixes : b.totalRepairMins - a.totalRepairMins));

    return {
      totalFixes,
      totalRepairMins: Number(totalRepairMins.toFixed(2)),
      avgRepairMins: totalFixes > 0 ? Number((totalRepairMins / totalFixes).toFixed(2)) : 0,
      techCount: sortedTechs.length,
      testersScanned: testersScannedCount,
      byTech: sortedTechs,
      byTester: sortedTesters,
      activeRepairs: allActiveRepairs,
      errors
    };
  }

  function refreshCurrentHistoryPageSummaryOnly() {
    if (!S.isTesterHistoryPage()) return null;
    const nowMs = Date.now();
    const win = getHistoryWindowConfig(S.state.selectedHistSpan, nowMs);
    const currentTester = document.querySelector('#edit-tester-id')?.value || '';
    const { fixes, activeRepairs } = parseTesterHistoryDoc(document, currentTester, win.startMs, win.endMs, nowMs);
    const summary = aggregateHistoryResults(fixes, activeRepairs, currentTester ? 1 : 0, []);
    S.state.historyScanState = {
      isScanning: false,
      progressDone: 1,
      progressTotal: 1,
      currentTesterLabel: currentTester,
      lastScannedAt: nowMs,
      groupKey: 'CURRENT_TESTER',
      spanKey: win.spanKey,
      windowLabel: win.label,
      summary,
      errorMessage: ''
    };
    return S.state.historyScanState;
  }

  async function scanHistoryMechanicalFixes(groupKey = S.state.selectedHistGroup, spanKey = S.state.selectedHistSpan) {
    const runId = ++S.state.historyScanRunId;
    const nowMs = Date.now();
    const win = getHistoryWindowConfig(spanKey, nowMs);

    if (groupKey === 'CURRENT_TESTER' && S.isTesterHistoryPage()) {
      const selectedDur = document.querySelector('#edit-dur-hr')?.value || '';
      const currentTester = document.querySelector('#edit-tester-id')?.value || '';
      if (!selectedDur || Number(selectedDur) >= Number(win.durHr)) {
        refreshCurrentHistoryPageSummaryOnly();
        if (S.updateHistoryDockLabel) S.updateHistoryDockLabel();
        if (S.state.isScheduleManagerOpen && S.state.activeManagerTab === 'tally' && S.renderScheduleManagerPanel) {
          S.renderScheduleManagerPanel();
        }
        return S.state.historyScanState;
      }
      groupKey = currentTester ? 'CURRENT_TESTER' : 'OUR_GROUPS';
    }

    S.state.historyScanState = {
      ...S.state.historyScanState,
      isScanning: true,
      progressDone: 0,
      progressTotal: 0,
      currentTesterLabel: 'Fetching group testers...',
      groupKey,
      spanKey: win.spanKey,
      windowLabel: win.label,
      errorMessage: ''
    };
    if (S.state.isScheduleManagerOpen && S.state.activeManagerTab === 'tally' && S.renderScheduleManagerPanel) {
      S.renderScheduleManagerPanel();
    }

    try {
      const initialMeta = await fetchHistoryIndexMeta(true);
      if (runId !== S.state.historyScanRunId) return null;

      const metaState = { meta: initialMeta };
      const { testers, testerToGroup } = await resolveTesterListForGroup(groupKey, initialMeta);
      if (runId !== S.state.historyScanRunId) return null;

      if (!testers.length) {
        S.state.historyScanState = {
          isScanning: false,
          progressDone: 0,
          progressTotal: 0,
          currentTesterLabel: '',
          lastScannedAt: Date.now(),
          groupKey,
          spanKey: win.spanKey,
          windowLabel: win.label,
          summary: aggregateHistoryResults([], [], 0, []),
          errorMessage: 'No testers matched the selected group.'
        };
        if (S.updateHistoryDockLabel) S.updateHistoryDockLabel();
        if (S.state.isScheduleManagerOpen && S.state.activeManagerTab === 'tally' && S.renderScheduleManagerPanel) {
          S.renderScheduleManagerPanel();
        }
        return S.state.historyScanState;
      }

      S.state.historyScanState.progressTotal = testers.length;
      updateHistoryScanProgressUi();

      const allFixes = [];
      const allActiveRepairs = [];
      const errors = [];
      let doneCount = 0;

      const currentDocTester = S.isTesterHistoryPage() ? document.querySelector('#edit-tester-id')?.value || '' : '';
      const currentDocDur = S.isTesterHistoryPage() ? Number(document.querySelector('#edit-dur-hr')?.value || 0) : 0;

      let cursor = 0;
      const worker = async () => {
        while (cursor < testers.length) {
          if (runId !== S.state.historyScanRunId) return;
          const testerId = testers[cursor++];
          S.state.historyScanState.currentTesterLabel = testerId;
          try {
            let doc;
            if (currentDocTester && S.normalizeTesterId(currentDocTester) === S.normalizeTesterId(testerId) && currentDocDur >= Number(win.durHr)) {
              doc = document;
            } else {
              doc = await fetchSingleTesterHistoryDoc(testerId, win.durHr, metaState);
            }
            if (runId !== S.state.historyScanRunId) return;
            const parsed = parseTesterHistoryDoc(doc, testerId, win.startMs, win.endMs, nowMs, testerToGroup);
            allFixes.push(...parsed.fixes);
            allActiveRepairs.push(...parsed.activeRepairs);
          } catch (err) {
            errors.push(`${testerId}: ${err?.message || 'Fetch error'}`);
          }
          doneCount += 1;
          S.state.historyScanState.progressDone = doneCount;
          updateHistoryScanProgressUi();
        }
      };

      const workers = [];
      for (let i = 0; i < Math.min(S.HISTORY_SCAN_CONCURRENCY, testers.length); i += 1) {
        workers.push(worker());
      }
      await Promise.all(workers);

      if (runId !== S.state.historyScanRunId) return null;

      S.state.historyScanState = {
        isScanning: false,
        progressDone: testers.length,
        progressTotal: testers.length,
        currentTesterLabel: '',
        lastScannedAt: Date.now(),
        groupKey,
        spanKey: win.spanKey,
        windowLabel: win.label,
        summary: aggregateHistoryResults(allFixes, allActiveRepairs, testers.length, errors),
        errorMessage: ''
      };
      if (S.updateHistoryDockLabel) S.updateHistoryDockLabel();
      if (S.state.isScheduleManagerOpen && S.state.activeManagerTab === 'tally' && S.renderScheduleManagerPanel) {
        S.renderScheduleManagerPanel();
      }
      return S.state.historyScanState;
    } catch (err) {
      if (runId !== S.state.historyScanRunId) return null;
      S.state.historyScanState = {
        ...S.state.historyScanState,
        isScanning: false,
        currentTesterLabel: '',
        errorMessage: err?.message || 'Failed to scan Equipment History.'
      };
      if (S.updateHistoryDockLabel) S.updateHistoryDockLabel();
      if (S.state.isScheduleManagerOpen && S.state.activeManagerTab === 'tally' && S.renderScheduleManagerPanel) {
        S.renderScheduleManagerPanel();
      }
      return S.state.historyScanState;
    }
  }

  function stopHistoryScan() {
    S.state.historyScanRunId += 1;
    S.state.historyScanState.isScanning = false;
    S.state.historyScanState.currentTesterLabel = '';
    if (S.state.isScheduleManagerOpen && S.state.activeManagerTab === 'tally' && S.renderScheduleManagerPanel) {
      S.renderScheduleManagerPanel();
    }
  }

  function updateHistoryScanProgressUi() {
    const el = document.getElementById('mech-hist-progress-label');
    if (el && S.state.historyScanState.isScanning) {
      el.textContent = S.state.historyScanState.progressTotal > 0
        ? `Scanning ${S.state.historyScanState.progressDone} / ${S.state.historyScanState.progressTotal} (${S.state.historyScanState.currentTesterLabel})...`
        : S.state.historyScanState.currentTesterLabel;
    }
  }

  function formatTagLabel(cellKey) {
    if (!cellKey || cellKey === 'OTHER') return 'Other';
    if (cellKey.startsWith('CELL')) return S.formatCellLabel(cellKey);
    return cellKey;
  }

  function buildShiftReportText(liveData) {
    if (S.state.historyScanState.summary) {
      const s = S.state.historyScanState.summary;
      const groupOpt = getHistoryGroupOptions().find((o) => o.value === S.state.historyScanState.groupKey);
      const groupName = groupOpt ? groupOpt.label : S.state.historyScanState.groupKey;
      const lines = [
        'Statusphere Mechanical Fixes Report',
        `Crew (${S.state.activeCrewPreset} • ${S.getScopedCrewDisplaySummary()})`,
        `Scope: ${groupName} (${s.testersScanned} tester(s)) | Window: ${S.state.historyScanState.windowLabel}`,
        `Total Fixes: ${s.totalFixes} | Total Repair Time: ${formatMinutesCompact(s.totalRepairMins)} | Avg/Fix: ${formatMinutesCompact(s.avgRepairMins)} | Techs: ${s.techCount}`
      ];

      if (s.byTech.length) {
        lines.push('--- Summed Fixes by Technician ---');
        s.byTech.forEach((tb, idx) => {
          const crewCell = matchTechToAssignedCell(tb.tech);
          const crewTag = crewCell ? ` [${S.formatCellLabel(crewCell)}]` : '';
          lines.push(`${idx + 1}. ${tb.tech}${crewTag}: ${tb.fixes} fix(es) | Total: ${formatMinutesCompact(tb.totalRepairMins)} | Avg: ${formatMinutesCompact(tb.avgRepairMins)}`);
          tb.items.forEach((iv) => {
            const cellLbl = formatTagLabel(iv.cellKey);
            const handlerLbl = iv.handlerId && iv.handlerId !== 'N/A' ? `/${iv.handlerId}` : '';
            const repLbl = iv.repairCode ? ` [${iv.repairCode}]` : '';
            lines.push(`   • ${iv.completedAtText} | ${cellLbl} ${iv.testerId}${handlerLbl} | ${iv.reason}${repLbl} — ${formatMinutesCompact(iv.durationMins)}`);
          });
        });
      } else {
        lines.push('No completed mechanical fixes found in this window.');
      }

      if (s.activeRepairs.length) {
        lines.push('--- Currently Active / In-Progress Repairs ---');
        s.activeRepairs.forEach((ar) => {
          lines.push(`• ${ar.tech} [${formatTagLabel(ar.cellKey)} ${ar.testerId}/${ar.handlerId}] — ${ar.reason} (${formatMinutesCompact(ar.totalEpisodeMins || ar.durationMins)} so far)`);
        });
      }

      if (s.errors.length) {
        lines.push(`--- Warnings (${s.errors.length}) ---`);
        s.errors.forEach((e) => lines.push(`• ${e}`));
      }
      return lines.join('\n');
    }

    const lines = [
      `Statusphere 12h Shift Fixes (${liveData.shiftLabel} from shift start)`,
      `Crew (${S.state.activeCrewPreset} • ${S.getScopedCrewDisplaySummary()})`,
      `Active Waiting: ${S.state.activeWaitingItems.length} | In Repair: ${S.state.activeAcknowledgedItems.length} | Long Down >=1h: ${S.state.activeLongDownItems.length}`
    ];

    Object.entries(liveData.completedByTech || {}).forEach(([tech, st]) => {
      const list = Array.isArray(st.intervals) ? st.intervals : [];
      const eachDur = list.length
        ? list.map((iv, idx) => `#${idx + 1} [${S.formatCellLabel(iv.cellKey || 'CELL4')} ${iv.testerId}/${iv.handlerId || 'N/A'}]: ${formatMinutesCompact(iv.durationMins)}`).join(', ')
        : formatMinutesCompact(st.totalRepairMins || 0);
      lines.push(`${tech}: ${st.fixes || 0} fix(es) — Durations: ${eachDur} | Total: ${formatMinutesCompact(st.totalRepairMins || 0)}`);
    });
    return lines.join('\n');
  }

  // Export to namespace
  Object.assign(S, {
    getCurrent12HourShiftInfo,
    isCrewConfirmedForCurrentShift,
    getHistoryWindowConfig,
    parseTransDateMs,
    formatMinutesCompact,
    formatHoursAndMinutes,
    loadShiftRepairData,
    saveShiftRepairData,
    resetCurrentShiftRepairData,
    ensureTechFixBucket,
    resolveTechForRow,
    matchTechToAssignedCell,
    recordShiftTechTelemetry,
    getHistoryGroupOptions,
    extractHistoryFormMeta,
    fetchHistoryIndexMeta,
    fetchFocusGroupTesterIds,
    resolveTesterListForGroup,
    fetchSingleTesterHistoryDoc,
    parseTesterHistoryDoc,
    aggregateHistoryResults,
    refreshCurrentHistoryPageSummaryOnly,
    scanHistoryMechanicalFixes,
    stopHistoryScan,
    updateHistoryScanProgressUi,
    formatTagLabel,
    buildShiftReportText
  });
})();
