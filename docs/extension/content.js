/**
 * Statusphere LCT40 Cell Filter & Mechanical Alerts
 * Module 6: Main Content Orchestrator & Live DOM Filter
 *
 * Coordinates live DOM observation, Cell 1–8 filtering, row renumbering,
 * STSLM2/INT NI row scraping, mechanical item evaluation, and alert rendering.
 */
(function () {
  'use strict';

  const S = (window.StatusphereMech = window.StatusphereMech || {});

  // Extract dependencies from S
  const {
    NI_CELLS,
    STSLM2_IDS,
    CACHE_TTL_MS = 60000,
    FETCH_ERROR_COOLDOWN_MS = 15000,
    VIEWER_INDEX_PATH = '/gt/equiptrkviewer/tester_viewer',
    LIVE_SCAN_INTERVAL_MS = 3000,
    LONG_DOWN_THRESHOLD_MINS = 60,
    normalizeTesterId,
    normalizeStatusText,
    normalizeReasonText,
    parseDurationMinutes,
    formatHoursAndMinutes,
    isMechanicalAttendableRow,
    buildNormalizedSet,
    getCellForTesterId,
    formatEffectiveOwner,
    resolveTechForRow,
    isTesterViewerPage,
    isTesterHistoryPage,
    getRequiredFocusGroupForCell,
    matchesFocusGroupLabel,
    syncFocusGroupToTarget,
    getColumnIndex,
    extractCellText,
    getDataRows,
    removeScrapedRows,
    upgradeSelectToCustom,
    ensureBgGradientDropdown,
    applyBgGradientTheme,
    renderMechanicalAlert,
    renderHistoryDock,
    refreshCurrentHistoryPageSummaryOnly,
    isInUserInteractionGrace,
    sendBrowserLongDownNotification,
    recordShiftTechTelemetry
  } = S;

  // Filter state
  let isApplyingFilter = false;
  let scheduledApplyTimer = null;
  let intNiCache = { cacheKey: '', timestamp: 0, mainRowsHtml: [], waitingRowsHtml: [], promise: null };
  let fetchErrorUntil = 0;
  let visibleRowCountMain = 0;
  let visibleRowCountWaiting = 0;

  /**
   * Extracts HTML of matching rows from a fetched document
   */
  function extractMatchingRowHtmls(doc, tableSelector, allowedSet) {
    const table = doc.querySelector(tableSelector);
    if (!table) return [];
    const testerColIdx = getColumnIndex(table, ['Tester ID']);
    if (testerColIdx < 0) return [];
    return getDataRows(table)
      .filter((row) => allowedSet.has(normalizeTesterId(extractCellText(row, testerColIdx))))
      .map((row) => row.outerHTML);
  }

  /**
   * Fetches rows from another focus group if required (e.g. INT NI for Cell 4 & 5 or STSLM2)
   */
  async function fetchGroupScrapedRows(groupLabel, allowedSet) {
    const empty = { mainRowsHtml: [], waitingRowsHtml: [] };
    if (!isTesterViewerPage || !isTesterViewerPage() || !allowedSet || !allowedSet.size || !groupLabel) return empty;

    const now = Date.now();
    if (now < fetchErrorUntil) return empty;
    const cacheKey = `${groupLabel}|${[...allowedSet].sort().join(',')}`;
    if (intNiCache.promise) return intNiCache.promise;
    if (intNiCache.cacheKey === cacheKey && now - intNiCache.timestamp < CACHE_TTL_MS) {
      return { mainRowsHtml: intNiCache.mainRowsHtml, waitingRowsHtml: intNiCache.waitingRowsHtml };
    }

    intNiCache.promise = (async () => {
      try {
        const form = document.querySelector('#equiptrkviewer-filter-form');
        const rawAction = form?.getAttribute('action') || VIEWER_INDEX_PATH;
        const actionUrl = new URL(rawAction, window.location.origin).toString();

        const getResp = await fetch(actionUrl, { method: 'GET', credentials: 'same-origin', cache: 'no-store' });
        if (!getResp.ok) throw new Error(`GET failed ${getResp.status}`);

        const parser = new DOMParser();
        const getDoc = parser.parseFromString(await getResp.text(), 'text/html');
        const formBuildId = getDoc.querySelector('input[name="form_build_id"]')?.value || form?.querySelector('input[name="form_build_id"]')?.value || '';
        const formId = getDoc.querySelector('input[name="form_id"]')?.value || form?.querySelector('input[name="form_id"]')?.value || 'equiptrkviewer_filter_form';
        const typeSelect = getDoc.querySelector('#edit-tester-type');
        const upper = groupLabel.trim().toUpperCase();
        const optVal = [...(typeSelect?.options || [])].find((o) => {
          const v = (o.value || '').trim().toUpperCase();
          const t = (o.textContent || '').trim().toUpperCase();
          return v === upper || t === upper;
        })?.value || groupLabel;

        const body = new URLSearchParams();
        body.set('tester_type', optVal);
        body.set('cause_code', '');
        body.set('op', 'Go');
        if (formBuildId) body.set('form_build_id', formBuildId);
        if (formId) body.set('form_id', formId);

        const postResp = await fetch(actionUrl, {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString()
        });
        if (!postResp.ok) throw new Error(`POST failed ${postResp.status}`);

        const postDoc = parser.parseFromString(await postResp.text(), 'text/html');
        const mainRowsHtml = extractMatchingRowHtmls(postDoc, '#table_viewer', allowedSet);
        const waitingRowsHtml = extractMatchingRowHtmls(postDoc, '#table_viewer_waiting', allowedSet);
        intNiCache = { cacheKey, timestamp: Date.now(), mainRowsHtml, waitingRowsHtml, promise: null };
        return { mainRowsHtml, waitingRowsHtml };
      } catch (err) {
        intNiCache.promise = null;
        fetchErrorUntil = Date.now() + FETCH_ERROR_COOLDOWN_MS;
        return empty;
      }
    })();

    return intNiCache.promise;
  }

  /**
   * Appends scraped foreign rows to the live table
   */
  function appendScrapedRows(table, rowHtmlList) {
    if (!table || !rowHtmlList || rowHtmlList.length === 0) return;
    const testerColIdx = getColumnIndex(table, ['Tester ID']);
    const existingIds = new Set(
      getDataRows(table)
        .filter((r) => r.getAttribute('data-cell-scraped') !== 'true')
        .map((r) => normalizeTesterId(extractCellText(r, testerColIdx)))
    );
    const tbody = table.querySelector('tbody') || table;
    const temp = document.createElement('tbody');

    rowHtmlList.forEach((html) => {
      temp.innerHTML = html;
      const newRow = temp.firstElementChild;
      if (!newRow) return;
      const normId = normalizeTesterId(extractCellText(newRow, testerColIdx));
      if (existingIds.has(normId)) return;
      newRow.setAttribute('data-cell-scraped', 'true');
      newRow.style.display = '';
      tbody.appendChild(newRow);
    });
  }

  /**
   * Applies selected cell filter visibility, renumbers ordinal column,
   * and updates waiting count in header
   */
  function renumberAndCountRows(table, selectedCell) {
    if (!table) return 0;
    const testerColIdx = getColumnIndex(table, ['Tester ID', 'Tester/Handler ID']);
    const rows = getDataRows(table);
    const allowedSet = buildNormalizedSet(selectedCell);
    let visibleCount = 0;

    rows.forEach((row) => {
      const isScraped = row.getAttribute('data-cell-scraped') === 'true';
      const rawCellText = extractCellText(row, testerColIdx);
      const normTesterId = normalizeTesterId(rawCellText.split('/')[0] || rawCellText);
      const isMatch =
        !allowedSet ||
        allowedSet.has(normTesterId) ||
        (isScraped && selectedCell === 'CELL2' && STSLM2_IDS.has(normTesterId));

      row.style.display = isMatch ? '' : 'none';
      if (isMatch) {
        visibleCount += 1;
        const firstCell = row.cells[0];
        if (firstCell && /^\d+$/.test(firstCell.textContent.trim())) {
          firstCell.textContent = String(visibleCount);
        }
      }
    });

    if (table.id === 'table_viewer_waiting') {
      const waitingHeaderSpan = document.querySelector('.header-waiting span');
      if (waitingHeaderSpan && waitingHeaderSpan.textContent.includes('Waiting Tester')) {
        waitingHeaderSpan.textContent = `Waiting Tester: ${visibleCount}`;
      }
    }
    return visibleCount;
  }

  /**
   * Scans tables for mechanical down items (waiting, acknowledged, and long down >= 1h)
   */
  function scanMechanicalItems(mainTable, waitingTable) {
    const waitingByTester = new Map();
    const ackByTester = new Map();
    const longDownByTester = new Map();

    const breakCoverTech = S.state?.breakCoverTech || S.storageGet?.(S.BREAK_COVER_STORAGE_KEY, '') || '';

    [mainTable, waitingTable].filter(Boolean).forEach((table) => {
      const testerColIdx = getColumnIndex(table, ['Tester ID', 'Tester/Handler ID']);
      const handlerColIdx = getColumnIndex(table, ['Handler ID']);
      const empColIdx = getColumnIndex(table, ['Employee ID', 'Employeeid']);
      const eventColIdx = getColumnIndex(table, ['Event Executed', 'Eventexecuted']);
      const statusColIdx = getColumnIndex(table, ['Status']);
      const reasonColIdx = getColumnIndex(table, ['Status Reason']);
      const causeColIdx = getColumnIndex(table, ['Cause Code', 'Causecode']);
      const commentsColIdx = getColumnIndex(table, ['Comments', 'Comment']);
      const durationColIdx = getColumnIndex(table, ['Duration (Min.)', 'Duration (mins)', 'Duration']);
      if (testerColIdx < 0) return;

      getDataRows(table).forEach((row) => {
        const rawTesterCell = extractCellText(row, testerColIdx);
        const rawTesterId = rawTesterCell.split('/')[0].trim() || rawTesterCell;
        const normTesterId = normalizeTesterId(rawTesterId);
        if (!normTesterId) return;
        const cellKey = getCellForTesterId(normTesterId) || 'CELL4';

        const status = normalizeStatusText(extractCellText(row, statusColIdx) || 'DOWN');
        const reason = extractCellText(row, reasonColIdx) || '';
        const causeCode = extractCellText(row, causeColIdx) || '';
        const comments = commentsColIdx >= 0 ? extractCellText(row, commentsColIdx) || '' : '';
        if (!isMechanicalAttendableRow(status, reason, causeCode)) return;

        const isRtj = /\brtj\b/i.test(`${comments} ${causeCode} ${reason}`);
        const eventExecuted = (eventColIdx >= 0 ? extractCellText(row, eventColIdx) : '').toLowerCase();
        const empName = empColIdx >= 0 ? extractCellText(row, empColIdx) : '';
        const handlerId =
          handlerColIdx >= 0 && extractCellText(row, handlerColIdx)
            ? extractCellText(row, handlerColIdx)
            : rawTesterCell.includes('/')
            ? rawTesterCell.split('/')[1].trim()
            : 'N/A';
        const durationText = durationColIdx >= 0 ? extractCellText(row, durationColIdx) || '' : '';
        const durationMins = parseDurationMinutes(durationText);
        const displayReason = normalizeReasonText(reason || causeCode || 'MECHANICAL');
        const fallbackOwner = breakCoverTech || formatEffectiveOwner(cellKey);
        const ownerLabel = resolveTechForRow(empName, cellKey);
        const dedupeKey = `${cellKey}|${normTesterId}`;

        if (eventExecuted.includes('waiting') || /waiting/i.test(status)) {
          ackByTester.delete(dedupeKey);
          longDownByTester.delete(dedupeKey);

          const existing = waitingByTester.get(dedupeKey);
          if (!existing) {
            waitingByTester.set(dedupeKey, {
              cellKey,
              owner: fallbackOwner,
              testerId: rawTesterId,
              handlerId,
              status,
              reason: displayReason,
              causeCode,
              comments,
              isRtj,
              duration: durationText,
              durationMins,
              uniqueKey: `${dedupeKey}|${displayReason}|${isRtj ? 'RTJ' : 'STD'}`
            });
          } else {
            if ((existing.handlerId === 'N/A' || !existing.handlerId) && handlerId && handlerId !== 'N/A') {
              existing.handlerId = handlerId;
            }
            if (!existing.comments && comments) existing.comments = comments;
            if (!existing.causeCode && causeCode) existing.causeCode = causeCode;
            if (isRtj) {
              existing.isRtj = true;
              existing.uniqueKey = `${dedupeKey}|${displayReason}|RTJ`;
            }
            if (durationMins > (existing.durationMins || 0) || (durationText.includes('.') && !existing.duration.includes('.'))) {
              existing.duration = durationText;
              existing.durationMins = durationMins;
            }
          }
        } else if (!waitingByTester.has(dedupeKey)) {
          const existingAck = ackByTester.get(dedupeKey);
          if (!existingAck) {
            ackByTester.set(dedupeKey, {
              cellKey,
              owner: ownerLabel,
              testerId: rawTesterId,
              handlerId,
              status,
              reason: displayReason,
              causeCode,
              comments,
              isRtj,
              durationMins,
              formattedDuration: formatHoursAndMinutes(durationMins),
              uniqueKey: `${dedupeKey}|${displayReason}|${isRtj ? 'RTJ' : 'STD'}`
            });
          } else {
            if (!existingAck.comments && comments) existingAck.comments = comments;
            if (!existingAck.causeCode && causeCode) existingAck.causeCode = causeCode;
            if (isRtj) {
              existingAck.isRtj = true;
              existingAck.uniqueKey = `${dedupeKey}|${displayReason}|RTJ`;
            }
            if (durationMins > existingAck.durationMins) {
              existingAck.durationMins = durationMins;
              existingAck.formattedDuration = formatHoursAndMinutes(durationMins);
              if (empName && !/^n\/?a$/i.test(empName) && !/^unassigned$/i.test(empName)) {
                existingAck.owner = empName.trim();
              }
            }
          }

          if (durationMins >= LONG_DOWN_THRESHOLD_MINS) {
            const existingLd = longDownByTester.get(dedupeKey);
            if (!existingLd || durationMins > existingLd.durationMins) {
              longDownByTester.set(dedupeKey, {
                cellKey,
                owner: ownerLabel,
                testerId: rawTesterId,
                handlerId,
                status,
                reason: displayReason,
                causeCode,
                comments,
                isRtj,
                durationMins,
                formattedDuration: formatHoursAndMinutes(durationMins),
                uniqueKey: `${dedupeKey}|${displayReason}|${isRtj ? 'RTJ' : 'STD'}`
              });
            }
          }
        }
      });
    });

    return {
      waitingItems: [...waitingByTester.values()],
      acknowledgedItems: [...ackByTester.values()],
      longDownItems: [...longDownByTester.values()]
    };
  }

  /**
   * Injects the Cell / Group dropdown into the Drupal Statusphere viewer filter form
   */
  function ensureDropdownExists() {
    if (!isTesterViewerPage || !isTesterViewerPage()) return null;
    const form =
      document.querySelector('#equiptrkviewer-filter-form') ||
      document.querySelector('form[data-drupal-selector="equiptrkviewer-filter-form"]');
    if (!form) return null;

    let select = document.querySelector('#edit-cell-filter');
    if (!select) {
      const wrapper = document.createElement('div');
      wrapper.className = 'js-form-item form-item js-form-type-select form-item-cell-filter';
      wrapper.style.cssText = 'display:inline-flex;align-items:center;gap:6px;margin-right:8px;';
      const label = document.createElement('label');
      label.setAttribute('for', 'edit-cell-filter');
      label.textContent = 'Cell / Group: ';

      select = document.createElement('select');
      select.id = 'edit-cell-filter';
      select.name = 'cell_filter';
      select.className = 'form-select';
      [
        { value: '', text: 'All Cells' },
        { value: 'CELL1', text: 'Cell 1 (INT LCT40)' },
        { value: 'CELL2', text: 'Cell 2 (INT LCT40)' },
        { value: 'CELL3', text: 'Cell 3 (INT LCT40)' },
        { value: 'CELL4', text: 'Cell 4 (INT NI)' },
        { value: 'CELL5', text: 'Cell 5 (INT NI)' },
        { value: 'CELL6', text: 'Cell 6 (INT 5040)' },
        { value: 'CELL7', text: 'Cell 7 (INT 5040)' },
        { value: 'CELL8', text: 'Cell 8 (INT 5040)' }
      ].forEach(({ value, text }) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.textContent = text;
        select.appendChild(opt);
      });

      wrapper.append(label, select);
      if (upgradeSelectToCustom) upgradeSelectToCustom(select, 'mech-cselect-inline');
      const goBtn = form.querySelector('#edit-btn-view, input[type="submit"]');
      if (goBtn && goBtn.parentElement) goBtn.parentElement.insertBefore(wrapper, goBtn);
      else form.appendChild(wrapper);

      select.addEventListener('change', () => {
        const chosenCell = select.value;
        const requiredGroup = getRequiredFocusGroupForCell(chosenCell);
        const fgSelect = document.querySelector('#edit-tester-type');
        if (requiredGroup && fgSelect && !matchesFocusGroupLabel(fgSelect, requiredGroup)) {
          const triggered = syncFocusGroupToTarget(fgSelect, requiredGroup);
          if (triggered) {
            scheduleFilter(350);
            return;
          }
        }
        runFilterNow();
      });

      form.addEventListener('reset', () => {
        select.value = '';
        select._syncCustomUi?.();
        scheduleFilter(50);
      });
    }
    return select;
  }

  /**
   * Main scan and filter runner
   */
  async function runFilterNow() {
    if (isApplyingFilter || S.state?.isScheduleManagerOpen) return;
    isApplyingFilter = true;

    try {
      if (isTesterHistoryPage && isTesterHistoryPage() && (!isTesterViewerPage || !isTesterViewerPage())) {
        if (!S.historyScanState?.summary && !S.historyScanState?.isScanning) {
          if (refreshCurrentHistoryPageSummaryOnly) refreshCurrentHistoryPageSummaryOnly();
        }
        if (renderHistoryDock) renderHistoryDock();
        return;
      }

      const select = ensureDropdownExists();
      if (ensureBgGradientDropdown) ensureBgGradientDropdown();
      if (applyBgGradientTheme) applyBgGradientTheme(S.state?.selectedBgGradient);

      const focusGroupSelect = document.querySelector('#edit-tester-type');
      const mainTable = document.querySelector('#table_viewer');
      const waitingTable = document.querySelector('#table_viewer_waiting');
      const wrapper = document.querySelector('.form-item-cell-filter');
      if (wrapper) wrapper.style.display = 'inline-flex';

      const currentCellVal = select?.value || '';
      const requiredGroup = getRequiredFocusGroupForCell ? getRequiredFocusGroupForCell(currentCellVal) : null;
      if (requiredGroup && focusGroupSelect && !matchesFocusGroupLabel(focusGroupSelect, requiredGroup)) {
        const triggered = syncFocusGroupToTarget(focusGroupSelect, requiredGroup);
        if (triggered) {
          scheduleFilter(350);
          return;
        }
      }

      const effectiveSelectedCell = select ? select.value : '';
      if (removeScrapedRows) {
        removeScrapedRows(mainTable);
        removeScrapedRows(waitingTable);
      }

      if (effectiveSelectedCell && isTesterViewerPage && isTesterViewerPage()) {
        const scrapeGroup = getRequiredFocusGroupForCell(effectiveSelectedCell);
        if (scrapeGroup && !matchesFocusGroupLabel(focusGroupSelect, scrapeGroup)) {
          const { mainRowsHtml, waitingRowsHtml } = await fetchGroupScrapedRows(
            scrapeGroup,
            buildNormalizedSet(effectiveSelectedCell)
          );
          appendScrapedRows(mainTable, mainRowsHtml);
          appendScrapedRows(waitingTable, waitingRowsHtml);
        }
      }

      visibleRowCountMain = renumberAndCountRows(mainTable, effectiveSelectedCell);
      visibleRowCountWaiting = renumberAndCountRows(waitingTable, effectiveSelectedCell);

      const { waitingItems, acknowledgedItems, longDownItems } = scanMechanicalItems(mainTable, waitingTable);
      if (recordShiftTechTelemetry) recordShiftTechTelemetry(mainTable, waitingTable);
      if (renderMechanicalAlert) renderMechanicalAlert(waitingItems, acknowledgedItems, longDownItems, false);
      if (sendBrowserLongDownNotification && longDownItems.length > 0) {
        sendBrowserLongDownNotification(longDownItems);
      }
    } finally {
      isApplyingFilter = false;
    }
  }

  /**
   * Debounced schedule filter call
   */
  function scheduleFilter(delay = 100) {
    if (S.state?.isScheduleManagerOpen) return;
    if (scheduledApplyTimer) clearTimeout(scheduledApplyTimer);
    scheduledApplyTimer = setTimeout(() => {
      scheduledApplyTimer = null;
      runFilterNow();
    }, delay);
  }

  // Export module functions
  Object.assign(S, {
    extractMatchingRowHtmls,
    fetchGroupScrapedRows,
    appendScrapedRows,
    renumberAndCountRows,
    scanMechanicalItems,
    ensureDropdownExists,
    runFilterNow,
    scheduleFilter
  });

  // Start background live polling
  setInterval(() => {
    if (!S.state?.isScheduleManagerOpen && isTesterViewerPage && isTesterViewerPage()) {
      runFilterNow();
    }
  }, LIVE_SCAN_INTERVAL_MS);

  // Initial runs
  runFilterNow();
  if (isTesterViewerPage && isTesterViewerPage()) {
    [250, 700, 1500, 3000].forEach((ms) => setTimeout(runFilterNow, ms));
  }

  // Event bindings
  const focusGroupSelect = document.querySelector('#edit-tester-type');
  if (focusGroupSelect) {
    focusGroupSelect.addEventListener('change', () => {
      scheduleFilter(50);
    });
  }

  const waitingToggle = document.querySelector('#edit-btn-hide-pareto');
  if (waitingToggle && isTesterViewerPage && isTesterViewerPage()) {
    waitingToggle.addEventListener('change', () => scheduleFilter(150));
  }

  // Setup loop-guarded MutationObserver
  const observerTarget = document.body || document.documentElement;
  if (observerTarget) {
    const ownIdsSelector =
      '#mechanical-waiting-popup-modal, #mechanical-waiting-dock, #mechanical-long-down-modal, #mechanical-long-down-dock, #mechanical-kudos-modal, #mechanical-kudos-dock, #mech-history-dock, #mech-schedule-manager-panel, #mech-celebration-banner, #mech-links-modal-overlay, .mech-cselect-menu, .mech-cselect';

    const observer = new MutationObserver((mutations) => {
      if (isApplyingFilter || (isInUserInteractionGrace && isInUserInteractionGrace())) return;

      const hasRelevantChange = mutations.some((m) => {
        if (m.type === 'characterData') {
          return !m.target?.parentElement?.closest(ownIdsSelector);
        }
        if (m.type === 'attributes') {
          return m.target instanceof Element && !m.target.closest(ownIdsSelector);
        }
        if (m.type === 'childList') {
          return [...m.addedNodes, ...m.removedNodes].some((node) => {
            if (!(node instanceof Element)) return true;
            return (
              node.id !== 'mechanical-waiting-popup-modal' &&
              node.id !== 'mechanical-waiting-dock' &&
              node.id !== 'mechanical-long-down-modal' &&
              node.id !== 'mechanical-long-down-dock' &&
              node.id !== 'mechanical-kudos-modal' &&
              node.id !== 'mechanical-kudos-dock' &&
              node.id !== 'mech-history-dock' &&
              node.id !== 'mech-schedule-manager-panel' &&
              node.id !== 'mech-celebration-banner' &&
              node.id !== 'mech-links-modal-overlay' &&
              node.id !== 'mechanical-waiting-alert-styles' &&
              !node.classList.contains('mech-cselect-menu') &&
              !node.classList.contains('mech-cselect') &&
              node.getAttribute('data-cell-scraped') !== 'true'
            );
          });
        }
        return false;
      });

      if (hasRelevantChange) scheduleFilter(100);
    });

    observer.observe(observerTarget, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['style', 'class']
    });
  }
})();
