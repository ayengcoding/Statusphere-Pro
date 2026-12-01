/**
 * Statusphere LCT40 Cell Filter & Alerts - Module 5: ui_components.js
 * Contains custom select controls, mechanical alerts modal & dock,
 * long down watch, kudos celebration cards, background gradient themes,
 * and the complete schedule manager panel.
 */
(() => {
  'use strict';

  const S = (window.StatusphereMech = window.StatusphereMech || {});

  let openCustomSelectCloser = null;
  let customSelectGlobalBound = false;

  function closeAllCustomSelectMenus() {
    if (openCustomSelectCloser) {
      openCustomSelectCloser();
      openCustomSelectCloser = null;
    }
    document.querySelectorAll('.mech-cselect-menu').forEach((m) => m.remove());
    document.querySelectorAll('.mech-cselect.is-open').forEach((w) => w.classList.remove('is-open'));
  }

  function bindGlobalCustomSelectEvents() {
    if (customSelectGlobalBound) return;
    customSelectGlobalBound = true;
    document.addEventListener('pointerdown', (e) => {
      if (e.target instanceof Element && e.target.closest('.mech-cselect, .mech-cselect-menu')) return;
      closeAllCustomSelectMenus();
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllCustomSelectMenus();
    }, true);
    window.addEventListener('resize', closeAllCustomSelectMenus);
  }

  function upgradeSelectToCustom(selectEl, extraClass = '') {
    if (!selectEl) return null;
    ensureAlertStyles();
    bindGlobalCustomSelectEvents();

    if (selectEl.nextElementSibling?.classList.contains('mech-cselect')) {
      selectEl._syncCustomUi?.();
      return selectEl.nextElementSibling;
    }

    selectEl.style.display = 'none';

    const wrap = document.createElement('div');
    wrap.className = 'mech-cselect' + (extraClass ? ' ' + extraClass : '');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'mech-cselect-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const valSpan = document.createElement('span');
    valSpan.className = 'mech-cselect-value';

    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'mech-cselect-arrow';
    arrowSpan.textContent = '▾';

    trigger.append(valSpan, arrowSpan);
    wrap.appendChild(trigger);
    selectEl.insertAdjacentElement('afterend', wrap);

    const syncUi = () => {
      const selectedOpt = selectEl.selectedOptions?.[0] || [...selectEl.options].find((o) => o.value === selectEl.value) || selectEl.options[0];
      valSpan.textContent = selectedOpt ? selectedOpt.textContent : '';
      trigger.disabled = Boolean(selectEl.disabled);
      wrap.classList.toggle('is-disabled', Boolean(selectEl.disabled));
    };

    selectEl._syncCustomUi = syncUi;
    selectEl.addEventListener('change', syncUi);
    syncUi();

    const openMenu = () => {
      if (selectEl.disabled) return;
      S.markUserUiInteraction();
      const wasOpen = wrap.classList.contains('is-open');
      closeAllCustomSelectMenus();
      if (wasOpen) return;

      const menu = document.createElement('div');
      menu.className = 'mech-cselect-menu' + (S.state.isManagerFullMode && selectEl.closest('#mech-schedule-manager-panel') ? ' is-full-mode' : '');
      menu.setAttribute('role', 'listbox');
      menu.addEventListener('pointerdown', (e) => { S.markUserUiInteraction(); e.stopPropagation(); });

      [...selectEl.options].forEach((opt) => {
        const item = document.createElement('div');
        item.className = 'mech-cselect-option' + (opt.value === selectEl.value ? ' is-selected' : '');
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', opt.value === selectEl.value ? 'true' : 'false');

        const txt = document.createElement('span');
        txt.className = 'mech-cselect-option-text';
        txt.textContent = opt.textContent;

        const chk = document.createElement('span');
        chk.className = 'mech-cselect-check';
        chk.textContent = opt.value === selectEl.value ? '✓' : '';

        item.append(txt, chk);
        item.addEventListener('click', (e) => {
          S.markUserUiInteraction();
          e.preventDefault();
          e.stopPropagation();
          const changed = selectEl.value !== opt.value;
          selectEl.value = opt.value;
          syncUi();
          closeAllCustomSelectMenus();
          if (changed) selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        });
        menu.appendChild(item);
      });

      document.body.appendChild(menu);
      wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');

      const rect = trigger.getBoundingClientRect();
      const desiredWidth = Math.max(rect.width, 200);
      const maxAllowedWidth = Math.max(180, window.innerWidth - 20);
      const menuWidth = Math.min(desiredWidth, maxAllowedWidth);
      menu.style.minWidth = `${rect.width}px`;
      menu.style.width = `${menuWidth}px`;

      const menuHeight = Math.min(menu.scrollHeight, 300);
      const spaceBelow = window.innerHeight - rect.bottom - 10;
      const spaceAbove = rect.top - 10;

      if (spaceBelow < menuHeight && spaceAbove > spaceBelow) {
        menu.style.top = `${Math.max(10, rect.top - menuHeight - 6)}px`;
        menu.style.maxHeight = `${Math.min(300, spaceAbove - 6)}px`;
      } else {
        menu.style.top = `${rect.bottom + 6}px`;
        menu.style.maxHeight = `${Math.min(300, Math.max(140, spaceBelow))}px`;
      }

      const leftPos = Math.max(10, Math.min(rect.left, window.innerWidth - menuWidth - 10));
      menu.style.left = `${leftPos}px`;

      const activeItem = menu.querySelector('.is-selected');
      if (activeItem) activeItem.scrollIntoView({ block: 'nearest' });

      openCustomSelectCloser = () => {
        menu.remove();
        wrap.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      };
    };

    trigger.addEventListener('click', (e) => {
      S.markUserUiInteraction();
      e.preventDefault();
      e.stopPropagation();
      openMenu();
    });

    return wrap;
  }

  function applyGlassmorphism(enabled) {
    S.state.isGlassEnabled = Boolean(enabled);
    S.storageSet(S.GLASS_STORAGE_KEY, String(S.state.isGlassEnabled));
    document.documentElement.classList.toggle('mech-no-glass', !S.state.isGlassEnabled);
    const cb = document.getElementById('mech-glass-toggle');
    if (cb && cb.checked !== S.state.isGlassEnabled) cb.checked = S.state.isGlassEnabled;
  }

  function applyBgGradientTheme(themeValue) {
    const valid = S.BG_GRADIENT_THEMES.some((t) => t.value === themeValue) ? themeValue : 'none';
    S.state.selectedBgGradient = valid;
    S.storageSet(S.BG_GRADIENT_STORAGE_KEY, valid);

    const root = document.documentElement;
    S.BG_GRADIENT_CLASSES.forEach((cls) => root.classList.remove(cls));
    if (valid !== 'none') root.classList.add(valid);
    applyGlassmorphism(S.state.isGlassEnabled);

    const sel = document.getElementById('mech-bg-gradient-select');
    if (sel && sel.value !== valid) sel.value = valid;
  }

  function ensureBgGradientDropdown() {
    if (!S.isTesterViewerPage()) return null;
    const form = document.querySelector('#equiptrkviewer-filter-form') || document.querySelector('form[data-drupal-selector="equiptrkviewer-filter-form"]');
    if (!form) return null;

    let select = form.querySelector('#mech-bg-gradient-select');
    if (!select) {
      const wrapper = document.createElement('div');
      wrapper.className = 'js-form-item form-item mech-bg-theme-item';

      const label = document.createElement('label');
      label.setAttribute('for', 'mech-bg-gradient-select');
      label.textContent = 'BG Gradient: ';

      select = document.createElement('select');
      select.id = 'mech-bg-gradient-select';
      select.name = 'mech_bg_gradient';
      select.className = 'form-select';

      S.BG_GRADIENT_THEMES.forEach(({ value, label: text }) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.textContent = text;
        select.appendChild(opt);
      });

      select.value = S.state.selectedBgGradient;
      select.addEventListener('change', (e) => {
        S.markUserUiInteraction();
        applyBgGradientTheme(e.target.value);
      });

      const glassLabel = document.createElement('label');
      glassLabel.className = 'mech-glass-toggle-label';
      const glassCb = document.createElement('input');
      glassCb.type = 'checkbox';
      glassCb.id = 'mech-glass-toggle';
      glassCb.checked = S.state.isGlassEnabled;
      glassCb.addEventListener('change', () => {
        S.markUserUiInteraction();
        applyGlassmorphism(glassCb.checked);
      });
      glassLabel.append(glassCb, document.createTextNode('Glass'));

      const linksBtn = document.createElement('button');
      linksBtn.type = 'button';
      linksBtn.id = 'mech-header-links-btn';
      linksBtn.className = 'mech-ui-btn mech-links-btn';
      linksBtn.innerHTML = '<span>🔗</span><span>Links</span>';
      linksBtn.title = 'Open All System & Factory Links';
      linksBtn.addEventListener('click', (e) => {
        S.markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        if (S.openAllLinksModal) S.openAllLinksModal();
      });

      form.addEventListener('reset', () => {
        applyBgGradientTheme('none');
      });

      wrapper.append(label, select, glassLabel, linksBtn);
      const resetBtn = form.querySelector('#edit-btn-reset, input[type="reset"]');
      if (resetBtn && resetBtn.parentElement) {
        resetBtn.insertAdjacentElement('afterend', wrapper);
      } else {
        form.appendChild(wrapper);
      }
    }
    applyGlassmorphism(S.state.isGlassEnabled);
    return select;
  }

  function bindSmoothButton(btn, onAction) {
    if (!btn) return;
    let lastRunTime = 0;
    const invoke = (e) => {
      S.markUserUiInteraction();
      if (e) { e.preventDefault(); e.stopPropagation(); }
      const now = Date.now();
      if (now - lastRunTime < 220) return;
      lastRunTime = now;
      onAction();
    };
    btn.addEventListener('click', invoke, false);
    btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') invoke(e); });
  }

  function ensureAlertStyles() {
    if (document.querySelector('#mechanical-waiting-alert-styles')) return;
    const style = document.createElement('style');
    style.id = 'mechanical-waiting-alert-styles';
    style.textContent = `
      @keyframes mechAlertPulse { 0% { transform: scale(1); box-shadow: 0 10px 28px rgba(198,40,40,0.35); } 50% { transform: scale(1.03); box-shadow: 0 14px 36px rgba(198,40,40,0.65); } 100% { transform: scale(1); box-shadow: 0 10px 28px rgba(198,40,40,0.35); } }
      @keyframes longDownPulse { 0% { transform: scale(1); box-shadow: 0 10px 24px rgba(230,81,0,0.28); } 50% { transform: scale(1.02); box-shadow: 0 14px 32px rgba(230,81,0,0.55); } 100% { transform: scale(1); box-shadow: 0 10px 24px rgba(230,81,0,0.28); } }
      @keyframes peepBob { 0%, 100% { transform: translateX(-50%) translateY(4px); } 50% { transform: translateX(-50%) translateY(-2px); } }
      @keyframes mechMenuPop { from { opacity: 0; transform: translateY(-4px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
      .mech-alert-signal { animation: mechAlertPulse 0.7s ease-in-out 2; }
      .long-down-signal { animation: longDownPulse 0.7s ease-in-out 2; }
      .mech-ui-btn { cursor: pointer; user-select: none; touch-action: manipulation; position: relative; z-index: 2; transition: transform 0.14s ease, box-shadow 0.16s ease, background 0.16s ease, border-color 0.16s ease, filter 0.16s ease; }
      .mech-ui-btn:hover { transform: translateY(-1px); }
      .mech-ui-btn:active { transform: translateY(0); }
      .mech-peep-gif { position: absolute; top: -66px; left: 28px; transform: translateX(-50%); height: 70px; width: auto; max-width: 120px; object-fit: contain; pointer-events: none; user-select: none; z-index: 1; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.22)); animation: peepBob 2.4s ease-in-out infinite; }
      .mech-rtj-badge { display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 4px; background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%); color: #fff; font-size: 10px; font-weight: 800; letter-spacing: 0.4px; vertical-align: middle; box-shadow: 0 1px 3px rgba(109,40,217,0.35); }
      .mech-rtj-comment { margin-top: 5px; padding: 4px 7px; border-radius: 4px; background: #f5f3ff; border-left: 3px solid #7c3aed; font-size: 11px; color: #4c1d95; line-height: 1.35; word-break: break-word; }
      .mech-std-comment { margin-top: 4px; padding: 3px 6px; border-radius: 4px; background: #f8fafc; border-left: 2px solid #94a3b8; font-size: 11px; color: #475569; line-height: 1.35; word-break: break-word; }
      .mech-card-tabs { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(2, 1fr); background: #f1f5f9; border-bottom: 1px solid #cbd5e1; }
      .mech-card-tab { padding: 8px 10px; font-size: 12px; font-weight: bold; border: none; background: transparent; color: #475569; cursor: pointer; border-bottom: 2px solid transparent; transition: background 0.15s ease, color 0.15s ease; }
      .mech-card-tab:hover { background: rgba(255,255,255,0.72); color: #0f172a; }
      .mech-card-tab.is-active { background: #fff; color: var(--tab-accent, #1565c0); border-bottom-color: var(--tab-accent, #1565c0); }
      .mech-card-repair-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding: 8px 10px; margin-bottom: 6px; background: #fff; border: 1px solid #e2e8f0; border-left: 4px solid #3b82f6; border-radius: 6px; box-shadow: 0 1px 2px rgba(15,23,42,0.04); }
      .mech-card-repair-row.is-warn { border-left-color: #d97706; background: #fffbeb; }
      .mech-card-repair-row.is-crit { border-left-color: #dc2626; background: #fef2f2; }
      .repair-warn-light { color: #b45309; font-weight: bold; }
      .repair-crit-light { color: #b91c1c; font-weight: bold; }

      .mech-cselect { position: relative; width: 100%; min-width: 0; font-family: "Segoe UI", system-ui, -apple-system, Arial, sans-serif; }
      .mech-cselect-inline { width: auto; min-width: 145px; display: inline-block; vertical-align: middle; }
      .mech-cselect-trigger { width: 100%; height: 32px; padding: 4px 10px; border: 1.5px solid #cbd5e1; border-radius: 8px; background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%); color: #0f172a; font-family: inherit; font-size: 12.5px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; text-align: left; box-shadow: 0 1px 3px rgba(15,23,42,0.05); transition: border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease; box-sizing: border-box; }
      .mech-cselect-trigger:hover:not(:disabled) { border-color: #94a3b8; background: #ffffff; }
      .mech-cselect.is-open .mech-cselect-trigger,
      .mech-cselect-trigger:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16); background: #ffffff; }
      .mech-cselect.is-disabled .mech-cselect-trigger,
      .mech-cselect-trigger:disabled { background: #f1f5f9; color: #94a3b8; border-color: #e2e8f0; cursor: not-allowed; box-shadow: none; }
      .mech-cselect-value { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .mech-cselect-arrow { flex-shrink: 0; font-size: 12px; color: #64748b; transition: transform 0.18s ease, color 0.18s ease; line-height: 1; }
      .mech-cselect.is-open .mech-cselect-arrow { transform: rotate(180deg); color: #2563eb; }

      .mech-cselect-crew .mech-cselect-trigger { border-color: #93c5fd; height: 30px; font-size: 12px; }
      .mech-cselect-cover .mech-cselect-trigger { height: 30px; font-size: 12px; padding: 2px 9px; }

      #mech-schedule-manager-panel.is-full-mode .mech-cselect-trigger { height: 40px; padding: 6px 13px; font-size: 14.5px; border-radius: 9px; }
      #mech-schedule-manager-panel.is-full-mode .mech-cselect-crew { max-width: 540px; flex: 1; }
      #mech-schedule-manager-panel.is-full-mode .mech-cselect-crew .mech-cselect-trigger { height: 38px; font-size: 14px; }
      #mech-schedule-manager-panel.is-full-mode .mech-cselect-cover .mech-cselect-trigger { height: 38px; font-size: 13.5px; }
      #mech-schedule-manager-panel.is-full-mode .mech-cselect-arrow { font-size: 14px; }

      .mech-cselect-menu { position: fixed; z-index: 1000010; background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 6px; box-shadow: 0 16px 38px rgba(15,23,42,0.22), 0 4px 12px rgba(15,23,42,0.08); overflow-y: auto; box-sizing: border-box; font-family: "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: mechMenuPop 0.14s ease-out; }
      .mech-cselect-option { padding: 8px 11px; border-radius: 7px; font-size: 12.5px; font-weight: 500; color: #1e293b; display: flex; align-items: center; justify-content: space-between; gap: 10px; cursor: pointer; transition: background 0.12s ease, color 0.12s ease; }
      .mech-cselect-option:hover { background: #eff6ff; color: #1d4ed8; }
      .mech-cselect-option.is-selected { background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); color: #1e40af; font-weight: 700; }
      .mech-cselect-option-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .mech-cselect-check { flex-shrink: 0; font-size: 12px; font-weight: 800; color: #2563eb; width: 14px; text-align: center; }
      .mech-cselect-menu.is-full-mode .mech-cselect-option { padding: 10px 14px; font-size: 14.5px; border-radius: 8px; }
      .mech-cselect-menu.is-full-mode .mech-cselect-check { font-size: 14px; }

      #mech-schedule-manager-panel { position: fixed; bottom: 76px; right: 18px; z-index: 1000001; width: 490px; max-width: calc(100vw - 32px); background: #fff; border: 2px solid #1d4ed8; border-radius: 12px; box-shadow: 0 18px 40px rgba(15,23,42,0.28); font-family: "Segoe UI", system-ui, -apple-system, Arial, sans-serif; color: #0f172a; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; }
      #mech-schedule-manager-panel.is-full-mode { top: 0; left: 0; right: 0; bottom: 0; width: 100vw; height: 100vh; max-width: 100vw; max-height: 100vh; border-radius: 0; border-width: 0; background: #eef2f7; }

      .mech-sched-header {
        background: linear-gradient(90deg, rgba(15, 23, 42, 0.72) 0%, rgba(30, 58, 138, 0.52) 55%, rgba(15, 23, 42, 0.72) 100%),
          url("${S.HEADER_BG_BANNER_URL}") center center / cover no-repeat;
        background-color: #1e3a8a;
        color: #fff;
        padding: 12px 14px;
        min-height: 48px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: 0.2px;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.75);
        flex-shrink: 0;
        box-shadow: 0 2px 8px rgba(15,23,42,0.16);
      }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-header { padding: 14px max(28px, calc((100vw - 1560px) / 2)); min-height: 58px; font-size: 18px; }
      .mech-sched-header-btns { display: flex; align-items: center; gap: 8px; }
      .mech-header-pill-btn { background: rgba(15,23,42,0.48); border: 1px solid rgba(255,255,255,0.45); color: #fff; height: 26px; padding: 0 10px; border-radius: 7px; font-size: 12px; font-weight: 600; line-height: 1; backdrop-filter: blur(4px); }
      .mech-header-pill-btn:hover { background: rgba(15,23,42,0.72); border-color: rgba(255,255,255,0.75); }
      #mech-schedule-manager-panel.is-full-mode .mech-header-pill-btn { height: 34px; padding: 0 14px; font-size: 13.5px; border-radius: 8px; }
      .mech-header-close-btn { background: rgba(15,23,42,0.48); border: 1px solid rgba(255,255,255,0.38); color: #fff; width: 26px; height: 26px; border-radius: 7px; font-size: 16px; font-weight: bold; line-height: 1; }
      .mech-header-close-btn:hover { background: rgba(239,68,68,0.88); border-color: rgba(255,255,255,0.5); }
      #mech-schedule-manager-panel.is-full-mode .mech-header-close-btn { width: 34px; height: 34px; font-size: 20px; border-radius: 8px; }

      .mech-sched-tabs { display: grid; grid-template-columns: repeat(3, 1fr); background: #e2e8f0; border-bottom: 1px solid #cbd5e1; flex-shrink: 0; }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-tabs { padding: 0 max(28px, calc((100vw - 1560px) / 2)); background: #e2e8f0; gap: 4px; }
      .mech-sched-tab { padding: 9px 8px; font-size: 12px; font-weight: 700; border: none; background: transparent; color: #475569; cursor: pointer; border-bottom: 3px solid transparent; transition: all 0.16s ease; }
      .mech-sched-tab:hover { background: rgba(255,255,255,0.55); color: #0f172a; }
      .mech-sched-tab.is-active { background: #fff; color: #1d4ed8; border-bottom: 3px solid #2563eb; }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-tab { padding: 13px 16px; font-size: 14.5px; border-radius: 8px 8px 0 0; }

      .mech-shift-crew-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 14px; background: linear-gradient(90deg, #eff6ff 0%, #f8fafc 100%); border-bottom: 1px solid #bfdbfe; font-size: 12px; flex-shrink: 0; }
      #mech-schedule-manager-panel.is-full-mode .mech-shift-crew-bar { padding: 12px max(28px, calc((100vw - 1560px) / 2)); font-size: 14.5px; gap: 12px; }
      .mech-shift-crew-bar label { font-weight: 700; color: #1e3a8a; white-space: nowrap; }

      .mech-scope-pill-group { display: inline-flex; align-items: center; gap: 4px; background: #dbeafe; padding: 2px; border-radius: 8px; }
      .mech-scope-pill { border: none; background: transparent; color: #1e3a8a; font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 6px; cursor: pointer; transition: all 0.14s ease; white-space: nowrap; }
      .mech-scope-pill.is-active { background: #1d4ed8; color: #fff; box-shadow: 0 1px 4px rgba(29,78,216,0.3); }

      #mech-schedule-manager-panel input[type="text"] { border: 1.5px solid #cbd5e1; border-radius: 8px; background: #fff; color: #0f172a; font-family: inherit; box-shadow: 0 1px 2px rgba(15,23,42,0.04) inset; transition: border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease; box-sizing: border-box; }
      #mech-schedule-manager-panel input[type="text"]:hover:not(:disabled) { border-color: #94a3b8; }
      #mech-schedule-manager-panel input[type="text"]:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16); }

      .mech-crew-status-tag { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; white-space: nowrap; border: 1px solid transparent; }
      #mech-schedule-manager-panel.is-full-mode .mech-crew-status-tag { font-size: 13px; padding: 6px 13px; }
      .mech-crew-status-tag.is-ok { background: #dcfce7; color: #166534; border-color: #86efac; }
      .mech-crew-status-tag.is-warn { background: #fef3c7; color: #92400e; border-color: #fcd34d; }

      .mech-sched-body { padding: 14px; font-size: 12.5px; background: #f8fafc; max-height: 70vh; overflow-y: auto; box-sizing: border-box; }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-body { flex: 1 1 auto; max-height: none; min-height: 0; padding: 24px 28px 36px; background: #eef2f7; font-size: 14.5px; }

      .mech-full-container { width: 100%; }
      #mech-schedule-manager-panel.is-full-mode .mech-full-container { max-width: 1560px; margin: 0 auto; }
      .mech-full-grid-2 { display: block; }
      .mech-panel-card { background: transparent; }
      #mech-schedule-manager-panel.is-full-mode .mech-panel-card { background: #fff; border: 1px solid #dbe3ef; border-radius: 12px; padding: 20px 22px; box-shadow: 0 4px 14px rgba(15,23,42,0.05); margin-bottom: 18px; }
      .mech-hist-controls-grid { display: block; }
      @media (min-width: 960px) {
        #mech-schedule-manager-panel.is-full-mode .mech-full-grid-2 { display: grid; grid-template-columns: 1.08fr 0.92fr; gap: 22px; align-items: start; }
        #mech-schedule-manager-panel.is-full-mode .mech-hist-controls-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: center; }
        #mech-schedule-manager-panel.is-full-mode .mech-hist-controls-grid .mech-sched-preset-row { margin-bottom: 0; }
      }

      .mech-sched-hint { color: #475569; margin-bottom: 12px; line-height: 1.5; font-size: 12.5px; }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-hint { font-size: 14.5px; margin-bottom: 16px; }

      .mech-sched-preset-row { display: grid; grid-template-columns: 96px 1fr; align-items: center; gap: 10px; margin-bottom: 10px; }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-preset-row { grid-template-columns: 124px 1fr; gap: 12px; margin-bottom: 14px; }
      .mech-sched-preset-row label { font-weight: 700; color: #0f172a; }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-preset-row label { font-size: 14.5px; }
      .mech-sched-preset-row input { width: 100%; height: 32px; padding: 4px 10px; font-size: 12.5px; }
      #mech-schedule-manager-panel.is-full-mode .mech-sched-preset-row input { height: 40px; padding: 6px 12px; font-size: 14.5px; }

      .mech-cell-row { display: grid; grid-template-columns: 58px 1fr 70px 134px; align-items: center; gap: 10px; margin-bottom: 8px; padding: 8px 11px; background: #fff; border: 1.5px solid #e2e8f0; border-radius: 10px; box-sizing: border-box; transition: border-color 0.15s ease, box-shadow 0.15s ease; }
      .mech-cell-row:hover { border-color: #bfdbfe; box-shadow: 0 2px 6px rgba(37,99,235,0.06); }
      #mech-schedule-manager-panel.is-full-mode .mech-cell-row { grid-template-columns: 76px 1fr 90px 175px; gap: 12px; padding: 11px 14px; margin-bottom: 10px; }
      .mech-cell-row.is-absent { background: #fef2f2; border-color: #fca5a5; }
      .mech-cell-label { font-weight: 700; color: #0f172a; white-space: nowrap; }
      #mech-schedule-manager-panel.is-full-mode .mech-cell-label { font-size: 15px; }

      .mech-owner-input { width: 100%; min-width: 0; height: 30px; padding: 3px 9px; font-size: 12.5px; }
      #mech-schedule-manager-panel.is-full-mode .mech-owner-input { height: 38px; padding: 6px 12px; font-size: 14.5px; font-weight: 500; }

      .mech-absent-toggle { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700; color: #b91c1c; cursor: pointer; white-space: nowrap; margin: 0; }
      #mech-schedule-manager-panel.is-full-mode .mech-absent-toggle { font-size: 14px; gap: 7px; }
      .mech-absent-toggle input[type="checkbox"] { margin: 0; cursor: pointer; accent-color: #dc2626; width: 15px; height: 15px; }
      #mech-schedule-manager-panel.is-full-mode .mech-absent-toggle input[type="checkbox"] { width: 17px; height: 17px; }

      .mech-sched-actions { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-top: 14px; margin-bottom: 12px; padding-top: 12px; border-top: 1px solid #e2e8f0; }
      .mech-btn-reset { background: #f1f5f9; color: #1e293b; border: 1.5px solid #cbd5e1; height: 32px; padding: 0 13px; border-radius: 8px; font-size: 12px; font-weight: 700; box-shadow: 0 1px 2px rgba(15,23,42,0.05); }
      .mech-btn-reset:hover { background: #e2e8f0; border-color: #94a3b8; }
      .mech-btn-save { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: #fff; border: 1px solid #1e40af; height: 32px; padding: 0 16px; border-radius: 8px; font-size: 12.5px; font-weight: 700; box-shadow: 0 2px 8px rgba(37,99,235,0.28); }
      .mech-btn-save:hover { filter: brightness(1.06); box-shadow: 0 4px 12px rgba(37,99,235,0.36); }
      .mech-btn-scan { background: linear-gradient(135deg, #0d9488 0%, #0f766e 100%) !important; border-color: #115e59 !important; box-shadow: 0 2px 8px rgba(13,148,136,0.28) !important; }
      #mech-schedule-manager-panel.is-full-mode .mech-btn-reset,
      #mech-schedule-manager-panel.is-full-mode .mech-btn-save { height: 38px; padding: 0 18px; font-size: 14px; border-radius: 9px; }

      .mech-hype-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid #cbd5e1; }
      .mech-hype-btn { height: 30px; padding: 0 12px; font-size: 12px; font-weight: 600; border-radius: 8px; border: 1.5px solid #cbd5e1; background: #fff; color: #1e293b; box-shadow: 0 1px 3px rgba(15,23,42,0.05); }
      .mech-hype-btn:hover { background: #eff6ff; border-color: #3b82f6; color: #1d4ed8; box-shadow: 0 3px 8px rgba(37,99,235,0.14); }
      #mech-schedule-manager-panel.is-full-mode .mech-hype-btn { height: 36px; padding: 0 15px; font-size: 13.5px; border-radius: 9px; }

      .mech-shift-stats-box { padding: 12px 14px; background: #fff; border: 1px solid #dbe3ef; border-radius: 12px; font-size: 12px; margin-bottom: 12px; box-shadow: 0 4px 14px rgba(15,23,42,0.05); }
      #mech-schedule-manager-panel.is-full-mode .mech-shift-stats-box { padding: 20px 22px; font-size: 14.5px; margin-bottom: 18px; }
      .mech-shift-stats-title { font-weight: 700; color: #0f172a; margin-bottom: 8px; }
      #mech-schedule-manager-panel.is-full-mode .mech-shift-stats-title { font-size: 15.5px; margin-bottom: 10px; }

      .mech-shift-tech-block { padding: 4px 0; border-top: 1px dashed #e2e8f0; color: #334155; }
      .mech-shift-tech-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-weight: 700; color: #0f172a; cursor: pointer; padding: 6px 8px; border-radius: 8px; transition: background 0.14s ease, color 0.14s ease; }
      .mech-shift-tech-head:hover { background: #f1f5f9; color: #1d4ed8; }
      #mech-schedule-manager-panel.is-full-mode .mech-shift-tech-head { font-size: 15px; padding: 8px 10px; }

      .mech-tech-cell-pill { display: inline-block; margin-left: 7px; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; background: #dbeafe; color: #1e40af; }
      #mech-schedule-manager-panel.is-full-mode .mech-tech-cell-pill { font-size: 12px; padding: 2px 9px; }

      .mech-shift-interval-list { margin: 4px 0 6px; padding-left: 16px; color: #475569; line-height: 1.55; }
      #mech-schedule-manager-panel.is-full-mode .mech-shift-interval-list { font-size: 13.5px; line-height: 1.65; }

      .mech-shift-stat-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 6px 4px; border-top: 1px dashed #e2e8f0; color: #334155; }
      #mech-schedule-manager-panel.is-full-mode .mech-shift-stat-row { font-size: 14px; padding: 8px 4px; }

      .mech-quick-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
      .mech-cell-chip { height: 30px; padding: 0 13px; border-radius: 999px; border: 1.5px solid #cbd5e1; background: #f8fafc; color: #0f172a; font-size: 12px; font-weight: 600; }
      .mech-cell-chip:hover { border-color: #3b82f6; background: #eff6ff; color: #1d4ed8; }
      .mech-cell-chip.is-selected { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: #fff; border-color: #1e40af; box-shadow: 0 2px 8px rgba(37,99,235,0.28); }
      #mech-schedule-manager-panel.is-full-mode .mech-cell-chip { height: 36px; padding: 0 16px; font-size: 13.5px; }

      .mech-kpi-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
      #mech-schedule-manager-panel.is-full-mode .mech-kpi-strip { gap: 16px; margin-bottom: 18px; }
      .mech-kpi-card { background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%); border: 1px solid #dbe3ef; border-top: 3px solid #3b82f6; border-radius: 10px; padding: 9px 8px; text-align: center; box-shadow: 0 2px 6px rgba(15,23,42,0.04); }
      #mech-schedule-manager-panel.is-full-mode .mech-kpi-card { padding: 16px 14px; border-radius: 12px; }
      .mech-kpi-val { font-size: 16px; font-weight: 800; color: #0f172a; }
      #mech-schedule-manager-panel.is-full-mode .mech-kpi-val { font-size: 26px; }
      .mech-kpi-lbl { font-size: 11px; font-weight: 600; color: #64748b; margin-top: 3px; }
      #mech-schedule-manager-panel.is-full-mode .mech-kpi-lbl { font-size: 13px; margin-top: 4px; }
    `;
    document.head.appendChild(style);
  }

  function renderActiveRepairsIntoBody(bodyEl) {
    if (!bodyEl) return;
    bodyEl.replaceChildren();

    const sub = document.createElement('div');
    sub.style.cssText = 'margin:0 0 8px 0;font-size:11px;font-weight:bold;color:#334155;';
    sub.textContent = `Active Repairs: ${S.state.activeAcknowledgedItems.length} (Warn >= ${S.WARN_THRESHOLD_MINS}m • Crit >= ${S.LONG_DOWN_THRESHOLD_MINS}m)`;
    bodyEl.appendChild(sub);

    if (!S.state.activeAcknowledgedItems.length) {
      const empty = document.createElement('div');
      empty.style.cssText = 'padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;color:#15803d;font-weight:bold;font-size:12px;';
      empty.textContent = 'No active mechanical repairs right now.';
      bodyEl.appendChild(empty);
      return;
    }

    const sorted = [...S.state.activeAcknowledgedItems].sort((a, b) => (b.durationMins || 0) - (a.durationMins || 0));
    sorted.forEach((iv) => {
      const mins = iv.durationMins || 0;
      const stateClass = mins >= S.LONG_DOWN_THRESHOLD_MINS ? 'is-crit' : (mins >= S.WARN_THRESHOLD_MINS ? 'is-warn' : '');
      const durClass = mins >= S.LONG_DOWN_THRESHOLD_MINS ? 'repair-crit-light' : (mins >= S.WARN_THRESHOLD_MINS ? 'repair-warn-light' : '');

      const row = document.createElement('div');
      row.className = 'mech-card-repair-row' + (stateClass ? ' ' + stateClass : '');

      const left = document.createElement('div');
      left.style.cssText = 'min-width:0;flex:1;';
      const topLine = document.createElement('div');
      topLine.style.cssText = 'font-weight:bold;font-size:12px;color:#0f172a;';
      topLine.textContent = `${iv.owner} (${iv.cellKey.replace('CELL', 'C')} ${iv.testerId})`;
      if (iv.isRtj) topLine.appendChild(createRtjBadgeElement());

      const subLine = document.createElement('div');
      subLine.style.cssText = 'font-size:11px;color:#475569;margin-top:2px;';
      subLine.textContent = `Handler ${iv.handlerId} • ${iv.reason}${iv.causeCode ? ` (${iv.causeCode})` : ''}`;
      left.append(topLine, subLine);

      if (iv.isRtj && iv.comments) {
        const cmt = document.createElement('div');
        cmt.className = 'mech-rtj-comment';
        cmt.textContent = iv.comments;
        left.appendChild(cmt);
      }

      const right = document.createElement('div');
      right.className = durClass;
      right.style.cssText = 'font-size:12px;font-weight:bold;white-space:nowrap;flex-shrink:0;';
      right.textContent = `${mins.toFixed(0)}m`;

      row.append(left, right);
      bodyEl.appendChild(row);
    });
  }

  function updateBottomCardTabBar(modal, accentColor, mainTabLabel, onSwitch) {
    const tabBar = modal?.querySelector('.mech-card-tabs');
    if (!tabBar) return;
    tabBar.style.setProperty('--tab-accent', accentColor);

    const mainBtn = tabBar.querySelector('[data-card-tab="main"]');
    const repairsBtn = tabBar.querySelector('[data-card-tab="repairs"]');

    if (mainBtn) {
      mainBtn.textContent = mainTabLabel;
      mainBtn.classList.toggle('is-active', S.state.activeBottomCardTab === 'main');
      mainBtn.onclick = (e) => {
        S.markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        if (S.state.activeBottomCardTab !== 'main') {
          S.state.activeBottomCardTab = 'main';
          onSwitch();
        }
      };
    }

    if (repairsBtn) {
      repairsBtn.textContent = `Active Repairs (${S.state.activeAcknowledgedItems.length})`;
      repairsBtn.classList.toggle('is-active', S.state.activeBottomCardTab === 'repairs');
      repairsBtn.onclick = (e) => {
        S.markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        if (S.state.activeBottomCardTab !== 'repairs') {
          S.state.activeBottomCardTab = 'repairs';
          onSwitch();
        }
      };
    }
  }

  function createBottomCardTabBarEl(accentColor) {
    const tabBar = document.createElement('div');
    tabBar.className = 'mech-card-tabs';
    tabBar.style.setProperty('--tab-accent', accentColor);

    const tab1 = document.createElement('button');
    tab1.type = 'button';
    tab1.className = 'mech-ui-btn mech-card-tab';
    tab1.setAttribute('data-card-tab', 'main');

    const tab2 = document.createElement('button');
    tab2.type = 'button';
    tab2.className = 'mech-ui-btn mech-card-tab';
    tab2.setAttribute('data-card-tab', 'repairs');

    tabBar.append(tab1, tab2);
    return tabBar;
  }

  function syncPeepingGifTopper(modal, gifUrl) {
    if (!modal || !gifUrl) return;
    let img = modal.querySelector('.mech-peep-gif');
    if (!img) {
      img = document.createElement('img');
      img.className = 'mech-peep-gif';
      img.alt = 'Peeping alert mascot';
      img.addEventListener('error', () => { img.style.display = 'none'; });
      modal.insertBefore(img, modal.firstChild);
    }
    if (img.getAttribute('src') !== gifUrl) {
      img.style.display = '';
      img.src = gifUrl;
    }
  }

  function createRtjBadgeElement() {
    const badge = document.createElement('span');
    badge.className = 'mech-rtj-badge';
    badge.textContent = 'RTJ';
    badge.title = 'RTJ detected (different acknowledgement required)';
    return badge;
  }

  function triggerVisualSignal(el, className = 'mech-alert-signal') {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function getCountsSummaryText() {
    const rtjWaitCount = S.state.activeWaitingItems.filter((i) => i.isRtj).length;
    const waitLabel = rtjWaitCount > 0 ? `${S.state.activeWaitingItems.length} (${rtjWaitCount} RTJ)` : `${S.state.activeWaitingItems.length}`;
    return `Waiting: ${waitLabel} • In Repair: ${S.state.activeAcknowledgedItems.length}`;
  }

  function removeOtherMechanicalUi(keepId = '') {
    [
      'mechanical-waiting-popup-modal',
      'mechanical-waiting-dock',
      'mechanical-long-down-modal',
      'mechanical-long-down-dock',
      'mechanical-kudos-modal',
      'mechanical-kudos-dock',
      'mech-history-dock'
    ].forEach((id) => { if (id !== keepId) document.getElementById(id)?.remove(); });
  }

  function renderKudosCard(forceNextQuote = false) {
    ensureAlertStyles();
    const now = Date.now();
    if (forceNextQuote || now - S.state.lastQuoteRotateTimestamp >= S.QUOTE_ROTATE_INTERVAL_MS) {
      S.state.kudosQuoteIndex = (S.state.kudosQuoteIndex + 1) % S.KUDOS_QUOTES.length;
      S.state.lastQuoteRotateTimestamp = now;
    }

    const keys = S.getScopedCrewCellKeys();
    const c1 = S.formatEffectiveOwner(keys[0]);
    const c2 = S.formatEffectiveOwner(keys[1]);
    const c3 = S.formatEffectiveOwner(keys[2]);
    const l1 = S.formatCellLabel(keys[0]);
    const l2 = S.formatCellLabel(keys[1]);
    const l3 = S.formatCellLabel(keys[2]);
    const quoteText = S.formatQuoteTemplate(S.KUDOS_QUOTES[S.state.kudosQuoteIndex % S.KUDOS_QUOTES.length]);
    const countsText = getCountsSummaryText();
    const crewSummaryText = `Boom! ${c1} (${l1}), ${c2} (${l2}), and ${c3} (${l3}) are super smooth right now!`;

    if (S.state.isKudosMinimized) {
      removeOtherMechanicalUi('mechanical-kudos-dock');
      let dock = document.getElementById('mechanical-kudos-dock');
      if (!dock) {
        dock = document.createElement('button');
        dock.id = 'mechanical-kudos-dock';
        dock.type = 'button';
        dock.className = 'mech-ui-btn';
        dock.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999999;background:#1b5e20;color:#fff;border:2px solid #fff;border-radius:999px;padding:8px 14px;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;display:flex;align-items:center;gap:8px;box-shadow:0 8px 20px rgba(27,94,32,0.35);';
        const dot = document.createElement('span');
        dot.style.cssText = 'width:9px;height:9px;border-radius:50%;background:#b9f6ca;display:inline-block;pointer-events:none;';
        const text = document.createElement('span');
        text.className = 'kudos-dock-label';
        text.style.pointerEvents = 'none';
        text.textContent = `KUDOS! (${countsText}) • ${c1} • ${c2} • ${c3}`;
        dock.append(dot, text);
        bindSmoothButton(dock, () => { S.state.isKudosMinimized = false; renderKudosCard(false); });
        document.body.appendChild(dock);
      } else {
        const labelEl = dock.querySelector('.kudos-dock-label');
        if (labelEl) labelEl.textContent = `KUDOS! (${countsText}) • ${c1} • ${c2} • ${c3}`;
      }
      return;
    }

    removeOtherMechanicalUi('mechanical-kudos-modal');
    let modal = document.getElementById('mechanical-kudos-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'mechanical-kudos-modal';
      modal.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999999;width:390px;max-width:calc(100vw - 32px);background:#fff;border:2px solid #2e7d32;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,0.16);font-family:Arial,sans-serif;overflow:visible;';

      const header = document.createElement('div');
      header.style.cssText = 'position:relative;z-index:2;background:#2e7d32;color:#fff;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;font-weight:bold;font-size:13px;border-radius:6px 6px 0 0;';
      const title = document.createElement('span');
      title.className = 'kudos-header-title';
      const controls = document.createElement('div');
      controls.style.cssText = 'display:flex;align-items:center;gap:6px;';
      const minBtn = document.createElement('button');
      minBtn.type = 'button';
      minBtn.className = 'mech-ui-btn';
      minBtn.textContent = '−';
      minBtn.style.cssText = 'background:rgba(255,255,255,0.2);border:none;color:#fff;font-size:16px;line-height:1;width:24px;height:24px;border-radius:4px;';
      bindSmoothButton(minBtn, () => { S.state.isKudosMinimized = true; renderKudosCard(false); });
      controls.append(createScheduleButton(), minBtn);
      header.append(title, controls);

      const tabBar = createBottomCardTabBarEl('#2e7d32');

      const body = document.createElement('div');
      body.className = 'kudos-body';
      body.style.cssText = 'position:relative;z-index:2;padding:12px 14px;font-size:13px;color:#1b5e20;background:#f1f8e9;line-height:1.45;max-height:260px;overflow-y:auto;';

      const footer = document.createElement('div');
      footer.style.cssText = 'position:relative;z-index:2;padding:8px 14px;background:#f7f7f7;border-top:1px solid #e0e0e0;display:flex;justify-content:flex-end;gap:8px;border-radius:0 0 6px 6px;';
      const quoteBtn = document.createElement('button');
      quoteBtn.type = 'button';
      quoteBtn.className = 'mech-ui-btn kudos-next-quote-btn';
      quoteBtn.textContent = 'Next Quote';
      quoteBtn.style.cssText = 'background:#e8f5e9;color:#1b5e20;border:1px solid #2e7d32;padding:6px 10px;border-radius:4px;font-size:12px;font-weight:bold;';
      bindSmoothButton(quoteBtn, () => { S.state.activeBottomCardTab = 'main'; renderKudosCard(true); });
      const minimizeFooterBtn = document.createElement('button');
      minimizeFooterBtn.type = 'button';
      minimizeFooterBtn.className = 'mech-ui-btn';
      minimizeFooterBtn.textContent = 'Minimize';
      minimizeFooterBtn.style.cssText = 'background:#2e7d32;color:#fff;border:none;padding:6px 12px;border-radius:4px;font-size:12px;';
      bindSmoothButton(minimizeFooterBtn, () => { S.state.isKudosMinimized = true; renderKudosCard(false); });
      footer.append(quoteBtn, minimizeFooterBtn);

      modal.append(header, tabBar, body, footer);
      document.body.appendChild(modal);
    }

    syncPeepingGifTopper(modal, S.KUDOS_PEEP_GIF_URL);
    const headerTitle = modal.querySelector('.kudos-header-title');
    if (headerTitle) headerTitle.textContent = `KUDOS! ${c1}, ${c2} & ${c3}`;

    updateBottomCardTabBar(modal, '#2e7d32', 'Kudos', () => renderKudosCard(false));

    const bodyEl = modal.querySelector('.kudos-body');
    if (bodyEl) {
      if (S.state.activeBottomCardTab === 'repairs') {
        bodyEl.style.background = '#f8fafc';
        bodyEl.style.color = '#1e293b';
        renderActiveRepairsIntoBody(bodyEl);
      } else {
        bodyEl.style.background = '#f1f8e9';
        bodyEl.style.color = '#1b5e20';
        bodyEl.replaceChildren();

        const countsBadge = document.createElement('div');
        countsBadge.style.cssText = 'display:inline-block;font-size:11px;font-weight:bold;color:#1b5e20;background:#c8e6c9;padding:3px 8px;border-radius:999px;margin-bottom:8px;';
        countsBadge.textContent = countsText;

        const mainMsg = document.createElement('div');
        mainMsg.style.cssText = 'font-weight:bold;margin-bottom:6px;';
        mainMsg.textContent = crewSummaryText;

        const quoteMsg = document.createElement('div');
        quoteMsg.style.cssText = 'font-style:italic;font-size:12px;color:#1b5e20;background:#e8f5e9;padding:8px 10px;border-left:3px solid #2e7d32;border-radius:4px;margin-bottom:8px;';
        quoteMsg.textContent = quoteText;

        const noteMsg = document.createElement('div');
        noteMsg.style.cssText = 'font-size:12px;color:#2e7d32;';
        noteMsg.textContent = 'Note: Keep an eye out so downs do not stay long without getting acknowledged—you can do it, haha!';

        bodyEl.append(countsBadge, mainMsg, quoteMsg, noteMsg);
      }
    }
  }

  function renderLongDownCard(items, forceSignal = false) {
    S.state.activeLongDownItems = items || [];
    ensureAlertStyles();

    const signature = S.state.activeLongDownItems.map((i) => `${i.uniqueKey}|${i.owner}`).sort().join('||');
    const now = Date.now();
    const isNewState = signature !== S.state.currentLongDownSignature;
    const isReminderDue = now - S.state.lastLongDownSignalTimestamp >= S.REMINDER_INTERVAL_MS;

    if (isNewState) {
      S.state.currentLongDownSignature = signature;
      S.state.isLongDownMinimized = false;
      S.state.activeBottomCardTab = 'main';
    }

    const shouldNotify = forceSignal || isNewState || isReminderDue;
    if (shouldNotify) {
      S.state.lastLongDownSignalTimestamp = now;
      if (isNewState) {
        if (S.playGentleNotificationTone) S.playGentleNotificationTone();
        if (S.sendBrowserLongDownNotification) S.sendBrowserLongDownNotification(S.state.activeLongDownItems);
      }
    }

    const countsText = getCountsSummaryText();

    if (S.state.isLongDownMinimized) {
      removeOtherMechanicalUi('mechanical-long-down-dock');
      let dock = document.getElementById('mechanical-long-down-dock');
      if (!dock) {
        dock = document.createElement('button');
        dock.id = 'mechanical-long-down-dock';
        dock.type = 'button';
        dock.className = 'mech-ui-btn';
        dock.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999999;background:#e65100;color:#fff;border:2px solid #fff;border-radius:999px;padding:8px 14px;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;display:flex;align-items:center;gap:8px;box-shadow:0 8px 20px rgba(230,81,0,0.35);';
        const dot = document.createElement('span');
        dot.style.cssText = 'width:9px;height:9px;border-radius:50%;background:#ffe082;display:inline-block;pointer-events:none;';
        const text = document.createElement('span');
        text.className = 'long-down-dock-label';
        text.style.pointerEvents = 'none';
        text.textContent = `Long Down >=1h (${S.state.activeLongDownItems.length}) • ${countsText} — Expand`;
        dock.append(dot, text);
        bindSmoothButton(dock, () => { S.state.isLongDownMinimized = false; renderLongDownCard(S.state.activeLongDownItems, true); });
        document.body.appendChild(dock);
      } else {
        const labelEl = dock.querySelector('.long-down-dock-label');
        if (labelEl) labelEl.textContent = `Long Down >=1h (${S.state.activeLongDownItems.length}) • ${countsText} — Expand`;
      }
      if (shouldNotify) triggerVisualSignal(dock, 'long-down-signal');
      return;
    }

    removeOtherMechanicalUi('mechanical-long-down-modal');
    let modal = document.getElementById('mechanical-long-down-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'mechanical-long-down-modal';
      modal.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999999;width:395px;max-width:calc(100vw - 32px);background:#fff;border:2px solid #e65100;border-radius:8px;box-shadow:0 10px 26px rgba(0,0,0,0.18);font-family:Arial,sans-serif;overflow:visible;';

      const header = document.createElement('div');
      header.style.cssText = 'position:relative;z-index:2;background:#e65100;color:#fff;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;font-weight:bold;font-size:13px;border-radius:6px 6px 0 0;';
      const title = document.createElement('span');
      title.className = 'long-down-title';
      const controls = document.createElement('div');
      controls.style.cssText = 'display:flex;align-items:center;gap:6px;';
      const minBtn = document.createElement('button');
      minBtn.type = 'button';
      minBtn.className = 'mech-ui-btn';
      minBtn.textContent = '−';
      minBtn.style.cssText = 'background:rgba(255,255,255,0.2);border:none;color:#fff;font-size:16px;line-height:1;width:24px;height:24px;border-radius:4px;';
      bindSmoothButton(minBtn, () => { S.state.isLongDownMinimized = true; renderLongDownCard(S.state.activeLongDownItems, false); });
      controls.append(createScheduleButton(), minBtn);
      header.append(title, controls);

      const tabBar = createBottomCardTabBarEl('#e65100');

      const body = document.createElement('div');
      body.className = 'long-down-body';
      body.style.cssText = 'position:relative;z-index:2;padding:12px 14px;font-size:13px;color:#222;background:#fff8e1;max-height:270px;overflow-y:auto;';

      const footer = document.createElement('div');
      footer.style.cssText = 'position:relative;z-index:2;padding:8px 14px;background:#f7f7f7;border-top:1px solid #e0e0e0;display:flex;justify-content:flex-end;border-radius:0 0 6px 6px;';
      const minimizeFooterBtn = document.createElement('button');
      minimizeFooterBtn.type = 'button';
      minimizeFooterBtn.className = 'mech-ui-btn';
      minimizeFooterBtn.textContent = 'Minimize';
      minimizeFooterBtn.style.cssText = 'background:#e65100;color:#fff;border:none;padding:6px 12px;border-radius:4px;font-size:12px;';
      bindSmoothButton(minimizeFooterBtn, () => { S.state.isLongDownMinimized = true; renderLongDownCard(S.state.activeLongDownItems, false); });
      footer.appendChild(minimizeFooterBtn);

      modal.append(header, tabBar, body, footer);
      document.body.appendChild(modal);
    }

    syncPeepingGifTopper(modal, S.DOWN_PEEP_GIF_URL);
    const titleEl = modal.querySelector('.long-down-title');
    if (titleEl) titleEl.textContent = `Long Down Watch (>= 1 Hr) — ${S.state.activeLongDownItems.length} Active`;

    updateBottomCardTabBar(modal, '#e65100', `Long Down (${S.state.activeLongDownItems.length})`, () => renderLongDownCard(S.state.activeLongDownItems, false));

    const bodyEl = modal.querySelector('.long-down-body');
    if (bodyEl) {
      if (S.state.activeBottomCardTab === 'repairs') {
        bodyEl.style.background = '#f8fafc';
        renderActiveRepairsIntoBody(bodyEl);
      } else {
        bodyEl.style.background = '#fff8e1';
        bodyEl.replaceChildren();
        const countsLine = document.createElement('div');
        countsLine.style.cssText = 'margin:0 0 8px 0;font-size:11px;font-weight:bold;color:#bf360c;';
        countsLine.textContent = countsText;
        bodyEl.appendChild(countsLine);

        const pepNote = document.createElement('div');
        pepNote.style.cssText = 'margin:0 0 10px 0;padding:8px 10px;background:#ffe0b2;border-left:3px solid #e65100;border-radius:4px;font-size:12px;color:#4e2600;font-weight:bold;';
        pepNote.textContent = 'Heads-up note: Already acknowledged, but running 1 hour or longer—stay sharp, tag/follow up, and push it across the finish line. You got this!';
        bodyEl.appendChild(pepNote);

        S.state.activeLongDownItems.forEach((item) => {
          const card = document.createElement('div');
          card.style.cssText = `border-left:4px solid ${item.isRtj ? '#7c3aed' : '#e65100'};background:#fff;padding:8px 10px;margin-bottom:8px;border-radius:4px;border-top:1px solid #ffe0b2;border-right:1px solid #ffe0b2;border-bottom:1px solid #ffe0b2;`;
          const line1 = document.createElement('div');
          line1.style.cssText = 'font-weight:bold;color:#bf360c;margin-bottom:3px;';
          line1.textContent = `${S.formatCellLabel(item.cellKey)} (${item.owner}) — Tester ${item.testerId} | Handler ${item.handlerId}`;
          if (item.isRtj) line1.appendChild(createRtjBadgeElement());
          const line2 = document.createElement('div');
          line2.style.cssText = 'font-size:12px;color:#333;';
          line2.textContent = `Duration: ${item.formattedDuration} • ${item.reason}${item.causeCode ? ` (${item.causeCode})` : ''}`;
          card.append(line1, line2);
          if (item.isRtj && item.comments) {
            const cmt = document.createElement('div');
            cmt.className = 'mech-rtj-comment';
            cmt.textContent = item.comments;
            card.appendChild(cmt);
          }
          bodyEl.appendChild(card);
        });
      }
    }
    if (shouldNotify) triggerVisualSignal(modal, 'long-down-signal');
  }

  function renderMechanicalAlert(items, ackItems = [], longDownItems = [], forceSignal = false) {
    S.state.activeWaitingItems = items || [];
    S.state.activeAcknowledgedItems = ackItems || [];
    S.state.activeLongDownItems = longDownItems || [];

    if (!S.state.activeWaitingItems.length) {
      const justClearedWaiting = S.state.hadWaitingBefore;
      S.state.hadWaitingBefore = false;
      S.state.currentAlertSignature = '';
      S.state.lastSignalTimestamp = 0;
      S.state.isAlertMinimized = false;

      if (S.state.activeLongDownItems.length > 0) {
        renderLongDownCard(S.state.activeLongDownItems, forceSignal);
      } else {
        S.state.currentLongDownSignature = '';
        S.state.lastLongDownSignalTimestamp = 0;
        S.state.isLongDownMinimized = false;
        renderKudosCard(false);
        if (justClearedWaiting && S.showCelebrationBanner) S.showCelebrationBanner();
      }
      return;
    }

    S.state.hadWaitingBefore = true;
    S.state.currentLongDownSignature = '';
    S.state.lastLongDownSignalTimestamp = 0;
    S.state.isLongDownMinimized = false;
    S.state.isKudosMinimized = false;
    ensureAlertStyles();

    const signature = S.state.activeWaitingItems.map((i) => `${i.uniqueKey}|${i.owner}|${i.comments || ''}`).sort().join('||');
    const now = Date.now();
    const isNewState = signature !== S.state.currentAlertSignature;
    const isReminderDue = now - S.state.lastSignalTimestamp >= S.REMINDER_INTERVAL_MS;

    if (isNewState) {
      S.state.currentAlertSignature = signature;
      S.state.isAlertMinimized = false;
      S.state.activeBottomCardTab = 'main';
    }

    const shouldSignal = forceSignal || isNewState || isReminderDue;
    if (shouldSignal) S.state.lastSignalTimestamp = now;
    const countsText = getCountsSummaryText();

    if (S.state.isAlertMinimized) {
      removeOtherMechanicalUi('mechanical-waiting-dock');
      let dock = document.getElementById('mechanical-waiting-dock');
      if (!dock) {
        dock = document.createElement('button');
        dock.id = 'mechanical-waiting-dock';
        dock.type = 'button';
        dock.className = 'mech-ui-btn';
        dock.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999999;background:#c62828;color:#fff;border:2px solid #fff;border-radius:999px;padding:8px 14px;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;display:flex;align-items:center;gap:8px;';
        const dot = document.createElement('span');
        dot.style.cssText = 'width:9px;height:9px;border-radius:50%;background:#ffeb3b;display:inline-block;pointer-events:none;';
        const text = document.createElement('span');
        text.className = 'mech-dock-label';
        text.style.pointerEvents = 'none';
        text.textContent = `${countsText} — Expand`;
        dock.append(dot, text);
        bindSmoothButton(dock, () => {
          S.state.isAlertMinimized = false;
          renderMechanicalAlert(S.state.activeWaitingItems, S.state.activeAcknowledgedItems, S.state.activeLongDownItems, true);
        });
        document.body.appendChild(dock);
      } else {
        const labelEl = dock.querySelector('.mech-dock-label');
        if (labelEl) labelEl.textContent = `${countsText} — Expand`;
      }
      if (shouldSignal) triggerVisualSignal(dock, 'mech-alert-signal');
      return;
    }

    removeOtherMechanicalUi('mechanical-waiting-popup-modal');
    let modal = document.getElementById('mechanical-waiting-popup-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'mechanical-waiting-popup-modal';
      modal.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999999;width:390px;max-width:calc(100vw - 32px);background:#fff;border:2px solid #c62828;border-radius:8px;font-family:Arial,sans-serif;overflow:visible;';

      const header = document.createElement('div');
      header.style.cssText = 'position:relative;z-index:2;background:#c62828;color:#fff;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;font-weight:bold;font-size:13px;border-radius:6px 6px 0 0;';
      const title = document.createElement('span');
      title.className = 'mech-alert-title';
      const controls = document.createElement('div');
      controls.style.cssText = 'display:flex;align-items:center;gap:6px;';
      const minBtn = document.createElement('button');
      minBtn.type = 'button';
      minBtn.className = 'mech-ui-btn';
      minBtn.textContent = '−';
      minBtn.style.cssText = 'background:rgba(255,255,255,0.18);border:none;color:#fff;font-size:16px;line-height:1;width:24px;height:24px;border-radius:4px;';
      bindSmoothButton(minBtn, () => {
        S.state.isAlertMinimized = true;
        renderMechanicalAlert(S.state.activeWaitingItems, S.state.activeAcknowledgedItems, S.state.activeLongDownItems, false);
      });
      controls.append(createScheduleButton(), minBtn);
      header.append(title, controls);

      const tabBar = createBottomCardTabBarEl('#c62828');

      const body = document.createElement('div');
      body.className = 'mech-alert-body';
      body.style.cssText = 'position:relative;z-index:2;padding:12px 14px;font-size:13px;color:#222;max-height:260px;overflow-y:auto;';

      const footer = document.createElement('div');
      footer.style.cssText = 'position:relative;z-index:2;padding:8px 14px;background:#f7f7f7;border-top:1px solid #e0e0e0;display:flex;justify-content:flex-end;gap:8px;border-radius:0 0 6px 6px;';
      const minimizeFooterBtn = document.createElement('button');
      minimizeFooterBtn.type = 'button';
      minimizeFooterBtn.className = 'mech-ui-btn';
      minimizeFooterBtn.textContent = 'Minimize';
      minimizeFooterBtn.style.cssText = 'background:#c62828;color:#fff;border:none;padding:6px 12px;border-radius:4px;font-size:12px;';
      bindSmoothButton(minimizeFooterBtn, () => {
        S.state.isAlertMinimized = true;
        renderMechanicalAlert(S.state.activeWaitingItems, S.state.activeAcknowledgedItems, S.state.activeLongDownItems, false);
      });
      footer.appendChild(minimizeFooterBtn);

      modal.append(header, tabBar, body, footer);
      document.body.appendChild(modal);
    }

    syncPeepingGifTopper(modal, S.DOWN_PEEP_GIF_URL);
    const titleEl = modal.querySelector('.mech-alert-title');
    const rtjWaitCount = S.state.activeWaitingItems.filter((i) => i.isRtj).length;
    if (titleEl) {
      titleEl.textContent = `Mechanical Waiting (${S.state.activeWaitingItems.length}${rtjWaitCount > 0 ? ` • ${rtjWaitCount} RTJ` : ''}) • In Repair (${S.state.activeAcknowledgedItems.length})`;
    }

    updateBottomCardTabBar(modal, '#c62828', `Waiting (${S.state.activeWaitingItems.length})`, () => {
      renderMechanicalAlert(S.state.activeWaitingItems, S.state.activeAcknowledgedItems, S.state.activeLongDownItems, false);
    });

    const bodyEl = modal.querySelector('.mech-alert-body');
    if (bodyEl) {
      if (S.state.activeBottomCardTab === 'repairs') {
        bodyEl.style.background = '#f8fafc';
        renderActiveRepairsIntoBody(bodyEl);
      } else {
        bodyEl.style.background = '#fff';
        bodyEl.replaceChildren();
        const subnote = document.createElement('p');
        subnote.style.cssText = 'margin:0 0 10px 0;color:#555;font-size:12px;';
        subnote.textContent = `${countsText} (Handler Problem / UNITS SEARCH-LM only):`;
        bodyEl.appendChild(subnote);

        S.state.activeWaitingItems.forEach((item) => {
          const card = document.createElement('div');
          card.style.cssText = `border-left:4px solid ${item.isRtj ? '#7c3aed' : '#c62828'};background:${item.isRtj ? '#faf5ff' : '#fff5f5'};padding:8px 10px;margin-bottom:8px;border-radius:4px;`;

          const line1 = document.createElement('div');
          line1.style.cssText = 'font-weight:bold;margin-bottom:3px;';
          line1.textContent = `${S.formatCellLabel(item.cellKey)} (${item.owner}) — Tester ${item.testerId} | Handler ${item.handlerId}`;
          if (item.isRtj) line1.appendChild(createRtjBadgeElement());

          const line2 = document.createElement('div');
          line2.style.cssText = 'font-size:12px;color:#333;';
          line2.textContent = `Status: ${item.status} — ${item.reason}${item.causeCode ? ` (${item.causeCode})` : ''}${item.duration ? ` (${item.duration} mins)` : ''}`;

          card.append(line1, line2);

          if (item.comments) {
            const cmt = document.createElement('div');
            cmt.className = item.isRtj ? 'mech-rtj-comment' : 'mech-std-comment';
            cmt.textContent = item.comments;
            card.appendChild(cmt);
          }

          bodyEl.appendChild(card);
        });
      }
    }
    if (shouldSignal) triggerVisualSignal(modal, 'mech-alert-signal');
  }

  function updateHistoryDockLabel() {
    const dock = document.getElementById('mech-history-dock');
    if (!dock) return;
    const labelEl = dock.querySelector('.mech-history-dock-label');
    if (!labelEl) return;
    if (S.state.historyScanState.isScanning) {
      labelEl.textContent = S.state.historyScanState.progressTotal > 0
        ? `Scanning ${S.state.historyScanState.progressDone}/${S.state.historyScanState.progressTotal}...`
        : 'Fetching group testers...';
      return;
    }
    const curTester = document.querySelector('#edit-tester-id')?.value || '';
    const crewBadge = S.CREW_PAIR_PRESETS[S.state.activeCrewPreset] ? ` [${S.state.activeCrewPreset}]` : '';
    if (S.state.historyScanState.summary) {
      const s = S.state.historyScanState.summary;
      labelEl.textContent = `Mech Fixes: ${s.totalFixes} (${s.totalRepairMins.toFixed(1)}m)${crewBadge} — Open`;
    } else {
      labelEl.textContent = `${curTester ? `${curTester} ` : ''}History Fixes${crewBadge} — Open`;
    }
  }

  function renderHistoryDock() {
    ensureAlertStyles();
    removeOtherMechanicalUi('mech-history-dock');
    let dock = document.getElementById('mech-history-dock');
    if (!dock) {
      dock = document.createElement('button');
      dock.id = 'mech-history-dock';
      dock.type = 'button';
      dock.className = 'mech-ui-btn';
      dock.title = 'Click to open Mechanical Fixes & Shift Crew Manager';
      dock.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999999;background:#1565c0;color:#fff;border:2px solid #fff;border-radius:999px;padding:8px 14px;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;display:flex;align-items:center;gap:8px;box-shadow:0 8px 20px rgba(21,101,192,0.35);';
      const dot = document.createElement('span');
      dot.style.cssText = 'width:9px;height:9px;border-radius:50%;background:#93c5fd;display:inline-block;pointer-events:none;';
      const text = document.createElement('span');
      text.className = 'mech-history-dock-label';
      text.style.pointerEvents = 'none';
      dock.append(dot, text);
      bindSmoothButton(dock, () => {
        if (!S.state.isScheduleManagerOpen) {
          S.state.activeManagerTab = 'tally';
          S.storageSet(S.ACTIVE_TAB_STORAGE_KEY, 'tally');
        }
        S.state.isScheduleManagerOpen = !S.state.isScheduleManagerOpen;
        renderScheduleManagerPanel();
        if (S.state.isScheduleManagerOpen && !S.state.historyScanState.summary && !S.state.historyScanState.isScanning) {
          if (S.scanHistoryMechanicalFixes) S.scanHistoryMechanicalFixes(S.state.selectedHistGroup, S.state.selectedHistSpan);
        }
      });
      document.body.appendChild(dock);
    }
    updateHistoryDockLabel();
  }

  function createScheduleButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mech-ui-btn mech-schedule-btn';
    btn.textContent = 'Manage';
    btn.title = 'Open full Statusphere manager (Shift Crew, 12h Fixes, Quick Filter, Soundboard)';
    btn.style.cssText = 'background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.45);color:#fff;font-size:11px;font-weight:bold;padding:3px 7px;border-radius:4px;line-height:1.2;';
    bindSmoothButton(btn, () => {
      S.state.isScheduleManagerOpen = !S.state.isScheduleManagerOpen;
      renderScheduleManagerPanel();
      if (S.state.isScheduleManagerOpen && S.state.activeManagerTab === 'tally' && !S.state.historyScanState.summary && !S.state.historyScanState.isScanning) {
        if (S.scanHistoryMechanicalFixes) S.scanHistoryMechanicalFixes(S.state.selectedHistGroup, S.state.selectedHistSpan);
      }
    });
    return btn;
  }

  function createShiftCrewQuickBar() {
    const shift = S.getCurrent12HourShiftInfo ? S.getCurrent12HourShiftInfo() : { shiftLabel: 'Day (9AM–9PM)' };
    const bar = document.createElement('div');
    bar.className = 'mech-shift-crew-bar';

    const lbl = document.createElement('label');
    lbl.setAttribute('for', 'mech-quick-crew-select');
    lbl.textContent = `${shift.shiftLabel.startsWith('Day') ? 'Day' : 'Night'} Crew:`;

    const scopeGroup = document.createElement('div');
    scopeGroup.className = 'mech-scope-pill-group';
    [
      { id: 'CELLS_1_3', text: 'Cells 1–3' },
      { id: 'CELLS_6_8', text: 'Cells 6–8 (5040)' }
    ].forEach((sc) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `mech-scope-pill${S.state.activeCrewGroupScope === sc.id ? ' is-active' : ''}`;
      pill.textContent = sc.text;
      pill.addEventListener('click', (e) => {
        S.markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        S.state.activeCrewGroupScope = sc.id;
        S.storageSet(S.CREW_GROUP_SCOPE_KEY, sc.id);
        renderScheduleManagerPanel();
      });
      scopeGroup.appendChild(pill);
    });

    const sel = document.createElement('select');
    sel.id = 'mech-quick-crew-select';

    const customOpt = document.createElement('option');
    customOpt.value = 'CUSTOM';
    customOpt.textContent = `Custom (${S.getScopedCrewDisplaySummary('CUSTOM')})`;
    sel.appendChild(customOpt);

    Object.keys(S.CREW_PAIR_PRESETS).forEach((pairKey) => {
      const opt = document.createElement('option');
      opt.value = pairKey;
      opt.textContent = `${pairKey} — ${S.getScopedCrewDisplaySummary(pairKey)}`;
      sel.appendChild(opt);
    });
    sel.value = S.CREW_PAIR_PRESETS[S.state.activeCrewPreset] ? S.state.activeCrewPreset : 'CUSTOM';

    sel.addEventListener('change', () => {
      S.markUserUiInteraction();
      if (S.CREW_PAIR_PRESETS[sel.value]) {
        S.applyCrewPresetImmediately(sel.value);
      } else {
        S.state.activeManagerTab = 'roster';
        S.storageSet(S.ACTIVE_TAB_STORAGE_KEY, 'roster');
        renderScheduleManagerPanel();
      }
    });

    const badge = document.createElement('span');
    const confirmed = S.isCrewConfirmedForCurrentShift ? S.isCrewConfirmedForCurrentShift() : false;
    badge.className = `mech-crew-status-tag ${confirmed ? 'is-ok' : 'is-warn'}`;
    badge.textContent = confirmed ? '✓ This Shift' : '⚠ Check Crew';
    badge.title = confirmed
      ? `Crew confirmed for ${shift.shiftLabel}`
      : 'Crew was set in a previous shift — pick today\'s crew from the dropdown';

    bar.append(lbl, scopeGroup, sel, badge);
    upgradeSelectToCustom(sel, 'mech-cselect-crew');
    return bar;
  }

  function createShiftTelemetryBox(includeActions = false) {
    const liveData = S.loadShiftRepairData ? S.loadShiftRepairData() : { shiftLabel: '12h Shift', activeIntervals: {}, completedByTech: {} };
    const box = document.createElement('div');
    box.className = 'mech-shift-stats-box';

    if (includeActions) {
      const controlsBox = document.createElement('div');
      controlsBox.style.cssText = 'margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #cbd5e1;';

      const controlsGrid = document.createElement('div');
      controlsGrid.className = 'mech-hist-controls-grid';

      const groupRow = document.createElement('div');
      groupRow.className = 'mech-sched-preset-row';
      const groupLbl = document.createElement('label');
      groupLbl.setAttribute('for', 'mech-hist-group-select');
      groupLbl.textContent = 'Tester Group:';
      const groupSel = document.createElement('select');
      groupSel.id = 'mech-hist-group-select';
      const groupOpts = S.getHistoryGroupOptions ? S.getHistoryGroupOptions() : [];
      groupOpts.forEach(({ value, label }) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.textContent = label;
        groupSel.appendChild(opt);
      });
      if (!groupOpts.some((o) => o.value === S.state.selectedHistGroup)) {
        S.state.selectedHistGroup = groupOpts[0]?.value || 'OUR_GROUPS';
      }
      groupSel.value = S.state.selectedHistGroup;
      groupSel.addEventListener('change', () => {
        S.markUserUiInteraction();
        S.state.selectedHistGroup = groupSel.value;
        S.storageSet(S.HIST_GROUP_STORAGE_KEY, S.state.selectedHistGroup);
      });
      groupRow.append(groupLbl, groupSel);
      upgradeSelectToCustom(groupSel);

      const spanRow = document.createElement('div');
      spanRow.className = 'mech-sched-preset-row';
      const spanLbl = document.createElement('label');
      spanLbl.setAttribute('for', 'mech-hist-span-select');
      spanLbl.textContent = 'Time Window:';
      const spanSel = document.createElement('select');
      spanSel.id = 'mech-hist-span-select';
      [
        { value: 'CURRENT_SHIFT', label: `Current 12h Shift (${liveData.shiftLabel})` },
        { value: 'PREV_SHIFT', label: 'Previous 12h Shift' },
        { value: '24H', label: 'Last 24 Hours' },
        { value: '7D', label: 'Last 7 Days' },
        { value: '14D', label: 'Last 14 Days' }
      ].forEach(({ value, label }) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.textContent = label;
        spanSel.appendChild(opt);
      });
      spanSel.value = S.state.selectedHistSpan;
      spanSel.addEventListener('change', () => {
        S.markUserUiInteraction();
        S.state.selectedHistSpan = spanSel.value;
        S.storageSet(S.HIST_SPAN_STORAGE_KEY, S.state.selectedHistSpan);
      });
      spanRow.append(spanLbl, spanSel);
      upgradeSelectToCustom(spanSel);

      controlsGrid.append(groupRow, spanRow);
      controlsBox.appendChild(controlsGrid);

      const btnRow = document.createElement('div');
      btnRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;';

      const scanBtn = document.createElement('button');
      scanBtn.type = 'button';
      scanBtn.className = 'mech-ui-btn mech-btn-save mech-btn-scan';
      scanBtn.textContent = S.state.historyScanState.isScanning ? 'Stop Scan' : 'Scan & Sum Fixes';
      bindSmoothButton(scanBtn, () => {
        if (S.state.historyScanState.isScanning) {
          if (S.stopHistoryScan) S.stopHistoryScan();
        } else {
          if (S.scanHistoryMechanicalFixes) S.scanHistoryMechanicalFixes(S.state.selectedHistGroup, S.state.selectedHistSpan);
        }
      });

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'mech-ui-btn mech-btn-save';
      copyBtn.textContent = 'Copy Report';
      bindSmoothButton(copyBtn, () => {
        if (S.buildShiftReportText && S.loadShiftRepairData) {
          navigator.clipboard?.writeText(S.buildShiftReportText(S.loadShiftRepairData())).catch(() => {});
        }
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = 'Copy Report'; }, 1200);
      });

      const toggleExpandBtn = document.createElement('button');
      toggleExpandBtn.type = 'button';
      toggleExpandBtn.className = 'mech-ui-btn mech-btn-reset';
      toggleExpandBtn.textContent = S.state.historyExpandedTechs.size > 0 ? 'Collapse Details' : 'Expand All';
      bindSmoothButton(toggleExpandBtn, () => {
        if (S.state.historyExpandedTechs.size > 0) S.state.historyExpandedTechs.clear();
        else if (S.state.historyScanState.summary) S.state.historyScanState.summary.byTech.forEach((tb) => S.state.historyExpandedTechs.add(tb.tech));
        renderScheduleManagerPanel();
      });

      const resetTallyBtn = document.createElement('button');
      resetTallyBtn.type = 'button';
      resetTallyBtn.className = 'mech-ui-btn mech-btn-reset';
      resetTallyBtn.textContent = 'Clear Cache';
      bindSmoothButton(resetTallyBtn, () => {
        if (S.resetCurrentShiftRepairData) S.resetCurrentShiftRepairData();
        S.state.focusGroupTesterCache = {};
        S.state.historyScanState.summary = null;
        S.state.historyScanState.lastScannedAt = 0;
        S.state.historyExpandedTechs.clear();
        renderScheduleManagerPanel();
      });

      btnRow.append(scanBtn, copyBtn, toggleExpandBtn, resetTallyBtn);
      controlsBox.appendChild(btnRow);

      if (S.state.historyScanState.isScanning) {
        const prog = document.createElement('div');
        prog.id = 'mech-hist-progress-label';
        prog.style.cssText = 'margin-top:8px;font-weight:bold;color:#0369a1;';
        prog.textContent = S.state.historyScanState.progressTotal > 0
          ? `Scanning ${S.state.historyScanState.progressDone} / ${S.state.historyScanState.progressTotal} (${S.state.historyScanState.currentTesterLabel})...`
          : (S.state.historyScanState.currentTesterLabel || 'Fetching tester list...');
        controlsBox.appendChild(prog);
      }

      if (S.state.historyScanState.errorMessage) {
        const errDiv = document.createElement('div');
        errDiv.style.cssText = 'margin-top:8px;color:#b91c1c;font-weight:bold;';
        errDiv.textContent = S.state.historyScanState.errorMessage;
        controlsBox.appendChild(errDiv);
      }

      box.appendChild(controlsBox);
    }

    if (S.state.historyScanState.summary) {
      const s = S.state.historyScanState.summary;

      const kpiStrip = document.createElement('div');
      kpiStrip.className = 'mech-kpi-strip';
      kpiStrip.style.gridTemplateColumns = 'repeat(3, 1fr)';
      [
        { val: String(s.totalFixes), lbl: 'Total Mech Fixes' },
        { val: `${s.totalRepairMins.toFixed(1)}m`, lbl: 'Total Repair Time' },
        { val: String(s.techCount), lbl: `Techs (${s.testersScanned} Testers)` }
      ].forEach(({ val, lbl }) => {
        const card = document.createElement('div');
        card.className = 'mech-kpi-card';
        const v = document.createElement('div');
        v.className = 'mech-kpi-val';
        v.textContent = val;
        const l = document.createElement('div');
        l.className = 'mech-kpi-lbl';
        l.textContent = lbl;
        card.append(v, l);
        kpiStrip.appendChild(card);
      });
      box.appendChild(kpiStrip);

      const metaLine = document.createElement('div');
      metaLine.className = 'mech-shift-stats-title';
      metaLine.textContent = `${S.state.historyScanState.windowLabel} • Avg/Fix: ${S.formatMinutesCompact(s.avgRepairMins)}`;
      box.appendChild(metaLine);

      if (s.activeRepairs.length) {
        const activeHdr = document.createElement('div');
        activeHdr.style.cssText = 'font-weight:bold;color:#b45309;margin:6px 0 4px 0;';
        activeHdr.textContent = `Active / In-Progress Repairs (${s.activeRepairs.length}):`;
        box.appendChild(activeHdr);

        s.activeRepairs.forEach((ar) => {
          const row = document.createElement('div');
          row.className = 'mech-shift-stat-row';
          const left = document.createElement('span');
          left.style.fontWeight = 'bold';
          left.textContent = `${ar.tech} [${S.formatTagLabel(ar.cellKey)} ${ar.testerId}/${ar.handlerId}]`;
          const right = document.createElement('span');
          right.textContent = `${S.formatMinutesCompact(ar.totalEpisodeMins || ar.durationMins)} active`;
          row.append(left, right);
          box.appendChild(row);
        });
      }

      if (!s.byTech.length) {
        const empty = document.createElement('div');
        empty.style.cssText = 'color:#64748b;padding:8px 0;';
        empty.textContent = 'No completed mechanical fixes (JobComplete END) found in this time window.';
        box.appendChild(empty);
      } else {
        s.byTech.forEach((tb) => {
          const isExpanded = S.state.historyExpandedTechs.has(tb.tech);
          const block = document.createElement('div');
          block.className = 'mech-shift-tech-block';

          const head = document.createElement('div');
          head.className = 'mech-shift-tech-head';
          head.title = 'Click to expand/collapse fix details';

          const nameSpan = document.createElement('span');
          nameSpan.textContent = `${isExpanded ? '▼' : '▶'} ${tb.tech}`;
          const matchedCell = S.matchTechToAssignedCell ? S.matchTechToAssignedCell(tb.tech) : null;
          if (matchedCell) {
            const pill = document.createElement('span');
            pill.className = 'mech-tech-cell-pill';
            pill.textContent = S.formatCellLabel(matchedCell);
            nameSpan.appendChild(pill);
          }

          const countSpan = document.createElement('span');
          countSpan.textContent = `${tb.fixes} fix${tb.fixes === 1 ? '' : 'es'} • ${tb.totalRepairMins.toFixed(2)}m (avg ${tb.avgRepairMins.toFixed(2)}m)`;

          head.append(nameSpan, countSpan);
          head.addEventListener('click', (e) => {
            S.markUserUiInteraction();
            e.preventDefault();
            e.stopPropagation();
            if (S.state.historyExpandedTechs.has(tb.tech)) S.state.historyExpandedTechs.delete(tb.tech);
            else S.state.historyExpandedTechs.add(tb.tech);
            renderScheduleManagerPanel();
          });
          block.appendChild(head);

          if (isExpanded && tb.items.length) {
            const listEl = document.createElement('div');
            listEl.className = 'mech-shift-interval-list';
            tb.items.forEach((iv, idx) => {
              const cellLbl = S.formatTagLabel(iv.cellKey);
              const hLbl = iv.handlerId && iv.handlerId !== 'N/A' ? `/${iv.handlerId}` : '';
              const repLbl = iv.repairCode ? ` • ${iv.repairCode}` : '';
              const line = document.createElement('div');
              line.textContent = `#${idx + 1} [${cellLbl} ${iv.testerId}${hLbl}] ${iv.completedAtText} — ${iv.reason}${repLbl}: ${S.formatMinutesCompact(iv.durationMins)}`;
              listEl.appendChild(line);
            });
            block.appendChild(listEl);
          }

          box.appendChild(block);
        });
      }

      if (s.errors.length) {
        const warn = document.createElement('div');
        warn.style.cssText = 'margin-top:8px;font-size:11px;color:#b45309;';
        warn.textContent = `Skipped/error on ${s.errors.length} tester(s): ${s.errors.slice(0, 3).join('; ')}`;
        box.appendChild(warn);
      }
      return box;
    }

    const title = document.createElement('div');
    title.className = 'mech-shift-stats-title';
    title.textContent = `12h Shift Live Watch (${liveData.shiftLabel})${S.state.breakCoverTech ? ` • Break Cover: ${S.state.breakCoverTech}` : ''}`;
    box.appendChild(title);

    const activeList = Object.values(liveData.activeIntervals || {});
    if (activeList.length) {
      const activeHdr = document.createElement('div');
      activeHdr.style.cssText = 'font-weight:bold;color:#b45309;margin:6px 0 4px 0;';
      activeHdr.textContent = 'Active / In-Progress Intervals:';
      box.appendChild(activeHdr);

      activeList.forEach((iv) => {
        const row = document.createElement('div');
        row.className = 'mech-shift-stat-row';
        const left = document.createElement('span');
        left.style.fontWeight = 'bold';
        left.textContent = `${iv.tech} [${S.formatCellLabel(iv.cellKey || 'CELL4')} ${iv.testerId}/${iv.handlerId}]`;
        const right = document.createElement('span');
        right.textContent = `Active: ${S.formatMinutesCompact(iv.intervalMins || 0)}`;
        row.append(left, right);
        box.appendChild(row);
      });
    }

    const empty = document.createElement('div');
    empty.style.color = '#64748b';
    empty.textContent = includeActions
      ? 'Click "Scan & Sum Fixes" above to pull all technician mechanical fixes across INT LCT40, INT NI, and INT 5040.'
      : 'Open "12h Shift Fixes" tab to scan & sum all technician mechanical fixes.';
    box.appendChild(empty);
    return box;
  }

  function createQuickFilterTabBody() {
    const container = document.createElement('div');
    const kpiStrip = document.createElement('div');
    kpiStrip.className = 'mech-kpi-strip';
    [
      { val: String(S.state.visibleRowCountMain), lbl: 'Main Rows' },
      { val: String(S.state.activeWaitingItems.length), lbl: 'Mech Waiting' },
      { val: String(S.state.activeAcknowledgedItems.length), lbl: 'In Repair' },
      { val: String(S.state.activeLongDownItems.length), lbl: 'Long Down >=1h' }
    ].forEach(({ val, lbl }) => {
      const card = document.createElement('div');
      card.className = 'mech-kpi-card';
      const v = document.createElement('div');
      v.className = 'mech-kpi-val';
      v.textContent = val;
      const l = document.createElement('div');
      l.className = 'mech-kpi-lbl';
      l.textContent = lbl;
      card.append(v, l);
      kpiStrip.appendChild(card);
    });
    container.appendChild(kpiStrip);

    const filterCard = document.createElement('div');
    filterCard.className = 'mech-panel-card';

    const filterLabel = document.createElement('div');
    filterLabel.className = 'mech-sched-hint';
    filterLabel.textContent = S.isTesterViewerPage()
      ? 'Quick Cell Filter (syncs with #edit-cell-filter; Cell 4–5 selects INT NI, Cell 6–8 selects INT 5040):'
      : 'Quick Cell Filter applies on Equipment Current Event (/tester_viewer).';
    filterCard.appendChild(filterLabel);

    const chipsBox = document.createElement('div');
    chipsBox.className = 'mech-quick-grid';
    chipsBox.style.marginBottom = '0';
    const currentCellVal = document.querySelector('#edit-cell-filter')?.value || '';
    [
      { val: '', label: 'All Cells' },
      { val: 'CELL1', label: `Cell 1 (${S.formatEffectiveOwner('CELL1')})` },
      { val: 'CELL2', label: `Cell 2 (${S.formatEffectiveOwner('CELL2')})` },
      { val: 'CELL3', label: `Cell 3 (${S.formatEffectiveOwner('CELL3')})` },
      { val: 'CELL4', label: 'Cell 4 (INT NI)' },
      { val: 'CELL5', label: 'Cell 5 (INT NI)' },
      { val: 'CELL6', label: `Cell 6 (${S.formatEffectiveOwner('CELL6')} • 5040)` },
      { val: 'CELL7', label: `Cell 7 (${S.formatEffectiveOwner('CELL7')} • 5040)` },
      { val: 'CELL8', label: `Cell 8 (${S.formatEffectiveOwner('CELL8')} • 5040)` }
    ].forEach(({ val, label }) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `mech-ui-btn mech-cell-chip${currentCellVal === val ? ' is-selected' : ''}`;
      chip.textContent = label;
      bindSmoothButton(chip, () => {
        const sel = document.querySelector('#edit-cell-filter');
        if (sel) {
          sel.value = val;
          sel._syncCustomUi?.();
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        renderScheduleManagerPanel();
      });
      chipsBox.appendChild(chip);
    });
    filterCard.appendChild(chipsBox);
    container.appendChild(filterCard);

    const grid2 = document.createElement('div');
    grid2.className = 'mech-full-grid-2';

    const repairBox = document.createElement('div');
    repairBox.className = 'mech-shift-stats-box';
    const repairTitle = document.createElement('div');
    repairTitle.className = 'mech-shift-stats-title';
    repairTitle.textContent = `Active In-Repair Items (Warn >= ${S.WARN_THRESHOLD_MINS}m / Crit >= ${S.LONG_DOWN_THRESHOLD_MINS}m): ${S.state.activeAcknowledgedItems.length}`;
    repairBox.appendChild(repairTitle);

    if (!S.state.activeAcknowledgedItems.length) {
      const noneMsg = document.createElement('div');
      noneMsg.style.color = '#15803d';
      noneMsg.textContent = 'No active mechanical repairs right now.';
      repairBox.appendChild(noneMsg);
    } else {
      [...S.state.activeAcknowledgedItems]
        .sort((a, b) => (b.durationMins || 0) - (a.durationMins || 0))
        .forEach((it) => {
          const mins = it.durationMins || 0;
          const cls = mins >= S.LONG_DOWN_THRESHOLD_MINS ? 'repair-crit-light' : (mins >= S.WARN_THRESHOLD_MINS ? 'repair-warn-light' : '');
          const row = document.createElement('div');
          row.className = 'mech-shift-stat-row';

          const left = document.createElement('span');
          left.textContent = `${it.owner} — ${S.formatCellLabel(it.cellKey)} ${it.testerId}/${it.handlerId} (${it.reason})`;
          if (it.isRtj) left.appendChild(createRtjBadgeElement());

          const right = document.createElement('span');
          if (cls) right.className = cls;
          right.textContent = it.formattedDuration;

          row.append(left, right);
          repairBox.appendChild(row);
        });
    }

    const watchBox = document.createElement('div');
    watchBox.className = 'mech-shift-stats-box';
    const watchTitle = document.createElement('div');
    watchTitle.className = 'mech-shift-stats-title';
    watchTitle.textContent = `Active Long Downs (>= ${S.LONG_DOWN_THRESHOLD_MINS} mins): ${S.state.activeLongDownItems.length}`;
    watchBox.appendChild(watchTitle);

    if (!S.state.activeLongDownItems.length) {
      const okMsg = document.createElement('div');
      okMsg.style.color = '#15803d';
      okMsg.textContent = 'No mechanical downs at or over 1 hour right now.';
      watchBox.appendChild(okMsg);
    } else {
      S.state.activeLongDownItems.forEach((it) => {
        const row = document.createElement('div');
        row.className = 'mech-shift-stat-row';
        const left = document.createElement('span');
        left.textContent = `${S.formatCellLabel(it.cellKey)} (${it.owner}) — ${it.testerId}/${it.handlerId}: ${it.formattedDuration}`;
        if (it.isRtj) left.appendChild(createRtjBadgeElement());
        row.appendChild(left);
        watchBox.appendChild(row);
      });
    }

    grid2.append(repairBox, watchBox);
    container.appendChild(grid2);
    return container;
  }

  function renderScheduleManagerPanel() {
    ensureAlertStyles();
    closeAllCustomSelectMenus();
    const existing = document.getElementById('mech-schedule-manager-panel');
    if (!S.state.isScheduleManagerOpen) {
      existing?.remove();
      return;
    }
    if (existing) existing.remove();

    const panel = document.createElement('div');
    panel.id = 'mech-schedule-manager-panel';
    if (S.state.isManagerFullMode) panel.classList.add('is-full-mode');
    panel.addEventListener('pointerdown', (e) => { S.markUserUiInteraction(); e.stopPropagation(); });
    panel.addEventListener('keydown', (e) => { S.markUserUiInteraction(); e.stopPropagation(); });

    const header = document.createElement('div');
    header.className = 'mech-sched-header';
    const title = document.createElement('span');
    title.textContent = `Statusphere Command (${S.state.activeCrewPreset})`;

    const headerBtns = document.createElement('div');
    headerBtns.className = 'mech-sched-header-btns';

    const fullModeBtn = document.createElement('button');
    fullModeBtn.id = 'mech-full-mode-btn';
    fullModeBtn.type = 'button';
    fullModeBtn.className = 'mech-ui-btn mech-header-pill-btn';
    fullModeBtn.textContent = S.state.isManagerFullMode ? '🗗 Compact' : '⛶ Full';
    fullModeBtn.title = S.state.isManagerFullMode ? 'Exit full screen view' : 'View in full width & height';
    fullModeBtn.setAttribute('aria-label', S.state.isManagerFullMode ? 'Exit full mode' : 'Enter full mode');
    bindSmoothButton(fullModeBtn, () => {
      S.state.isManagerFullMode = !S.state.isManagerFullMode;
      S.storageSet(S.FULL_MODE_STORAGE_KEY, String(S.state.isManagerFullMode));
      renderScheduleManagerPanel();
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mech-ui-btn mech-header-close-btn';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Close schedule manager');
    bindSmoothButton(closeBtn, () => {
      S.state.isScheduleManagerOpen = false;
      renderScheduleManagerPanel();
      if (S.scheduleFilter) S.scheduleFilter(50);
    });
    headerBtns.append(fullModeBtn, closeBtn);
    header.append(title, headerBtns);

    const tabsBar = document.createElement('div');
    tabsBar.className = 'mech-sched-tabs';
    [
      { id: 'roster', label: 'Roster & Hype' },
      { id: 'tally', label: '12h Shift Fixes' },
      { id: 'filter', label: 'Quick Filter & Watch' }
    ].forEach((t) => {
      const tabBtn = document.createElement('button');
      tabBtn.type = 'button';
      tabBtn.className = `mech-sched-tab${S.state.activeManagerTab === t.id ? ' is-active' : ''}`;
      tabBtn.textContent = t.label;
      tabBtn.addEventListener('click', (e) => {
        S.markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        S.state.activeManagerTab = t.id;
        S.storageSet(S.ACTIVE_TAB_STORAGE_KEY, t.id);
        renderScheduleManagerPanel();
        if (t.id === 'tally' && !S.state.historyScanState.summary && !S.state.historyScanState.isScanning) {
          if (S.scanHistoryMechanicalFixes) S.scanHistoryMechanicalFixes(S.state.selectedHistGroup, S.state.selectedHistSpan);
        }
      });
      tabsBar.appendChild(tabBtn);
    });

    const crewQuickBar = createShiftCrewQuickBar();
    const body = document.createElement('div');
    body.className = 'mech-sched-body';

    const container = document.createElement('div');
    container.className = 'mech-full-container';

    if (S.state.activeManagerTab === 'tally') {
      container.appendChild(createShiftTelemetryBox(true));
      if (S.createHypeSoundboardBar) container.appendChild(S.createHypeSoundboardBar());
      body.appendChild(container);
      panel.append(header, tabsBar, crewQuickBar, body);
      document.body.appendChild(panel);
      return;
    }

    if (S.state.activeManagerTab === 'filter') {
      container.appendChild(createQuickFilterTabBody());
      if (S.createHypeSoundboardBar) container.appendChild(S.createHypeSoundboardBar());
      body.appendChild(container);
      panel.append(header, tabsBar, crewQuickBar, body);
      document.body.appendChild(panel);
      return;
    }

    const rosterGrid = document.createElement('div');
    rosterGrid.className = 'mech-full-grid-2';

    const rosterCard = document.createElement('div');
    rosterCard.className = 'mech-panel-card';

    const hint = document.createElement('div');
    hint.className = 'mech-sched-hint';
    hint.textContent = 'Fine-tune Cell 1–8 owners (Cells 4–5 INT NI, Cells 6–8 INT 5040), mark Absent + Cover, or set Break Cover below:';
    rosterCard.appendChild(hint);

    const breakRow = document.createElement('div');
    breakRow.className = 'mech-sched-preset-row';
    const breakLabel = document.createElement('label');
    breakLabel.setAttribute('for', 'mech-break-cover-input');
    breakLabel.textContent = 'Break Cover:';
    const breakInput = document.createElement('input');
    breakInput.id = 'mech-break-cover-input';
    breakInput.type = 'text';
    breakInput.value = S.state.breakCoverTech;
    breakInput.placeholder = 'Leave blank normally, or type your name during break cover';
    breakInput.addEventListener('input', () => {
      S.markUserUiInteraction();
      S.state.breakCoverTech = breakInput.value.trim();
      S.storageSet(S.BREAK_COVER_STORAGE_KEY, S.state.breakCoverTech);
    });
    breakRow.append(breakLabel, breakInput);
    rosterCard.appendChild(breakRow);

    const knownNames = S.getKnownMechanicNames ? S.getKnownMechanicNames() : [];
    const rowControls = {};

    S.CELL_KEYS.forEach((cellKey) => {
      const entry = S.state.cellSchedule[cellKey] || S.DEFAULT_CELL_SCHEDULE[cellKey];
      const row = document.createElement('div');
      row.className = `mech-cell-row${entry.absent ? ' is-absent' : ''}`;

      const lbl = document.createElement('span');
      lbl.className = 'mech-cell-label';
      lbl.textContent = S.formatCellLabel(cellKey);

      const ownerInput = document.createElement('input');
      ownerInput.type = 'text';
      ownerInput.className = 'mech-owner-input';
      ownerInput.value = entry.owner || '';
      ownerInput.placeholder = 'Owner name';
      ownerInput.addEventListener('input', () => { S.markUserUiInteraction(); });

      const absentLabel = document.createElement('label');
      absentLabel.className = 'mech-absent-toggle';
      const absentCb = document.createElement('input');
      absentCb.type = 'checkbox';
      absentCb.checked = Boolean(entry.absent);
      const absentText = document.createElement('span');
      absentText.textContent = 'Absent';
      absentLabel.append(absentCb, absentText);

      const coverSelect = document.createElement('select');
      coverSelect.className = 'mech-cover-select';
      coverSelect.disabled = !absentCb.checked;

      const noCoverOpt = document.createElement('option');
      noCoverOpt.value = '';
      noCoverOpt.textContent = 'Cover: None';
      coverSelect.appendChild(noCoverOpt);

      knownNames.forEach((name) => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = `Cover: ${name}`;
        coverSelect.appendChild(opt);
      });
      if (entry.coveredBy && !knownNames.includes(entry.coveredBy)) {
        const extraOpt = document.createElement('option');
        extraOpt.value = entry.coveredBy;
        extraOpt.textContent = `Cover: ${entry.coveredBy}`;
        coverSelect.appendChild(extraOpt);
      }
      coverSelect.value = entry.coveredBy || '';

      absentCb.addEventListener('change', () => {
        S.markUserUiInteraction();
        coverSelect.disabled = !absentCb.checked;
        coverSelect._syncCustomUi?.();
        row.classList.toggle('is-absent', absentCb.checked);
      });
      coverSelect.addEventListener('change', () => { S.markUserUiInteraction(); });

      rowControls[cellKey] = { ownerInput, absentCb, coverSelect };
      row.append(lbl, ownerInput, absentLabel, coverSelect);
      upgradeSelectToCustom(coverSelect, 'mech-cselect-cover');
      rosterCard.appendChild(row);
    });

    const actions = document.createElement('div');
    actions.className = 'mech-sched-actions';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'mech-ui-btn mech-btn-reset';
    resetBtn.textContent = 'Reset Defaults';
    bindSmoothButton(resetBtn, () => {
      S.saveScheduleToStorage(S.cloneDefaultSchedule(), 'DEFAULT');
      S.state.breakCoverTech = '';
      S.storageSet(S.BREAK_COVER_STORAGE_KEY, '');
      S.state.isScheduleManagerOpen = false;
      renderScheduleManagerPanel();
      if (S.runFilterNow) S.runFilterNow();
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'mech-ui-btn mech-btn-save';
    saveBtn.textContent = 'Save Custom Roster';
    bindSmoothButton(saveBtn, () => {
      S.state.breakCoverTech = breakInput.value.trim();
      S.storageSet(S.BREAK_COVER_STORAGE_KEY, S.state.breakCoverTech);
      const nextMap = {};
      S.CELL_KEYS.forEach((cellKey) => {
        const ctrl = rowControls[cellKey];
        nextMap[cellKey] = {
          owner: ctrl ? ctrl.ownerInput.value : S.DEFAULT_CELL_SCHEDULE[cellKey].owner,
          absent: ctrl ? ctrl.absentCb.checked : false,
          coveredBy: ctrl && ctrl.absentCb.checked ? ctrl.coverSelect.value : ''
        };
      });
      S.saveScheduleToStorage(nextMap, 'CUSTOM');
      S.state.isScheduleManagerOpen = false;
      renderScheduleManagerPanel();
      if (S.runFilterNow) S.runFilterNow();
    });

    actions.append(resetBtn, saveBtn);
    rosterCard.appendChild(actions);
    if (S.createHypeSoundboardBar) rosterCard.appendChild(S.createHypeSoundboardBar());

    const telemetryCard = createShiftTelemetryBox(false);
    rosterGrid.append(rosterCard, telemetryCard);
    container.appendChild(rosterGrid);
    body.appendChild(container);
    panel.append(header, tabsBar, crewQuickBar, body);
    document.body.appendChild(panel);
  }

  // Export to namespace
  Object.assign(S, {
    upgradeSelectToCustom,
    closeAllCustomSelectMenus,
    bindGlobalCustomSelectEvents,
    applyGlassmorphism,
    applyBgGradientTheme,
    ensureBgGradientDropdown,
    bindSmoothButton,
    ensureAlertStyles,
    renderActiveRepairsIntoBody,
    updateBottomCardTabBar,
    createBottomCardTabBarEl,
    syncPeepingGifTopper,
    createRtjBadgeElement,
    triggerVisualSignal,
    getCountsSummaryText,
    removeOtherMechanicalUi,
    renderKudosCard,
    renderLongDownCard,
    renderMechanicalAlert,
    updateHistoryDockLabel,
    renderHistoryDock,
    createScheduleButton,
    createShiftCrewQuickBar,
    createShiftTelemetryBox,
    createQuickFilterTabBody,
    renderScheduleManagerPanel
  });
})();
