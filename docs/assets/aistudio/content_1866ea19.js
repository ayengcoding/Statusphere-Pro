

(() => {
  'use strict';

  const ALL_SYSTEM_LINKS = [
    {
      category: 'Intest Links',
      items: [
        { name: 'ADYAP', label: 'ADYAP', href: 'http://ashadypappwprd1.ad.analog.com:90/Reports/DetailedTables/Default.aspx?ProdArea=Test', color: '#38bdf8', icon: 'fas fa-chart-line' },
        { name: 'CFC', label: 'CFC', href: 'http://wwmfg.analog.com/wwmfg/apps/Mdm/Cfc', color: '#2dd4bf', icon: 'fa-solid fa-table' },
        { name: 'STDF', label: 'STDFDOWNLOAD', href: 'http://adgtfalcon2.ad.analog.com/STDFDownloadPortal/Agila', color: '#60a5fa', icon: 'fas fa-download' },
        { name: 'MIPS Viewer', label: 'MIPS VIEWER', href: 'http://adgtweb.ad.analog.com/PROV/Viewer/EquipmentStatus', color: '#1b8bef', icon: 'fas fa-desktop' },
        { name: 'Bread', label: 'BREADPORTAL', href: 'http://adgtfalcon2.ad.analog.com/breadportal/#', color: '#fb923c', icon: 'fas fa-bread-slice' },
        { name: 'SECN', label: 'SECN', href: 'https://wwmfg.analog.com/wwmfg/common/CentralLogin/Account/LogIn?ReturnURL=http%3A%2F%2Fwwmfg.analog.com%2Fwwmfg%2Fapps%2FSECN%2FSpecIndex.cfm%3FShowObs%3D0', color: '#f87171', icon: 'fa-solid fa-code' },
        { name: 'Lot Summary', label: 'TEST LOT SUMMARY', href: 'http://adgtwebsrv1.adgt.analog.com/summary/', color: '#4ade80', icon: 'fas fa-list-alt' },
        { name: 'ADLIB', label: 'ADLIB', href: 'http://www.tipd.analog.com/cgi-bin/ADLIB/auth.x?cmd=login', color: '#c084fc', icon: 'fas fa-book' },
        { name: 'C3 Hist', label: 'C3 HISTORICAL', href: 'http://10.116.51.56/C3/HistoricalData.php', color: '#fbbf24', icon: 'fas fa-history' },
        { name: 'TCC', label: 'TCC', href: 'http://adgtesiis1/TCC_ETRAIN', color: '#818cf8', icon: 'fas fa-graduation-cap' },
        { name: 'Spares', label: 'INTEST SPARE', href: 'https://analog-my.sharepoint.com/:x:/r/personal/july_garcesto_analog_com/Documents/INTEST_PARTS_INVENTORY/PARTS_INVENTORY_REV3.xlsx', color: '#ff447f', icon: 'fas fa-tools' },
        { name: 'EqptStatus', label: 'EQUIPMENT STATUS', href: 'http://adgtwebsrv1.adgt.analog.com/eqpt_status/', color: '#38bdf8', icon: 'fas fa-info-circle' },
        { name: 'HMS', label: 'HMS', href: 'http://adphilsapps.ad.analog.com/hms/', color: '#f97316', icon: 'fas fa-warehouse' },
        { name: 'SMR', label: 'SMR', href: 'http://adgtwebapps.ad.analog.com/aims', color: '#ef4444', icon: 'fa-solid fa-bag-shopping' },
        { name: 'SMS', label: 'EHM/SMS', href: 'http://adphilsapps.ad.analog.com/SMSWeb/', color: '#eab308', icon: 'fas fa-envelope-open-text' },
        { name: 'EasyStore', label: 'EASY STORE', href: 'http://adgtwebapps/EasyStore/', color: '#22c55e', icon: 'fas fa-shopping-cart' },
        { name: 'TesterIP', label: 'TESTER IP', href: 'http://adgtwebsrv1.adgt.analog.com/ip_add/index.php?p=y&Platform=CTS_5040', color: '#6366f1', icon: 'fas fa-network-wired' },
        { name: 'CAM', label: 'CAM', href: 'http://adgtwebsrv1.adgt.analog.com/cam/', color: '#ec4899', icon: 'fa-solid fa-microchip' },
        { name: 'QuickRef', label: 'QUICK REF', href: 'http://www.cts.analog.com/OnLine_docs/Quick_Ref/quick_ref.pdf', color: '#f43f5e', icon: 'fas fa-file-pdf' },
        { name: 'MIPS', label: 'MIPS', href: 'http://mips.ad.analog.com/WebLinksNew.aspx', color: '#a855f7', icon: 'fas fa-server' },
        { name: 'PDFSol', label: 'PDF/SOLUTION', href: 'https://dunkin.exensio.pdf.com/Citrix/StoreWeb/', color: '#c71010', icon: 'fas fa-file-contract' },
        { name: 'Dlog', label: 'CTS STDF DLOG', href: 'http://adgtwebsrv1.adgt.analog.com/datalog/index.php', color: '#3f86ec', icon: 'fas fa-database' },
        { name: 'WebTool', label: 'WEB TOOL', href: 'http://ph1hdwwebprd01w:8080/emtwebapp/equipmaintool/login', color: '#10b981', icon: 'fas fa-globe' },
        { name: 'PECN', label: 'PECN', href: 'http://adgtweb.ad.analog.com/PECN/ECN/Records/', color: '#14b8a6', icon: 'fas fa-clipboard-check' },
        { name: 'TST', label: 'TST', href: 'http://adgttstwebprd1.ad.analog.com/tst_gt/tst-testmap', color: '#f59e0b', icon: 'fas fa-map-marked-alt' },
        { name: 'DCD', label: 'DCD', href: 'http://wwmfg.analog.com/wwmfg/apps/Dcd/dcds', color: '#fb923c', icon: 'fas fa-folder-open' },
        { name: 'eOPL', label: 'eOPL', href: 'http://adgtesiis1.ad.analog.com/eOPL/AllOPL?v=allOPL', color: '#8b5cf6', icon: 'fas fa-layer-group' },
        { name: 'HLM', label: 'HLM', href: 'http://wwmbe-hlm.ad.analog.com/apps/hlm/search', color: '#06b6d4', icon: 'fas fa-search' },
        { name: 'Schematics', label: 'SCHEMATICS', href: 'http://wwmbe-hlm.ad.analog.com/apps/hlm2/PSpec', color: '#f43f5e', icon: 'fas fa-project-diagram' },
        { name: 'IQA', label: 'IQA ASSISTANCE', href: 'http://adgtwebapps/iqareceiving/AssistanceRequest.aspx', color: '#2dd4bf', icon: 'fas fa-hands-helping' },
        { name: 'HCheck', label: 'HCHECKLIST', href: 'https://apps.powerapps.com/play/e/default-eaa689b4-8f87-40e0-9c6f-7228de4d754a', color: '#4ade80', icon: 'fas fa-check-square' },
        { name: 'Guides', label: 'GUIDELINES', href: 'https://analog-my.sharepoint.com/:x:/r/personal/july_garcesto_analog_com/Documents/LINKS_MSoffices%20files/INTEST1_Guidelines_links.xlsx', color: '#64748b', icon: 'fas fa-file-signature' },
        { name: 'PDR', label: 'P D R', href: 'https://analog-my.sharepoint.com/:x:/r/personal/july_garcesto_analog_com/Documents/LINKS_MSoffices%20files/INTEST1_PDR_links.xlsx', color: '#94a3b8', icon: 'fas fa-file-alt' },
        { name: 'Train', label: 'TRAINING MODULES', href: 'file://gbatuhan-d01/c/ECERT%20REVIEWER/ADGT%20EQPT%20TRNG/Mock%20Exam.html', color: '#f97316', icon: 'fas fa-chalkboard-teacher' },
        { name: 'MParts', label: 'MULTITEST PARTS', href: '\\\\adgtusr1\\local Files\\Test\\R.Geling\\LINKS\\MULTITEST', color: '#a3816a', icon: 'fa-solid fa-toolbox' },
        { name: 'UPHDMS', label: 'UPH DMS', href: 'https://analog-my.sharepoint.com/:x:/r/personal/july_garcesto_analog_com/Documents/LINKS_MSoffices%20files/UPH_DMS/Profit_E_2024.csv', color: '#1d6f42', icon: 'fas fa-file-csv' },
        { name: 'DICE', label: 'D I C E', href: 'http://dice.ad.analog.com/inlinecontrol/#/', color: '#ef4444', icon: 'fas fa-dice' },
        { name: 'Checker', label: 'SYSTEM CHECKER DB', href: 'https://analog.sharepoint.com/:x:/r/sites/INTEST_HATSUP/Shared%20Documents/Devicetest%20_failure_database.xlsx', color: '#0ea5e9', icon: 'fa-solid fa-check-to-slot' },
        { name: 'Brain', label: 'HANDLER KNOWLEDGE', href: 'https://analog.sharepoint.com/sites/ADGTHPMSharepointPortal/Shared%20Documents/Forms/AllItems.aspx', color: '#eab308', icon: 'fas fa-brain' },
        { name: 'Codigs', label: 'C O D I G S', href: 'http://adgtescgwebprd1.ad.analog.com/codigs/?q=codigs_adgt/ask_expert_system', color: '#38bdf8', icon: 'fas fa-question-circle' }
      ]
    },
    {
      category: 'Opcenter',
      items: [
        { name: 'OPC', label: 'OPcenter', href: 'https://gtopcenter.ad.analog.com/camstarportal/default.htm#/login', color: '#0ea5e9', icon: 'fas fa-broadcast-tower' },
        { name: 'Sphere', label: 'STATUSPHERE', href: 'http://ph1eqtrwebprd01l.ad.analog.com/gt/equiptrkstatus/testerstatus/chart/index', color: '#22c55e', icon: 'fas fa-globe-americas' },
        { name: 'OPCRep', label: 'OPC REPORTS', href: 'http://ph1u2mesprd17/opcenter_reports_portal/', color: '#64748b', icon: 'fas fa-file-invoice' },
        { name: 'eTS', label: 'ETS', href: 'http://ets-adgt.ad.analog.com/testsummary_opc/testsumm.php?testertype=CTS', color: '#4ade80', icon: 'fa-solid fa-print' },
        { name: 'TIS', label: 'TIS/TRS', href: 'http://wwmbe.analog.com/apps/tis/Spec', color: '#a855f7', icon: 'fa-solid fa-screwdriver-wrench' },
        { name: 'SUS', label: 'SUS', href: 'http://testweb2.maxim-ic.com:8080/FTSSE/DocSearch', color: '#38bdf8', icon: 'fas fa-search-plus' },
        { name: 'IRAC', label: 'IRAC', href: 'http://ph1iracwebprd1l.ad.analog.com/irac_adgt/login_page.php', color: '#f43f5e', icon: 'fas fa-biohazard' },
        { name: 'Jira', label: 'JIRA', href: 'https://jira.analog.com/secure/Dashboard.jspa', color: '#2563eb', icon: 'fab fa-jira' },
        { name: 'OPCData', label: 'OPC RAW DATA', href: 'https://app.powerbi.com/groups/me/reports/...', color: '#f59e0b', icon: 'fas fa-columns' },
        { name: 'LotSum', label: 'LOT SUMMARY', href: 'http://adgtweb9.ad.analog.com/testlotsummary/#/', color: '#14b8a6', icon: 'fas fa-poll' }
      ]
    },
    {
      category: 'Others',
      items: [
        { name: 'Jam', label: 'Real Time Jam', href: 'https://ph1rtjwebprd1l.ad.analog.com:8080/rtjreportui/reports/packagecode', color: '#f97316', icon: 'fa-solid fa-chart-line' },
        { name: 'Ticket', label: 'Legacy1 Job Ticket', href: 'https://forms.office.com/Pages/ResponsePage.aspx?id=tImm6oeP4ECcb3Io3k11SnG6qS-kigRPoWwgl0PXBFdUOVBVNUpBTDREQ0lYRVA1OUFBMlRZWkdSQy4u', color: '#d35400', icon: 'fas fa-ticket-alt' },
        { name: 'Office', label: 'MSoffice Online', href: 'https://www.office.com/', color: '#d83b01', icon: 'fab fa-microsoft' },
        { name: 'Circuit', label: 'CIRCUIT', href: 'https://analog.sharepoint.com/sites/TheCircuit', color: '#eab308', icon: 'fas fa-bolt' },
        { name: 'Workday', label: 'WORK DAY', href: 'https://www.myworkday.com/analogdevices/d/home.htmld', color: '#a16207', icon: 'fas fa-briefcase' },
        { name: 'UKG', label: 'U K G', href: 'https://analogdevices-sso.prd.mykronos.com', color: '#3f86ec', icon: 'fas fa-clock' },
        { name: 'Logbox', label: 'LOGBOX', href: 'http://adphilsapps.ad.analog.com/essportal/logviewer/index.aspx', color: '#64748b', icon: 'fas fa-archive' },
        { name: 'Kronos', label: 'KRONOS', href: 'https://analog.kronos.net', color: '#ef4444', icon: 'fas fa-stopwatch' },
        { name: 'Emaus', label: 'EMAUS', href: 'http://adgtweb/emaustracker', color: '#22c55e', icon: 'fas fa-truck-loading' },
        { name: 'Help', label: 'IT SUPPORT', href: 'http://getit.corpnt.analog.com/sc/catalog.product.aspx', color: '#3b82f6', icon: 'fas fa-headset' },
        { name: 'Ademc', label: 'ADEMC', href: 'https://adecmpc.services/login/identifier', color: '#10b981', icon: 'fas fa-shield-alt' },
        { name: 'Fid', label: 'FIDELITY', href: 'https://nb.fidelity.com/public/nb/worldwide/home', color: '#ec4899', icon: 'fas fa-piggy-bank' },
        { name: 'Unlock', label: 'UNLOCK ACCOUNT', href: 'https://passwordreset.microsoftonline.com/', color: '#f59e0b', icon: 'fas fa-key' }
      ]
    }
  ];

  function ensureFontAwesome() {
    if (document.getElementById('mech-fa-cdn')) return;
    const link = document.createElement('link');
    link.id = 'mech-fa-cdn';
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }

  function showLinksToast(message) {
    const old = document.querySelector('.mech-link-toast');
    if (old) old.remove();
    const toast = document.createElement('div');
    toast.className = 'mech-link-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 2600);
  }

  function openAllLinksModal() {
    ensureFontAwesome();
    document.getElementById('mech-links-modal-overlay')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'mech-links-modal-overlay';

    const modal = document.createElement('div');
    modal.id = 'mech-links-modal';

    const header = document.createElement('div');
    header.className = 'mech-links-header';

    const titleBox = document.createElement('div');
    titleBox.className = 'mech-links-title';
    titleBox.innerHTML = '<span>🔗</span><span>Analog & Intest Links Directory</span>';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'mech-links-search-input';
    searchInput.placeholder = 'Search links (e.g. ADYAP, SMS, OPC, HMS)...';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mech-links-close-btn';
    closeBtn.textContent = '×';
    closeBtn.title = 'Close Links (Esc)';

    header.append(titleBox, searchInput, closeBtn);

    const body = document.createElement('div');
    body.className = 'mech-links-body';

    function renderLinkSections(filterTerm = '') {
      body.replaceChildren();
      const term = filterTerm.trim().toLowerCase();
      let matchCount = 0;

      ALL_SYSTEM_LINKS.forEach((section) => {
        const filteredItems = section.items.filter((item) => {
          if (!term) return true;
          return item.name.toLowerCase().includes(term) || item.label.toLowerCase().includes(term) || item.href.toLowerCase().includes(term);
        });

        if (filteredItems.length === 0) return;
        matchCount += filteredItems.length;

        const secTitle = document.createElement('div');
        secTitle.className = 'mech-links-section-title';
        secTitle.textContent = `${section.category} (${filteredItems.length})`;

        const grid = document.createElement('div');
        grid.className = 'mech-links-grid';

        filteredItems.forEach((linkData) => {
          const card = document.createElement('a');
          card.className = 'mech-link-card track-click';
          card.href = linkData.href;
          card.target = '_blank';
          card.setAttribute('data-name', linkData.name);
          card.style.setProperty('--icon-color', linkData.color);

          const iconWrap = document.createElement('div');
          iconWrap.className = 'mech-link-icon-wrap';
          const iconEl = document.createElement('i');
          iconEl.className = linkData.icon;
          iconWrap.appendChild(iconEl);

          const nameSpan = document.createElement('span');
          nameSpan.className = 'mech-link-name';
          nameSpan.textContent = linkData.label;

          card.append(iconWrap, nameSpan);

          card.addEventListener('click', (e) => {
            if (linkData.href.startsWith('file://') || linkData.href.startsWith('\\\\')) {
              e.preventDefault();
              navigator.clipboard?.writeText(linkData.href).catch(() => {});
              showLinksToast(`Path copied to clipboard: ${linkData.href}`);
            }
          });

          grid.appendChild(card);
        });

        body.append(secTitle, grid);
      });

      if (matchCount === 0) {
        const empty = document.createElement('div');
        empty.style.cssText = 'padding:30px;text-align:center;color:#64748b;font-size:14px;font-weight:600;';
        empty.textContent = `No links matching "${filterTerm}"`;
        body.appendChild(empty);
      }
    }

    renderLinkSections();

    searchInput.addEventListener('input', () => {
      renderLinkSections(searchInput.value);
    });

    const closeModal = () => overlay.remove();
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        window.removeEventListener('keydown', handleKey);
      }
    };
    window.addEventListener('keydown', handleKey);

    modal.append(header, body);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    setTimeout(() => searchInput.focus(), 50);
  }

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

  let memoryFallbackSchedule = null;
  let memoryFallbackPreset = 'CUSTOM';
  let memoryFallbackCrewShiftId = '';
  let memoryFallbackCrewGroupScope = 'CELLS_1_3';
  let memoryFallbackTab = 'roster';
  let memoryFallbackBreakTech = '';
  let memoryFallbackHistGroup = 'OUR_GROUPS';
  let memoryFallbackHistSpan = 'CURRENT_SHIFT';
  let memoryFallbackFullMode = false;
  let memoryFallbackBgGradient = 'none';
  let memoryFallbackGlass = true;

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

  const STSLM2_IDS = new Set(['25STSLM2', '10STSLM2', '22STSLM2']);
  const CACHE_TTL_MS = 30000;
  const FETCH_ERROR_COOLDOWN_MS = 120000;
  const REMINDER_INTERVAL_MS = 60000;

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
      const parsed = raw ? JSON.parse(raw) : memoryFallbackSchedule;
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
      return memoryFallbackSchedule ? { ...base, ...memoryFallbackSchedule } : base;
    }
  }

  let CELL_SCHEDULE = loadStoredSchedule();
  let activeCrewPreset = storageGet(PRESET_STORAGE_KEY, memoryFallbackPreset);
  let activeCrewShiftId = storageGet(CREW_SHIFT_STORAGE_KEY, memoryFallbackCrewShiftId);
  let activeCrewGroupScope = storageGet(CREW_GROUP_SCOPE_KEY, memoryFallbackCrewGroupScope);
  if (activeCrewGroupScope !== 'CELLS_1_3' && activeCrewGroupScope !== 'CELLS_6_8') {
    activeCrewGroupScope = 'CELLS_1_3';
  }
  let activeManagerTab = storageGet(ACTIVE_TAB_STORAGE_KEY, memoryFallbackTab);
  let breakCoverTech = storageGet(BREAK_COVER_STORAGE_KEY, memoryFallbackBreakTech).trim();
  let selectedHistGroup = storageGet(HIST_GROUP_STORAGE_KEY, memoryFallbackHistGroup);
  let selectedHistSpan = storageGet(HIST_SPAN_STORAGE_KEY, memoryFallbackHistSpan);
  let isManagerFullMode = storageGet(FULL_MODE_STORAGE_KEY, String(memoryFallbackFullMode)) === 'true';
  let selectedBgGradient = storageGet(BG_GRADIENT_STORAGE_KEY, memoryFallbackBgGradient);
  let isGlassEnabled = storageGet(GLASS_STORAGE_KEY, String(memoryFallbackGlass)) !== 'false';
  let isScheduleManagerOpen = false;
  let activeBottomCardTab = 'main';

  function getScopedCrewCellKeys() {
    return activeCrewGroupScope === 'CELLS_6_8' ? ['CELL6', 'CELL7', 'CELL8'] : ['CELL1', 'CELL2', 'CELL3'];
  }

  function getScopedCrewDisplaySummary(presetKey = activeCrewPreset) {
    const keys = getScopedCrewCellKeys();
    const p = CREW_PAIR_PRESETS[presetKey];
    const a = p ? p[keys[0]] : formatEffectiveOwner(keys[0]);
    const b = p ? p[keys[1]] : formatEffectiveOwner(keys[1]);
    const c = p ? p[keys[2]] : formatEffectiveOwner(keys[2]);
    return `${keys[0].replace('CELL', 'C')}: ${a} | ${keys[1].replace('CELL', 'C')}: ${b} | ${keys[2].replace('CELL', 'C')}: ${c}`;
  }

  function applyGlassmorphism(enabled) {
    isGlassEnabled = Boolean(enabled);
    memoryFallbackGlass = isGlassEnabled;
    storageSet(GLASS_STORAGE_KEY, String(isGlassEnabled));
    document.documentElement.classList.toggle('mech-no-glass', !isGlassEnabled);
    const cb = document.getElementById('mech-glass-toggle');
    if (cb && cb.checked !== isGlassEnabled) cb.checked = isGlassEnabled;
  }

  function applyBgGradientTheme(themeValue) {
    const valid = BG_GRADIENT_THEMES.some((t) => t.value === themeValue) ? themeValue : 'none';
    selectedBgGradient = valid;
    memoryFallbackBgGradient = valid;
    storageSet(BG_GRADIENT_STORAGE_KEY, valid);

    const root = document.documentElement;
    BG_GRADIENT_CLASSES.forEach((cls) => root.classList.remove(cls));
    if (valid !== 'none') root.classList.add(valid);
    applyGlassmorphism(isGlassEnabled);

    const sel = document.getElementById('mech-bg-gradient-select');
    if (sel && sel.value !== valid) sel.value = valid;
  }

  function ensureBgGradientDropdown() {
    if (!isTesterViewerPage()) return null;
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

      BG_GRADIENT_THEMES.forEach(({ value, label: text }) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.textContent = text;
        select.appendChild(opt);
      });

      select.value = selectedBgGradient;
      select.addEventListener('change', (e) => {
        markUserUiInteraction();
        applyBgGradientTheme(e.target.value);
      });

      const glassLabel = document.createElement('label');
      glassLabel.className = 'mech-glass-toggle-label';
      const glassCb = document.createElement('input');
      glassCb.type = 'checkbox';
      glassCb.id = 'mech-glass-toggle';
      glassCb.checked = isGlassEnabled;
      glassCb.addEventListener('change', () => {
        markUserUiInteraction();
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
        markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        openAllLinksModal();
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
    applyGlassmorphism(isGlassEnabled);
    return select;
  }

  applyBgGradientTheme(selectedBgGradient);

  let isApplyingFilter = false;
  let scheduledApplyTimer = null;
  let currentAlertSignature = '';
  let currentLongDownSignature = '';
  let lastSignalTimestamp = 0;
  let lastLongDownSignalTimestamp = 0;
  let lastQuoteRotateTimestamp = Date.now();
  let lastUserUiInteraction = 0;
  let isAlertMinimized = false;
  let isLongDownMinimized = false;
  let isKudosMinimized = false;
  let kudosQuoteIndex = 0;
  let activeWaitingItems = [];
  let activeAcknowledgedItems = [];
  let activeLongDownItems = [];
  let visibleRowCountMain = 0;
  let visibleRowCountWaiting = 0;
  let hadWaitingBefore = false;
  let fetchErrorUntil = 0;
  let intNiCache = { timestamp: 0, mainRowsHtml: [], waitingRowsHtml: [], promise: null };

  let focusGroupTesterCache = {};
  let historyScanRunId = 0;
  let historyExpandedTechs = new Set();
  let historyScanState = {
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
  };

  let openCustomSelectCloser = null;
  let customSelectGlobalBound = false;
  let hypeAudioCtx = null;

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
      markUserUiInteraction();
      const wasOpen = wrap.classList.contains('is-open');
      closeAllCustomSelectMenus();
      if (wasOpen) return;

      const menu = document.createElement('div');
      menu.className = 'mech-cselect-menu' + (isManagerFullMode && selectEl.closest('#mech-schedule-manager-panel') ? ' is-full-mode' : '');
      menu.setAttribute('role', 'listbox');
      menu.addEventListener('pointerdown', (e) => { markUserUiInteraction(); e.stopPropagation(); });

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
          markUserUiInteraction();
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
      markUserUiInteraction();
      e.preventDefault();
      e.stopPropagation();
      openMenu();
    });

    return wrap;
  }

  function canUseAudioContext() {
    return !navigator.userActivation || navigator.userActivation.hasBeenActive;
  }

  function ensureHypeAudio() {
    if (!canUseAudioContext()) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!hypeAudioCtx) hypeAudioCtx = new AudioCtx();
    if (hypeAudioCtx.state === 'suspended') hypeAudioCtx.resume().catch(() => {});
    return hypeAudioCtx;
  }

  function playHypeTone(freq, duration = 0.16, type = 'sine', delay = 0, gainPeak = 0.12) {
    const ctx = ensureHypeAudio();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  const HYPE_SFX = {
    chime: () => {
      playHypeTone(659.25, 0.14, 'triangle', 0);
      playHypeTone(880.0, 0.25, 'triangle', 0.12);
    },
    levelup: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playHypeTone(f, 0.12, 'square', i * 0.08, 0.07));
    },
    rimshot: () => {
      playHypeTone(392.0, 0.09, 'triangle', 0, 0.14);
      playHypeTone(392.0, 0.09, 'triangle', 0.11, 0.14);
      playHypeTone(493.88, 0.24, 'sawtooth', 0.22, 0.11);
    },
    hype: () => {
      playHypeTone(587.33, 0.11, 'sawtooth', 0, 0.09);
      playHypeTone(783.99, 0.11, 'sawtooth', 0.1, 0.09);
      playHypeTone(1046.5, 0.24, 'triangle', 0.2, 0.12);
    }
  };

  function showCelebrationBanner(text = 'Zero Waiting! All queued mechanical items cleared 🎉') {
    document.getElementById('mech-celebration-banner')?.remove();
    const banner = document.createElement('div');
    banner.id = 'mech-celebration-banner';
    banner.textContent = text;
    banner.style.cssText = 'position:fixed;top:16px;right:18px;z-index:1000002;background:#0f766e;color:#fff;border:2px solid #99f6e4;padding:10px 16px;border-radius:8px;font-family:Arial,sans-serif;font-weight:bold;font-size:13px;box-shadow:0 10px 24px rgba(15,23,42,0.28)';
    document.body.appendChild(banner);
    HYPE_SFX.levelup();
    setTimeout(() => banner.remove(), 4200);
  }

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
    return activeCrewShiftId === getCurrent12HourShiftInfo().shiftId;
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
      const raw = window.localStorage.getItem(SHIFT_REPAIR_KEY);
      if (!raw) return fresh;
      const parsed = JSON.parse(raw);
      if (parsed.shiftId !== shift.shiftId) return fresh;
      return { ...fresh, activeIntervals: parsed.activeIntervals || {}, completedByTech: parsed.completedByTech || {} };
    } catch (_) {
      return fresh;
    }
  }

  function saveShiftRepairData(data) {
    try { window.localStorage.setItem(SHIFT_REPAIR_KEY, JSON.stringify(data)); } catch (_) {}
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
    if (breakCoverTech) return breakCoverTech;
    return formatEffectiveOwner(cellKey);
  }

  function matchTechToAssignedCell(techName) {
    const rawLower = (techName || '').toLowerCase();
    const tokens = new Set(rawLower.split(/[^a-z0-9]+/).filter(Boolean));
    for (const cellKey of getScopedCrewCellKeys()) {
      const owner = formatEffectiveOwner(cellKey).toLowerCase().replace(/^sir\s+/i, '').trim();
      if (!owner || owner === 'unassigned') continue;
      const ownerTokens = owner.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
      const matched = ownerTokens.some((ot) => {
        if (tokens.has(ot)) return true;
        const aliases = TECH_NAME_ALIASES[ot];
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
      const transColIdx = getColumnIndex(table, ['Trans Date', 'Transdate', 'Start Date']);
      const durColIdx = getColumnIndex(table, ['Duration (Min.)', 'Duration (mins)', 'Duration']);
      const statusColIdx = getColumnIndex(table, ['Status']);
      const reasonColIdx = getColumnIndex(table, ['Status Reason']);
      const causeColIdx = getColumnIndex(table, ['Cause Code', 'Causecode']);
      const empColIdx = getColumnIndex(table, ['Employee ID', 'Employeeid']);
      const testerHandlerColIdx = getColumnIndex(table, ['Tester/Handler ID', 'Tester ID']);
      const handlerColIdx = getColumnIndex(table, ['Handler ID']);
      const eventColIdx = getColumnIndex(table, ['Event Executed', 'Eventexecuted']);
      if (testerHandlerColIdx < 0) return;

      getDataRows(table).forEach((row) => {
        const rawTrans = transColIdx >= 0 ? extractCellText(row, transColIdx) : '';
        const rowTimeMs = parseTransDateMs(rawTrans, nowMs);
        if (rowTimeMs !== null && rowTimeMs < shiftStartMs) return;

        const rawTesterHandler = extractCellText(row, testerHandlerColIdx);
        const rawTesterId = rawTesterHandler.split('/')[0].trim() || rawTesterHandler;
        const normTesterId = normalizeTesterId(rawTesterId);
        const cellKey = getCellForTesterId(normTesterId) || 'CELL4';
        const status = normalizeStatusText(extractCellText(row, statusColIdx) || '');
        const reason = extractCellText(row, reasonColIdx) || '';
        const causeCode = extractCellText(row, causeColIdx) || '';
        const durMins = durColIdx >= 0 ? parseDurationMinutes(extractCellText(row, durColIdx)) : 0;
        const handlerId = handlerColIdx >= 0 && extractCellText(row, handlerColIdx)
          ? extractCellText(row, handlerColIdx)
          : (rawTesterHandler.includes('/') ? rawTesterHandler.split('/')[1].trim() : 'N/A');
        const eventExecuted = (eventColIdx >= 0 ? extractCellText(row, eventColIdx) : '').toLowerCase();
        const empName = empColIdx >= 0 ? extractCellText(row, empColIdx) : '';
        const tech = resolveTechForRow(empName, cellKey);

        const isMechDown = isMechanicalAttendableRow(status, reason, causeCode);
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
        existing.tech = breakCoverTech && /^Unassigned$/i.test(info.tech) ? breakCoverTech : info.tech;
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
        if (nowMs - iv.clearedSinceMs >= ENDORSE_CONFIRM_MS) {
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
    const scopedKeys = getScopedCrewCellKeys();
    const opts = [
      { value: 'OUR_GROUPS', label: 'Our Groups (INT LCT40 + INT NI + INT 5040)' },
      { value: 'FG_INT_LCT40', label: 'Focus Group: INT LCT40' },
      { value: 'FG_INT_NI', label: 'Focus Group: INT NI' },
      { value: 'FG_INT_5040', label: 'Focus Group: INT 5040' },
      { value: 'ACTIVE_CELLS', label: 'Active Cells Only (Cell 1–3)' },
      { value: 'CELL1', label: `Cell 1 (${formatEffectiveOwner('CELL1')})` },
      { value: 'CELL2', label: `Cell 2 (${formatEffectiveOwner('CELL2')})` },
      { value: 'CELL3', label: `Cell 3 (${formatEffectiveOwner('CELL3')})` },
      { value: 'CELL6', label: `Cell 6 (${formatEffectiveOwner('CELL6')})` },
      { value: 'CELL7', label: `Cell 7 (${formatEffectiveOwner('CELL7')})` },
      { value: 'CELL8', label: `Cell 8 (${formatEffectiveOwner('CELL8')})` }
    ];
    if (scopedKeys[0] === 'CELL6') {
      opts.splice(5, 0, { value: 'CELLS_6_8', label: 'Cells 6–8 (INT 5040)' });
    }
    if (isTesterHistoryPage()) {
      const cur = document.querySelector('#edit-tester-id')?.value || 'Current';
      opts.unshift({ value: 'CURRENT_TESTER', label: `Current Page (${cur})` });
    }
    return opts;
  }

  function extractHistoryFormMeta(doc) {
    const form = doc.querySelector('#equiptrkid-filter-form') || doc.querySelector('form[data-drupal-selector="equiptrkid-filter-form"]');
    const rawAction = form?.getAttribute('action') || HISTORY_INDEX_PATH;
    const actionUrl = new URL(rawAction, window.location.origin).toString();
    const formBuildId = form?.querySelector('input[name="form_build_id"]')?.value || '';
    const formId = form?.querySelector('input[name="form_id"]')?.value || 'equiptrkId_filter_form';
    const select = doc.querySelector('#edit-tester-id');
    const testerOptions = select
      ? [...select.querySelectorAll('option')].map((o) => (o.value || o.textContent || '').trim()).filter(Boolean)
      : [];
    const normalizedToOption = new Map();
    testerOptions.forEach((optVal) => {
      normalizedToOption.set(normalizeTesterId(optVal), optVal);
      normalizedToOption.set(optVal.toUpperCase(), optVal);
    });
    const selectedTester = select?.querySelector('option[selected]')?.value || select?.value || '';
    return { actionUrl, formBuildId, formId, testerOptions, normalizedToOption, selectedTester };
  }

  async function fetchHistoryIndexMeta(preferCurrentDoc = false) {
    if (preferCurrentDoc && isTesterHistoryPage()) {
      const meta = extractHistoryFormMeta(document);
      if (meta.formBuildId && meta.testerOptions.length) return meta;
    }
    const resp = await fetch(new URL(HISTORY_INDEX_PATH, window.location.origin).toString(), {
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
      (g) => !focusGroupTesterCache[g] || now - focusGroupTesterCache[g].ts >= FOCUS_GROUP_CACHE_TTL_MS
    );

    if (uncached.length > 0) {
      const viewerUrl = new URL(VIEWER_INDEX_PATH, window.location.origin).toString();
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
          const tIdx = getColumnIndex(table, ['Tester ID', 'Tester/Handler ID']);
          if (tIdx < 0) return;
          getDataRows(table).forEach((row) => {
            const raw = extractCellText(row, tIdx).split('/')[0].trim();
            if (raw) ids.push(raw);
          });
        });
        return [...new Set(ids)];
      };

      const getDoc = await getViewerForm();
      const form = getDoc.querySelector('#equiptrkviewer-filter-form');
      const actionUrl = new URL(form?.getAttribute('action') || VIEWER_INDEX_PATH, window.location.origin).toString();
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
        const returnedSel = postDoc.querySelector('#edit-tester-type option[selected]')?.value || postDoc.querySelector('#edit-tester-type')?.value || '';
        if (returnedSel && returnedSel.toUpperCase() !== optVal.toUpperCase()) {
          const freshDoc = await getViewerForm();
          formBuildId = freshDoc.querySelector('input[name="form_build_id"]')?.value || formBuildId;
          postDoc = await postGroup(formBuildId);
        }
        const nextBuildId = postDoc.querySelector('#equiptrkviewer-filter-form input[name="form_build_id"]')?.value;
        if (nextBuildId) formBuildId = nextBuildId;

        const extracted = extractViewerTesterIds(postDoc);
        focusGroupTesterCache[groupLabel] = { ts: Date.now(), ids: extracted };
      }
    }

    const testerToGroup = new Map();
    const combinedRaw = [];

    targetGroups.forEach((groupLabel) => {
      const ids = focusGroupTesterCache[groupLabel]?.ids || [];
      ids.forEach((rawId) => {
        const norm = normalizeTesterId(rawId);
        if (!testerToGroup.has(norm)) testerToGroup.set(norm, groupLabel);
        combinedRaw.push(rawId);
      });
    });

    if (targetGroups.includes('INT LCT40')) {
      [...CELL_TESTER_MAP.CELL1, ...CELL_TESTER_MAP.CELL2, ...CELL_TESTER_MAP.CELL3]
        .filter((id) => /LCT$/i.test(id))
        .forEach((id) => {
          const norm = normalizeTesterId(id);
          if (!testerToGroup.has(norm)) testerToGroup.set(norm, 'INT LCT40');
          combinedRaw.push(id);
        });
    }
    if (targetGroups.includes('INT NI')) {
      [...STSLM2_IDS, ...CELL_TESTER_MAP.CELL4, ...CELL_TESTER_MAP.CELL5].forEach((id) => {
        const norm = normalizeTesterId(id);
        if (!testerToGroup.has(norm)) testerToGroup.set(norm, 'INT NI');
        combinedRaw.push(id);
      });
    }
    if (targetGroups.includes('INT 5040')) {
      [...CELL_TESTER_MAP.CELL6, ...CELL_TESTER_MAP.CELL7, ...CELL_TESTER_MAP.CELL8].forEach((id) => {
        const norm = normalizeTesterId(id);
        if (!testerToGroup.has(norm)) testerToGroup.set(norm, 'INT 5040');
        combinedRaw.push(id);
      });
    }

    const mappedSet = new Set();
    const result = [];
    combinedRaw.forEach((rawId) => {
      const norm = normalizeTesterId(rawId);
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

  async function fetchSingleTesterHistoryDoc(testerOptionValue, durHr, metaState) {
    const postOnce = async (meta) => {
      const body = new URLSearchParams();
      body.set('tester_id', testerOptionValue);
      body.set('dur_hr', String(durHr));
      body.set('text_search', '');
      body.set('op', 'Go');
      if (meta.formBuildId) body.set('form_build_id', meta.formBuildId);
      body.set('form_id', meta.formId || 'equiptrkId_filter_form');

      const resp = await fetch(meta.actionUrl, {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });
      if (!resp.ok) throw new Error(`POST failed (${resp.status}) for ${testerOptionValue}`);
      return new DOMParser().parseFromString(await resp.text(), 'text/html');
    };

    let doc = await postOnce(metaState.meta);
    let returnedMeta = extractHistoryFormMeta(doc);

    if (returnedMeta.selectedTester && normalizeTesterId(returnedMeta.selectedTester) !== normalizeTesterId(testerOptionValue)) {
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

    const transColIdx = getColumnIndex(table, ['Trans Date', 'Transdate', 'Start Date']);
    const durColIdx = getColumnIndex(table, ['Duration (Min.)', 'Duration (mins)', 'Duration']);
    const statusColIdx = getColumnIndex(table, ['Status']);
    const reasonColIdx = getColumnIndex(table, ['Status Reason']);
    const causeColIdx = getColumnIndex(table, ['Cause Code', 'Causecode']);
    const commentsColIdx = getColumnIndex(table, ['Comments']);
    const empColIdx = getColumnIndex(table, ['Employee ID', 'Employeeid']);
    const testerHandlerColIdx = getColumnIndex(table, ['Tester/Handler ID', 'Tester ID']);
    const eventColIdx = getColumnIndex(table, ['Event Executed', 'Eventexecuted']);
    const stageColIdx = getColumnIndex(table, ['Stage Name']);
    const repairColIdx = getColumnIndex(table, ['Repair Code']);

    const rows = getDataRows(table).slice().reverse();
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
      const rawTrans = transColIdx >= 0 ? extractCellText(row, transColIdx) : '';
      const rowTimeMs = parseTransDateMs(rawTrans, nowMs);
      const durMins = durColIdx >= 0 ? parseDurationMinutes(extractCellText(row, durColIdx)) : 0;
      const status = normalizeStatusText(statusColIdx >= 0 ? extractCellText(row, statusColIdx) : '');
      const reason = reasonColIdx >= 0 ? extractCellText(row, reasonColIdx) : '';
      const causeCode = causeColIdx >= 0 ? extractCellText(row, causeColIdx) : '';
      const comments = commentsColIdx >= 0 ? extractCellText(row, commentsColIdx) : '';
      const empName = (empColIdx >= 0 ? extractCellText(row, empColIdx) : '').trim();
      const rawTesterHandler = testerHandlerColIdx >= 0 ? extractCellText(row, testerHandlerColIdx) : fallbackTesterId;
      const testerId = (rawTesterHandler.split('/')[0] || fallbackTesterId || '').trim();
      const handlerId = rawTesterHandler.includes('/') ? rawTesterHandler.split('/')[1].trim() : 'N/A';
      const normTesterId = normalizeTesterId(testerId || fallbackTesterId);
      const cellKey = getCellForTesterId(normTesterId) || testerToGroup?.get(normTesterId) || 'OTHER';
      const eventExecuted = (eventColIdx >= 0 ? extractCellText(row, eventColIdx) : '').trim().toLowerCase();
      const stageName = (stageColIdx >= 0 ? extractCellText(row, stageColIdx) : '').trim().toUpperCase();
      const repairCode = (repairColIdx >= 0 ? extractCellText(row, repairColIdx) : '').trim().toUpperCase();

      const isMech = isMechanicalAttendableRow(status, reason, causeCode);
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
    if (!isTesterHistoryPage()) return null;
    const nowMs = Date.now();
    const win = getHistoryWindowConfig(selectedHistSpan, nowMs);
    const currentTester = document.querySelector('#edit-tester-id')?.value || '';
    const { fixes, activeRepairs } = parseTesterHistoryDoc(document, currentTester, win.startMs, win.endMs, nowMs);
    const summary = aggregateHistoryResults(fixes, activeRepairs, currentTester ? 1 : 0, []);
    historyScanState = {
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
    return historyScanState;
  }

  async function scanHistoryMechanicalFixes(groupKey = selectedHistGroup, spanKey = selectedHistSpan) {
    const runId = ++historyScanRunId;
    const nowMs = Date.now();
    const win = getHistoryWindowConfig(spanKey, nowMs);

    if (groupKey === 'CURRENT_TESTER' && isTesterHistoryPage()) {
      const selectedDur = document.querySelector('#edit-dur-hr')?.value || '';
      const currentTester = document.querySelector('#edit-tester-id')?.value || '';
      if (!selectedDur || Number(selectedDur) >= Number(win.durHr)) {
        refreshCurrentHistoryPageSummaryOnly();
        updateHistoryDockLabel();
        if (isScheduleManagerOpen && activeManagerTab === 'tally') renderScheduleManagerPanel();
        return historyScanState;
      }
      groupKey = currentTester ? 'CURRENT_TESTER' : 'OUR_GROUPS';
    }

    historyScanState = {
      ...historyScanState,
      isScanning: true,
      progressDone: 0,
      progressTotal: 0,
      currentTesterLabel: 'Fetching Focus Group testers (INT LCT40 / INT NI / INT 5040)...',
      groupKey,
      spanKey: win.spanKey,
      windowLabel: win.label,
      errorMessage: ''
    };
    if (isScheduleManagerOpen && activeManagerTab === 'tally') renderScheduleManagerPanel();

    try {
      const initialMeta = await fetchHistoryIndexMeta(true);
      if (runId !== historyScanRunId) return null;

      const metaState = { meta: initialMeta };
      const { testers, testerToGroup } = await resolveTesterListForGroup(groupKey, initialMeta);
      if (runId !== historyScanRunId) return null;

      if (!testers.length) {
        historyScanState = {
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
        updateHistoryDockLabel();
        if (isScheduleManagerOpen && activeManagerTab === 'tally') renderScheduleManagerPanel();
        return historyScanState;
      }

      historyScanState.progressTotal = testers.length;
      updateHistoryScanProgressUi();

      const allFixes = [];
      const allActiveRepairs = [];
      const errors = [];
      let doneCount = 0;

      const currentDocTester = isTesterHistoryPage() ? document.querySelector('#edit-tester-id')?.value || '' : '';
      const currentDocDur = isTesterHistoryPage() ? Number(document.querySelector('#edit-dur-hr')?.value || 0) : 0;

      let cursor = 0;
      const worker = async () => {
        while (cursor < testers.length) {
          if (runId !== historyScanRunId) return;
          const testerId = testers[cursor++];
          historyScanState.currentTesterLabel = testerId;
          try {
            let doc;
            if (currentDocTester && normalizeTesterId(currentDocTester) === normalizeTesterId(testerId) && currentDocDur >= Number(win.durHr)) {
              doc = document;
            } else {
              doc = await fetchSingleTesterHistoryDoc(testerId, win.durHr, metaState);
            }
            if (runId !== historyScanRunId) return;
            const parsed = parseTesterHistoryDoc(doc, testerId, win.startMs, win.endMs, nowMs, testerToGroup);
            allFixes.push(...parsed.fixes);
            allActiveRepairs.push(...parsed.activeRepairs);
          } catch (err) {
            errors.push(`${testerId}: ${err?.message || 'Fetch error'}`);
          }
          doneCount += 1;
          historyScanState.progressDone = doneCount;
          updateHistoryScanProgressUi();
        }
      };

      const workers = [];
      for (let i = 0; i < Math.min(HISTORY_SCAN_CONCURRENCY, testers.length); i += 1) workers.push(worker());
      await Promise.all(workers);

      if (runId !== historyScanRunId) return null;

      historyScanState = {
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
      updateHistoryDockLabel();
      if (isScheduleManagerOpen && activeManagerTab === 'tally') renderScheduleManagerPanel();
      return historyScanState;
    } catch (err) {
      if (runId !== historyScanRunId) return null;
      historyScanState = {
        ...historyScanState,
        isScanning: false,
        currentTesterLabel: '',
        errorMessage: err?.message || 'Failed to scan Equipment History.'
      };
      updateHistoryDockLabel();
      if (isScheduleManagerOpen && activeManagerTab === 'tally') renderScheduleManagerPanel();
      return historyScanState;
    }
  }

  function stopHistoryScan() {
    historyScanRunId += 1;
    historyScanState.isScanning = false;
    historyScanState.currentTesterLabel = '';
    if (isScheduleManagerOpen && activeManagerTab === 'tally') renderScheduleManagerPanel();
  }

  function updateHistoryScanProgressUi() {
    const el = document.getElementById('mech-hist-progress-label');
    if (el && historyScanState.isScanning) {
      el.textContent = historyScanState.progressTotal > 0
        ? `Scanning ${historyScanState.progressDone} / ${historyScanState.progressTotal} (${historyScanState.currentTesterLabel})...`
        : historyScanState.currentTesterLabel;
    }
  }

  function formatTagLabel(cellKey) {
    if (!cellKey || cellKey === 'OTHER') return 'Other';
    if (cellKey.startsWith('CELL')) return formatCellLabel(cellKey);
    return cellKey;
  }

  function buildShiftReportText(liveData) {
    if (historyScanState.summary) {
      const s = historyScanState.summary;
      const groupOpt = getHistoryGroupOptions().find((o) => o.value === historyScanState.groupKey);
      const groupName = groupOpt ? groupOpt.label : historyScanState.groupKey;
      const lines = [
        'Statusphere Mechanical Fixes Report',
        `Crew (${activeCrewPreset} • ${getScopedCrewDisplaySummary()})`,
        `Scope: ${groupName} (${s.testersScanned} tester(s)) | Window: ${historyScanState.windowLabel}`,
        `Total Fixes: ${s.totalFixes} | Total Repair Time: ${formatMinutesCompact(s.totalRepairMins)} | Avg/Fix: ${formatMinutesCompact(s.avgRepairMins)} | Techs: ${s.techCount}`
      ];

      if (s.byTech.length) {
        lines.push('--- Summed Fixes by Technician ---');
        s.byTech.forEach((tb, idx) => {
          const crewCell = matchTechToAssignedCell(tb.tech);
          const crewTag = crewCell ? ` [${formatCellLabel(crewCell)}]` : '';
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
      `Crew (${activeCrewPreset} • ${getScopedCrewDisplaySummary()})`,
      `Active Waiting: ${activeWaitingItems.length} | In Repair: ${activeAcknowledgedItems.length} | Long Down >=1h: ${activeLongDownItems.length}`
    ];

    Object.entries(liveData.completedByTech || {}).forEach(([tech, st]) => {
      const list = Array.isArray(st.intervals) ? st.intervals : [];
      const eachDur = list.length
        ? list.map((iv, idx) => `#${idx + 1} [${formatCellLabel(iv.cellKey || 'CELL4')} ${iv.testerId}/${iv.handlerId || 'N/A'}]: ${formatMinutesCompact(iv.durationMins)}`).join(', ')
        : formatMinutesCompact(st.totalRepairMins || 0);
      lines.push(`${tech}: ${st.fixes || 0} fix(es) — Durations: ${eachDur} | Total: ${formatMinutesCompact(st.totalRepairMins || 0)}`);
    });
    return lines.join('\n');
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
    const shiftId = getCurrent12HourShiftInfo().shiftId;
    CELL_SCHEDULE = clean;
    activeCrewPreset = presetLabel || 'CUSTOM';
    activeCrewShiftId = shiftId;
    memoryFallbackSchedule = cloneDefaultSchedule();
    CELL_KEYS.forEach((key) => { memoryFallbackSchedule[key] = { ...clean[key] }; });
    memoryFallbackPreset = activeCrewPreset;
    memoryFallbackCrewShiftId = shiftId;
    storageSet(SCHEDULE_STORAGE_KEY, JSON.stringify(CELL_SCHEDULE));
    storageSet(PRESET_STORAGE_KEY, activeCrewPreset);
    storageSet(CREW_SHIFT_STORAGE_KEY, activeCrewShiftId);
    return true;
  }

  function applyCrewPresetImmediately(presetKey) {
    if (!CREW_PAIR_PRESETS[presetKey]) return;
    const nextSchedule = cloneDefaultSchedule();
    CELL_KEYS.forEach((k) => { nextSchedule[k] = { ...CELL_SCHEDULE[k] }; });
    getScopedCrewCellKeys().forEach((k) => {
      if (CREW_PAIR_PRESETS[presetKey][k]) {
        nextSchedule[k] = { owner: CREW_PAIR_PRESETS[presetKey][k], absent: false, coveredBy: '' };
      }
    });
    saveScheduleToStorage(nextSchedule, presetKey);
    renderScheduleManagerPanel();
    if (!isScheduleManagerOpen || isTesterViewerPage()) {
      const mainTable = document.querySelector('#table_viewer');
      const waitingTable = document.querySelector('#table_viewer_waiting');
      if (mainTable || waitingTable) {
        const { waitingItems, acknowledgedItems, longDownItems } = scanMechanicalItems(mainTable, waitingTable);
        renderMechanicalAlert(waitingItems, acknowledgedItems, longDownItems, false);
      }
    }
  }

  function formatEffectiveOwner(cellKey) {
    const entry = CELL_SCHEDULE[cellKey] || DEFAULT_CELL_SCHEDULE[cellKey];
    if (!entry) return 'Unassigned';
    if (entry.absent) return (entry.coveredBy || '').trim() || (entry.owner || '').trim() || 'Unassigned';
    return (entry.owner || '').trim() || 'Unassigned';
  }

  function getKnownMechanicNames() {
    const names = new Set([
      'Sir Ariel', 'JP', 'Sir JM', 'Sir July',
      'Joms', 'Robin', 'Jumar', 'Trisha', 'Aleixa', 'Mias', 'Bianca', 'Glenn', 'Bhaves', 'Jayson',
      'Unassigned'
    ]);
    CELL_KEYS.forEach((k) => {
      if (CELL_SCHEDULE[k]?.owner) names.add(CELL_SCHEDULE[k].owner);
      if (CELL_SCHEDULE[k]?.coveredBy) names.add(CELL_SCHEDULE[k].coveredBy);
    });
    Object.values(CREW_PAIR_PRESETS).forEach((preset) => {
      CELL_KEYS.forEach((k) => { if (preset[k]) names.add(preset[k]); });
    });
    if (breakCoverTech) names.add(breakCoverTech);
    return [...names].filter(Boolean);
  }

  function formatQuoteTemplate(rawQuote) {
    const keys = getScopedCrewCellKeys();
    return rawQuote
      .replace(/\{C_A\}/g, formatEffectiveOwner(keys[0]))
      .replace(/\{C_B\}/g, formatEffectiveOwner(keys[1]))
      .replace(/\{C_C\}/g, formatEffectiveOwner(keys[2]));
  }

  function markUserUiInteraction() { lastUserUiInteraction = Date.now(); }

  function isInUserInteractionGrace() {
    return isScheduleManagerOpen || Date.now() - lastUserUiInteraction < USER_INTERACTION_GRACE_MS;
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

  function normalizeReasonText(rawText) { return normalizeStatusText(rawText); }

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
    const headers = [...headerRow.querySelectorAll('th')].map((th) => th.textContent.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\s+/g, ' ').trim().toLowerCase());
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

  function extractMatchingRowHtmls(doc, tableSelector, allowedSet) {
    const table = doc.querySelector(tableSelector);
    if (!table) return [];
    const testerColIdx = getColumnIndex(table, ['Tester ID']);
    if (testerColIdx < 0) return [];
    return getDataRows(table)
      .filter((row) => allowedSet.has(normalizeTesterId(extractCellText(row, testerColIdx))))
      .map((row) => row.outerHTML);
  }

  async function fetchGroupScrapedRows(groupLabel, allowedSet) {
    const empty = { mainRowsHtml: [], waitingRowsHtml: [] };
    if (!isTesterViewerPage() || !allowedSet || !allowedSet.size || !groupLabel) return empty;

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

  function appendScrapedRows(table, rowHtmlList) {
    if (!table || !rowHtmlList || rowHtmlList.length === 0) return;
    const testerColIdx = getColumnIndex(table, ['Tester ID']);
    const existingIds = new Set(
      getDataRows(table).filter((r) => r.getAttribute('data-cell-scraped') !== 'true').map((r) => normalizeTesterId(extractCellText(r, testerColIdx)))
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
        if (firstCell && /^\d+$/.test(firstCell.textContent.trim())) firstCell.textContent = String(visibleCount);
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

  function scanMechanicalItems(mainTable, waitingTable) {
    const waitingByTester = new Map();
    const ackByTester = new Map();
    const longDownByTester = new Map();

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
        const handlerId = handlerColIdx >= 0 && extractCellText(row, handlerColIdx)
          ? extractCellText(row, handlerColIdx)
          : (rawTesterCell.includes('/') ? rawTesterCell.split('/')[1].trim() : 'N/A');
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

  function createRtjBadgeElement() {
    const badge = document.createElement('span');
    badge.className = 'mech-rtj-badge';
    badge.textContent = 'RTJ';
    badge.title = 'RTJ detected (different acknowledgement required)';
    return badge;
  }

  function playGentleNotificationTone() {
    try {
      if (!canUseAudioContext()) return;
      playHypeTone(660, 0.14, 'sine', 0, 0.06);
      playHypeTone(880, 0.22, 'sine', 0.14, 0.06);
    } catch (_) {}
  }

  function sendBrowserLongDownNotification(items) {
    if (!('Notification' in window) || !items.length) return;
    const showNow = () => {
      try {
        const first = items[0];
        const bodyText = items.length === 1
          ? `${first.cellKey.replace('CELL', 'Cell ')} (${first.owner}) — Tester ${first.testerId} / ${first.handlerId} has been down for ${first.formattedDuration} and is still not fixed.`
          : `${items.length} acknowledged mechanical downs have been running 1 hour+ (e.g., ${first.cellKey.replace('CELL', 'Cell ')} ${first.testerId} — ${first.formattedDuration}).`;
        new Notification('Long Down Watch (>= 1 Hour)', { body: `${bodyText} Keep pushing—you've got this!`, silent: true });
      } catch (_) {}
    };
    if (Notification.permission === 'granted') showNow();
    else if (Notification.permission === 'default') Notification.requestPermission().then((perm) => { if (perm === 'granted') showNow(); }).catch(() => {});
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

      #mech-schedule-manager-panel { position: fixed; bottom: 76px; right: 18px; z-index: 1000001; width: 490px; max-width: calc(100vw - 32px); background: #fff; border: 2px solid #1d4ed8; border-radius: 12px; box-shadow: 0 18px 4 0px rgba(15,23,42,0.28); font-family: "Segoe UI", system-ui, -apple-system, Arial, sans-serif; color: #0f172a; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; }
      #mech-schedule-manager-panel.is-full-mode { top: 0; left: 0; right: 0; bottom: 0; width: 100vw; height: 100vh; max-width: 100vw; max-height: 100vh; border-radius: 0; border-width: 0; background: #eef2f7; }

      .mech-sched-header {
        background: linear-gradient(90deg, rgba(15, 23, 42, 0.72) 0%, rgba(30, 58, 138, 0.52) 55%, rgba(15, 23, 42, 0.72) 100%),
          url("${HEADER_BG_BANNER_URL}") center center / cover no-repeat;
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
    sub.textContent = `Active Repairs: ${activeAcknowledgedItems.length} (Warn >= ${WARN_THRESHOLD_MINS}m • Crit >= ${LONG_DOWN_THRESHOLD_MINS}m)`;
    bodyEl.appendChild(sub);

    if (!activeAcknowledgedItems.length) {
      const empty = document.createElement('div');
      empty.style.cssText = 'padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;color:#15803d;font-weight:bold;font-size:12px;';
      empty.textContent = 'No active mechanical repairs right now.';
      bodyEl.appendChild(empty);
      return;
    }

    const sorted = [...activeAcknowledgedItems].sort((a, b) => (b.durationMins || 0) - (a.durationMins || 0));
    sorted.forEach((iv) => {
      const mins = iv.durationMins || 0;
      const stateClass = mins >= LONG_DOWN_THRESHOLD_MINS ? 'is-crit' : (mins >= WARN_THRESHOLD_MINS ? 'is-warn' : '');
      const durClass = mins >= LONG_DOWN_THRESHOLD_MINS ? 'repair-crit-light' : (mins >= WARN_THRESHOLD_MINS ? 'repair-warn-light' : '');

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
      mainBtn.classList.toggle('is-active', activeBottomCardTab === 'main');
      mainBtn.onclick = (e) => {
        markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        if (activeBottomCardTab !== 'main') {
          activeBottomCardTab = 'main';
          onSwitch();
        }
      };
    }

    if (repairsBtn) {
      repairsBtn.textContent = `Active Repairs (${activeAcknowledgedItems.length})`;
      repairsBtn.classList.toggle('is-active', activeBottomCardTab === 'repairs');
      repairsBtn.onclick = (e) => {
        markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        if (activeBottomCardTab !== 'repairs') {
          activeBottomCardTab = 'repairs';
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

  function bindSmoothButton(btn, onAction) {
    if (!btn) return;
    let lastRunTime = 0;
    const invoke = (e) => {
      markUserUiInteraction();
      if (e) { e.preventDefault(); e.stopPropagation(); }
      const now = Date.now();
      if (now - lastRunTime < 220) return;
      lastRunTime = now;
      onAction();
    };
    btn.addEventListener('click', invoke, false);
    btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') invoke(e); });
  }

  function createHypeSoundboardBar() {
    const bar = document.createElement('div');
    bar.className = 'mech-hype-bar';
    [
      { label: '🔔 Chime', fn: HYPE_SFX.chime },
      { label: '🎮 Level Up', fn: HYPE_SFX.levelup },
      { label: '🥁 Rimshot', fn: HYPE_SFX.rimshot },
      { label: '📣 Hype', fn: HYPE_SFX.hype },
      { label: '🎉 Zero Wait Win', fn: () => showCelebrationBanner('Shift Hype! Zero mechanical waiting right now 🎉') }
    ].forEach(({ label, fn }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mech-ui-btn mech-hype-btn';
      btn.textContent = label;
      bindSmoothButton(btn, fn);
      bar.appendChild(btn);
    });
    return bar;
  }

  function createShiftTelemetryBox(includeActions = false) {
    const liveData = loadShiftRepairData();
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
      const groupOpts = getHistoryGroupOptions();
      groupOpts.forEach(({ value, label }) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.textContent = label;
        groupSel.appendChild(opt);
      });
      if (!groupOpts.some((o) => o.value === selectedHistGroup)) {
        selectedHistGroup = groupOpts[0].value;
      }
      groupSel.value = selectedHistGroup;
      groupSel.addEventListener('change', () => {
        markUserUiInteraction();
        selectedHistGroup = groupSel.value;
        memoryFallbackHistGroup = selectedHistGroup;
        storageSet(HIST_GROUP_STORAGE_KEY, selectedHistGroup);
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
      spanSel.value = selectedHistSpan;
      spanSel.addEventListener('change', () => {
        markUserUiInteraction();
        selectedHistSpan = spanSel.value;
        memoryFallbackHistSpan = selectedHistSpan;
        storageSet(HIST_SPAN_STORAGE_KEY, selectedHistSpan);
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
      scanBtn.textContent = historyScanState.isScanning ? 'Stop Scan' : 'Scan & Sum Fixes';
      bindSmoothButton(scanBtn, () => {
        if (historyScanState.isScanning) stopHistoryScan();
        else scanHistoryMechanicalFixes(selectedHistGroup, selectedHistSpan);
      });

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'mech-ui-btn mech-btn-save';
      copyBtn.textContent = 'Copy Report';
      bindSmoothButton(copyBtn, () => {
        navigator.clipboard?.writeText(buildShiftReportText(loadShiftRepairData())).catch(() => {});
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = 'Copy Report'; }, 1200);
      });

      const toggleExpandBtn = document.createElement('button');
      toggleExpandBtn.type = 'button';
      toggleExpandBtn.className = 'mech-ui-btn mech-btn-reset';
      toggleExpandBtn.textContent = historyExpandedTechs.size > 0 ? 'Collapse Details' : 'Expand All';
      bindSmoothButton(toggleExpandBtn, () => {
        if (historyExpandedTechs.size > 0) historyExpandedTechs.clear();
        else if (historyScanState.summary) historyScanState.summary.byTech.forEach((tb) => historyExpandedTechs.add(tb.tech));
        renderScheduleManagerPanel();
      });

      const resetTallyBtn = document.createElement('button');
      resetTallyBtn.type = 'button';
      resetTallyBtn.className = 'mech-ui-btn mech-btn-reset';
      resetTallyBtn.textContent = 'Clear Cache';
      bindSmoothButton(resetTallyBtn, () => {
        resetCurrentShiftRepairData();
        focusGroupTesterCache = {};
        historyScanState.summary = null;
        historyScanState.lastScannedAt = 0;
        historyExpandedTechs.clear();
        renderScheduleManagerPanel();
      });

      btnRow.append(scanBtn, copyBtn, toggleExpandBtn, resetTallyBtn);
      controlsBox.appendChild(btnRow);

      if (historyScanState.isScanning) {
        const prog = document.createElement('div');
        prog.id = 'mech-hist-progress-label';
        prog.style.cssText = 'margin-top:8px;font-weight:bold;color:#0369a1;';
        prog.textContent = historyScanState.progressTotal > 0
          ? `Scanning ${historyScanState.progressDone} / ${historyScanState.progressTotal} (${historyScanState.currentTesterLabel})...`
          : (historyScanState.currentTesterLabel || 'Fetching tester list...');
        controlsBox.appendChild(prog);
      }

      if (historyScanState.errorMessage) {
        const errDiv = document.createElement('div');
        errDiv.style.cssText = 'margin-top:8px;color:#b91c1c;font-weight:bold;';
        errDiv.textContent = historyScanState.errorMessage;
        controlsBox.appendChild(errDiv);
      }

      box.appendChild(controlsBox);
    }

    if (historyScanState.summary) {
      const s = historyScanState.summary;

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
      metaLine.textContent = `${historyScanState.windowLabel} • Avg/Fix: ${formatMinutesCompact(s.avgRepairMins)}`;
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
          left.textContent = `${ar.tech} [${formatTagLabel(ar.cellKey)} ${ar.testerId}/${ar.handlerId}]`;
          const right = document.createElement('span');
          right.textContent = `${formatMinutesCompact(ar.totalEpisodeMins || ar.durationMins)} active`;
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
          const isExpanded = historyExpandedTechs.has(tb.tech);
          const block = document.createElement('div');
          block.className = 'mech-shift-tech-block';

          const head = document.createElement('div');
          head.className = 'mech-shift-tech-head';
          head.title = 'Click to expand/collapse fix details';

          const nameSpan = document.createElement('span');
          nameSpan.textContent = `${isExpanded ? '▼' : '▶'} ${tb.tech}`;
          const matchedCell = matchTechToAssignedCell(tb.tech);
          if (matchedCell) {
            const pill = document.createElement('span');
            pill.className = 'mech-tech-cell-pill';
            pill.textContent = formatCellLabel(matchedCell);
            nameSpan.appendChild(pill);
          }

          const countSpan = document.createElement('span');
          countSpan.textContent = `${tb.fixes} fix${tb.fixes === 1 ? '' : 'es'} • ${tb.totalRepairMins.toFixed(2)}m (avg ${tb.avgRepairMins.toFixed(2)}m)`;

          head.append(nameSpan, countSpan);
          head.addEventListener('click', (e) => {
            markUserUiInteraction();
            e.preventDefault();
            e.stopPropagation();
            if (historyExpandedTechs.has(tb.tech)) historyExpandedTechs.delete(tb.tech);
            else historyExpandedTechs.add(tb.tech);
            renderScheduleManagerPanel();
          });
          block.appendChild(head);

          if (isExpanded && tb.items.length) {
            const listEl = document.createElement('div');
            listEl.className = 'mech-shift-interval-list';
            tb.items.forEach((iv, idx) => {
              const cellLbl = formatTagLabel(iv.cellKey);
              const hLbl = iv.handlerId && iv.handlerId !== 'N/A' ? `/${iv.handlerId}` : '';
              const repLbl = iv.repairCode ? ` • ${iv.repairCode}` : '';
              const line = document.createElement('div');
              line.textContent = `#${idx + 1} [${cellLbl} ${iv.testerId}${hLbl}] ${iv.completedAtText} — ${iv.reason}${repLbl}: ${formatMinutesCompact(iv.durationMins)}`;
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
    title.textContent = `12h Shift Live Watch (${liveData.shiftLabel})${breakCoverTech ? ` • Break Cover: ${breakCoverTech}` : ''}`;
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
        left.textContent = `${iv.tech} [${formatCellLabel(iv.cellKey || 'CELL4')} ${iv.testerId}/${iv.handlerId}]`;
        const right = document.createElement('span');
        right.textContent = `Active: ${formatMinutesCompact(iv.intervalMins || 0)}`;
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
      { val: String(visibleRowCountMain), lbl: 'Main Rows' },
      { val: String(activeWaitingItems.length), lbl: 'Mech Waiting' },
      { val: String(activeAcknowledgedItems.length), lbl: 'In Repair' },
      { val: String(activeLongDownItems.length), lbl: 'Long Down >=1h' }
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
    filterLabel.textContent = isTesterViewerPage()
      ? 'Quick Cell Filter (syncs with #edit-cell-filter; Cell 4–5 selects INT NI, Cell 6–8 selects INT 5040):'
      : 'Quick Cell Filter applies on Equipment Current Event (/tester_viewer).';
    filterCard.appendChild(filterLabel);

    const chipsBox = document.createElement('div');
    chipsBox.className = 'mech-quick-grid';
    chipsBox.style.marginBottom = '0';
    const currentCellVal = document.querySelector('#edit-cell-filter')?.value || '';
    [
      { val: '', label: 'All Cells' },
      { val: 'CELL1', label: `Cell 1 (${formatEffectiveOwner('CELL1')})` },
      { val: 'CELL2', label: `Cell 2 (${formatEffectiveOwner('CELL2')})` },
      { val: 'CELL3', label: `Cell 3 (${formatEffectiveOwner('CELL3')})` },
      { val: 'CELL4', label: 'Cell 4 (INT NI)' },
      { val: 'CELL5', label: 'Cell 5 (INT NI)' },
      { val: 'CELL6', label: `Cell 6 (${formatEffectiveOwner('CELL6')} • 5040)` },
      { val: 'CELL7', label: `Cell 7 (${formatEffectiveOwner('CELL7')} • 5040)` },
      { val: 'CELL8', label: `Cell 8 (${formatEffectiveOwner('CELL8')} • 5040)` }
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
    repairTitle.textContent = `Active In-Repair Items (Warn >= ${WARN_THRESHOLD_MINS}m / Crit >= ${LONG_DOWN_THRESHOLD_MINS}m): ${activeAcknowledgedItems.length}`;
    repairBox.appendChild(repairTitle);

    if (!activeAcknowledgedItems.length) {
      const noneMsg = document.createElement('div');
      noneMsg.style.color = '#15803d';
      noneMsg.textContent = 'No active mechanical repairs right now.';
      repairBox.appendChild(noneMsg);
    } else {
      [...activeAcknowledgedItems]
        .sort((a, b) => (b.durationMins || 0) - (a.durationMins || 0))
        .forEach((it) => {
          const mins = it.durationMins || 0;
          const cls = mins >= LONG_DOWN_THRESHOLD_MINS ? 'repair-crit-light' : (mins >= WARN_THRESHOLD_MINS ? 'repair-warn-light' : '');
          const row = document.createElement('div');
          row.className = 'mech-shift-stat-row';

          const left = document.createElement('span');
          left.textContent = `${it.owner} — ${formatCellLabel(it.cellKey)} ${it.testerId}/${it.handlerId} (${it.reason})`;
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
    watchTitle.textContent = `Active Long Downs (>= ${LONG_DOWN_THRESHOLD_MINS} mins): ${activeLongDownItems.length}`;
    watchBox.appendChild(watchTitle);

    if (!activeLongDownItems.length) {
      const okMsg = document.createElement('div');
      okMsg.style.color = '#15803d';
      okMsg.textContent = 'No mechanical downs at or over 1 hour right now.';
      watchBox.appendChild(okMsg);
    } else {
      activeLongDownItems.forEach((it) => {
        const row = document.createElement('div');
        row.className = 'mech-shift-stat-row';
        const left = document.createElement('span');
        left.textContent = `${formatCellLabel(it.cellKey)} (${it.owner}) — ${it.testerId}/${it.handlerId}: ${it.formattedDuration}`;
        if (it.isRtj) left.appendChild(createRtjBadgeElement());
        row.appendChild(left);
        watchBox.appendChild(row);
      });
    }

    grid2.append(repairBox, watchBox);
    container.appendChild(grid2);
    return container;
  }

  function createShiftCrewQuickBar() {
    const shift = getCurrent12HourShiftInfo();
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
      pill.className = `mech-scope-pill${activeCrewGroupScope === sc.id ? ' is-active' : ''}`;
      pill.textContent = sc.text;
      pill.addEventListener('click', (e) => {
        markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        activeCrewGroupScope = sc.id;
        memoryFallbackCrewGroupScope = sc.id;
        storageSet(CREW_GROUP_SCOPE_KEY, sc.id);
        renderScheduleManagerPanel();
      });
      scopeGroup.appendChild(pill);
    });

    const sel = document.createElement('select');
    sel.id = 'mech-quick-crew-select';

    const customOpt = document.createElement('option');
    customOpt.value = 'CUSTOM';
    customOpt.textContent = `Custom (${getScopedCrewDisplaySummary('CUSTOM')})`;
    sel.appendChild(customOpt);

    Object.keys(CREW_PAIR_PRESETS).forEach((pairKey) => {
      const opt = document.createElement('option');
      opt.value = pairKey;
      opt.textContent = `${pairKey} — ${getScopedCrewDisplaySummary(pairKey)}`;
      sel.appendChild(opt);
    });
    sel.value = CREW_PAIR_PRESETS[activeCrewPreset] ? activeCrewPreset : 'CUSTOM';

    sel.addEventListener('change', () => {
      markUserUiInteraction();
      if (CREW_PAIR_PRESETS[sel.value]) {
        applyCrewPresetImmediately(sel.value);
      } else {
        activeManagerTab = 'roster';
        memoryFallbackTab = 'roster';
        storageSet(ACTIVE_TAB_STORAGE_KEY, 'roster');
        renderScheduleManagerPanel();
      }
    });

    const badge = document.createElement('span');
    const confirmed = isCrewConfirmedForCurrentShift();
    badge.className = `mech-crew-status-tag ${confirmed ? 'is-ok' : 'is-warn'}`;
    badge.textContent = confirmed ? '✓ This Shift' : '⚠ Check Crew';
    badge.title = confirmed
      ? `Crew confirmed for ${shift.shiftLabel}`
      : 'Crew was set in a previous shift — pick today\'s crew from the dropdown';

    bar.append(lbl, scopeGroup, sel, badge);
    upgradeSelectToCustom(sel, 'mech-cselect-crew');
    return bar;
  }

  function renderScheduleManagerPanel() {
    ensureAlertStyles();
    closeAllCustomSelectMenus();
    const existing = document.getElementById('mech-schedule-manager-panel');
    if (!isScheduleManagerOpen) {
      existing?.remove();
      return;
    }
    if (existing) existing.remove();

    const panel = document.createElement('div');
    panel.id = 'mech-schedule-manager-panel';
    if (isManagerFullMode) panel.classList.add('is-full-mode');
    panel.addEventListener('pointerdown', (e) => { markUserUiInteraction(); e.stopPropagation(); });
    panel.addEventListener('keydown', (e) => { markUserUiInteraction(); e.stopPropagation(); });

    const header = document.createElement('div');
    header.className = 'mech-sched-header';
    const title = document.createElement('span');
    title.textContent = `Statusphere Command (${activeCrewPreset})`;

    const headerBtns = document.createElement('div');
    headerBtns.className = 'mech-sched-header-btns';

    const fullModeBtn = document.createElement('button');
    fullModeBtn.id = 'mech-full-mode-btn';
    fullModeBtn.type = 'button';
    fullModeBtn.className = 'mech-ui-btn mech-header-pill-btn';
    fullModeBtn.textContent = isManagerFullMode ? '🗗 Compact' : '⛶ Full';
    fullModeBtn.title = isManagerFullMode ? 'Exit full screen view' : 'View in full width & height';
    fullModeBtn.setAttribute('aria-label', isManagerFullMode ? 'Exit full mode' : 'Enter full mode');
    bindSmoothButton(fullModeBtn, () => {
      isManagerFullMode = !isManagerFullMode;
      memoryFallbackFullMode = isManagerFullMode;
      storageSet(FULL_MODE_STORAGE_KEY, String(isManagerFullMode));
      renderScheduleManagerPanel();
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mech-ui-btn mech-header-close-btn';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Close schedule manager');
    bindSmoothButton(closeBtn, () => {
      isScheduleManagerOpen = false;
      renderScheduleManagerPanel();
      scheduleFilter(50);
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
      tabBtn.className = `mech-sched-tab${activeManagerTab === t.id ? ' is-active' : ''}`;
      tabBtn.textContent = t.label;
      tabBtn.addEventListener('click', (e) => {
        markUserUiInteraction();
        e.preventDefault();
        e.stopPropagation();
        activeManagerTab = t.id;
        memoryFallbackTab = t.id;
        storageSet(ACTIVE_TAB_STORAGE_KEY, t.id);
        renderScheduleManagerPanel();
        if (t.id === 'tally' && !historyScanState.summary && !historyScanState.isScanning) {
          scanHistoryMechanicalFixes(selectedHistGroup, selectedHistSpan);
        }
      });
      tabsBar.appendChild(tabBtn);
    });

    const crewQuickBar = createShiftCrewQuickBar();
    const body = document.createElement('div');
    body.className = 'mech-sched-body';

    const container = document.createElement('div');
    container.className = 'mech-full-container';

    if (activeManagerTab === 'tally') {
      container.appendChild(createShiftTelemetryBox(true));
      container.appendChild(createHypeSoundboardBar());
      body.appendChild(container);
      panel.append(header, tabsBar, crewQuickBar, body);
      document.body.appendChild(panel);
      return;
    }

    if (activeManagerTab === 'filter') {
      container.appendChild(createQuickFilterTabBody());
      container.appendChild(createHypeSoundboardBar());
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
    breakInput.value = breakCoverTech;
    breakInput.placeholder = 'Leave blank normally, or type your name during break cover';
    breakInput.addEventListener('input', () => {
      markUserUiInteraction();
      breakCoverTech = breakInput.value.trim();
      memoryFallbackBreakTech = breakCoverTech;
      storageSet(BREAK_COVER_STORAGE_KEY, breakCoverTech);
    });
    breakRow.append(breakLabel, breakInput);
    rosterCard.appendChild(breakRow);

    const knownNames = getKnownMechanicNames();
    const rowControls = {};

    CELL_KEYS.forEach((cellKey) => {
      const entry = CELL_SCHEDULE[cellKey] || DEFAULT_CELL_SCHEDULE[cellKey];
      const row = document.createElement('div');
      row.className = `mech-cell-row${entry.absent ? ' is-absent' : ''}`;

      const lbl = document.createElement('span');
      lbl.className = 'mech-cell-label';
      lbl.textContent = formatCellLabel(cellKey);

      const ownerInput = document.createElement('input');
      ownerInput.type = 'text';
      ownerInput.className = 'mech-owner-input';
      ownerInput.value = entry.owner || '';
      ownerInput.placeholder = 'Owner name';
      ownerInput.addEventListener('input', () => { markUserUiInteraction(); });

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
        markUserUiInteraction();
        coverSelect.disabled = !absentCb.checked;
        coverSelect._syncCustomUi?.();
        row.classList.toggle('is-absent', absentCb.checked);
      });
      coverSelect.addEventListener('change', () => { markUserUiInteraction(); });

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
      saveScheduleToStorage(cloneDefaultSchedule(), 'DEFAULT');
      breakCoverTech = '';
      memoryFallbackBreakTech = '';
      storageSet(BREAK_COVER_STORAGE_KEY, '');
      isScheduleManagerOpen = false;
      renderScheduleManagerPanel();
      runFilterNow();
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'mech-ui-btn mech-btn-save';
    saveBtn.textContent = 'Save Custom Roster';
    bindSmoothButton(saveBtn, () => {
      breakCoverTech = breakInput.value.trim();
      memoryFallbackBreakTech = breakCoverTech;
      storageSet(BREAK_COVER_STORAGE_KEY, breakCoverTech);
      const nextMap = {};
      CELL_KEYS.forEach((cellKey) => {
        const ctrl = rowControls[cellKey];
        nextMap[cellKey] = {
          owner: ctrl ? ctrl.ownerInput.value : DEFAULT_CELL_SCHEDULE[cellKey].owner,
          absent: ctrl ? ctrl.absentCb.checked : false,
          coveredBy: ctrl && ctrl.absentCb.checked ? ctrl.coverSelect.value : ''
        };
      });
      saveScheduleToStorage(nextMap, 'CUSTOM');
      isScheduleManagerOpen = false;
      renderScheduleManagerPanel();
      runFilterNow();
    });

    actions.append(resetBtn, saveBtn);
    rosterCard.appendChild(actions);
    rosterCard.appendChild(createHypeSoundboardBar());

    const telemetryCard = createShiftTelemetryBox(false);
    rosterGrid.append(rosterCard, telemetryCard);
    container.appendChild(rosterGrid);
    body.appendChild(container);
    panel.append(header, tabsBar, crewQuickBar, body);
    document.body.appendChild(panel);
  }

  function createScheduleButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mech-ui-btn mech-schedule-btn';
    btn.textContent = 'Manage';
    btn.title = 'Open full Statusphere manager (Shift Crew, 12h Fixes, Quick Filter, Soundboard)';
    btn.style.cssText = 'background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.45);color:#fff;font-size:11px;font-weight:bold;padding:3px 7px;border-radius:4px;line-height:1.2;';
    bindSmoothButton(btn, () => {
      isScheduleManagerOpen = !isScheduleManagerOpen;
      renderScheduleManagerPanel();
      if (isScheduleManagerOpen && activeManagerTab === 'tally' && !historyScanState.summary && !historyScanState.isScanning) {
        scanHistoryMechanicalFixes(selectedHistGroup, selectedHistSpan);
      }
    });
    return btn;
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

  function updateHistoryDockLabel() {
    const dock = document.getElementById('mech-history-dock');
    if (!dock) return;
    const labelEl = dock.querySelector('.mech-history-dock-label');
    if (!labelEl) return;
    if (historyScanState.isScanning) {
      labelEl.textContent = historyScanState.progressTotal > 0
        ? `Scanning ${historyScanState.progressDone}/${historyScanState.progressTotal}...`
        : 'Fetching group testers...';
      return;
    }
    const curTester = document.querySelector('#edit-tester-id')?.value || '';
    const crewBadge = CREW_PAIR_PRESETS[activeCrewPreset] ? ` [${activeCrewPreset}]` : '';
    if (historyScanState.summary) {
      const s = historyScanState.summary;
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
        if (!isScheduleManagerOpen) {
          activeManagerTab = 'tally';
          memoryFallbackTab = 'tally';
          storageSet(ACTIVE_TAB_STORAGE_KEY, 'tally');
        }
        isScheduleManagerOpen = !isScheduleManagerOpen;
        renderScheduleManagerPanel();
        if (isScheduleManagerOpen && !historyScanState.summary && !historyScanState.isScanning) {
          scanHistoryMechanicalFixes(selectedHistGroup, selectedHistSpan);
        }
      });
      document.body.appendChild(dock);
    }
    updateHistoryDockLabel();
  }

  function triggerVisualSignal(el, className = 'mech-alert-signal') {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function formatCellLabel(cellKey) { return cellKey.replace('CELL', 'Cell '); }

  function getCountsSummaryText() {
    const rtjWaitCount = activeWaitingItems.filter((i) => i.isRtj).length;
    const waitLabel = rtjWaitCount > 0 ? `${activeWaitingItems.length} (${rtjWaitCount} RTJ)` : `${activeWaitingItems.length}`;
    return `Waiting: ${waitLabel} • In Repair: ${activeAcknowledgedItems.length}`;
  }

  function renderKudosCard(forceNextQuote = false) {
    ensureAlertStyles();
    const now = Date.now();
    if (forceNextQuote || now - lastQuoteRotateTimestamp >= QUOTE_ROTATE_INTERVAL_MS) {
      kudosQuoteIndex = (kudosQuoteIndex + 1) % KUDOS_QUOTES.length;
      lastQuoteRotateTimestamp = now;
    }

    const keys = getScopedCrewCellKeys();
    const c1 = formatEffectiveOwner(keys[0]);
    const c2 = formatEffectiveOwner(keys[1]);
    const c3 = formatEffectiveOwner(keys[2]);
    const l1 = formatCellLabel(keys[0]);
    const l2 = formatCellLabel(keys[1]);
    const l3 = formatCellLabel(keys[2]);
    const quoteText = formatQuoteTemplate(KUDOS_QUOTES[kudosQuoteIndex % KUDOS_QUOTES.length]);
    const countsText = getCountsSummaryText();
    const crewSummaryText = `Boom! ${c1} (${l1}), ${c2} (${l2}), and ${c3} (${l3}) are super smooth right now!`;

    if (isKudosMinimized) {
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
        bindSmoothButton(dock, () => { isKudosMinimized = false; renderKudosCard(false); });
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
      bindSmoothButton(minBtn, () => { isKudosMinimized = true; renderKudosCard(false); });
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
      bindSmoothButton(quoteBtn, () => { activeBottomCardTab = 'main'; renderKudosCard(true); });
      const minimizeFooterBtn = document.createElement('button');
      minimizeFooterBtn.type = 'button';
      minimizeFooterBtn.className = 'mech-ui-btn';
      minimizeFooterBtn.textContent = 'Minimize';
      minimizeFooterBtn.style.cssText = 'background:#2e7d32;color:#fff;border:none;padding:6px 12px;border-radius:4px;font-size:12px;';
      bindSmoothButton(minimizeFooterBtn, () => { isKudosMinimized = true; renderKudosCard(false); });
      footer.append(quoteBtn, minimizeFooterBtn);

      modal.append(header, tabBar, body, footer);
      document.body.appendChild(modal);
    }

    syncPeepingGifTopper(modal, KUDOS_PEEP_GIF_URL);
    const headerTitle = modal.querySelector('.kudos-header-title');
    if (headerTitle) headerTitle.textContent = `KUDOS! ${c1}, ${c2} & ${c3}`;

    updateBottomCardTabBar(modal, '#2e7d32', 'Kudos', () => renderKudosCard(false));

    const bodyEl = modal.querySelector('.kudos-body');
    if (bodyEl) {
      if (activeBottomCardTab === 'repairs') {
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
    activeLongDownItems = items || [];
    ensureAlertStyles();

    const signature = activeLongDownItems.map((i) => `${i.uniqueKey}|${i.owner}`).sort().join('||');
    const now = Date.now();
    const isNewState = signature !== currentLongDownSignature;
    const isReminderDue = now - lastLongDownSignalTimestamp >= REMINDER_INTERVAL_MS;

    if (isNewState) {
      currentLongDownSignature = signature;
      isLongDownMinimized = false;
      activeBottomCardTab = 'main';
    }

    const shouldNotify = forceSignal || isNewState || isReminderDue;
    if (shouldNotify) {
      lastLongDownSignalTimestamp = now;
      if (isNewState) {
        playGentleNotificationTone();
        sendBrowserLongDownNotification(activeLongDownItems);
      }
    }

    const countsText = getCountsSummaryText();

    if (isLongDownMinimized) {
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
        text.textContent = `Long Down >=1h (${activeLongDownItems.length}) • ${countsText} — Expand`;
        dock.append(dot, text);
        bindSmoothButton(dock, () => { isLongDownMinimized = false; renderLongDownCard(activeLongDownItems, true); });
        document.body.appendChild(dock);
      } else {
        const labelEl = dock.querySelector('.long-down-dock-label');
        if (labelEl) labelEl.textContent = `Long Down >=1h (${activeLongDownItems.length}) • ${countsText} — Expand`;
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
      bindSmoothButton(minBtn, () => { isLongDownMinimized = true; renderLongDownCard(activeLongDownItems, false); });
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
      bindSmoothButton(minimizeFooterBtn, () => { isLongDownMinimized = true; renderLongDownCard(activeLongDownItems, false); });
      footer.appendChild(minimizeFooterBtn);

      modal.append(header, tabBar, body, footer);
      document.body.appendChild(modal);
    }

    syncPeepingGifTopper(modal, DOWN_PEEP_GIF_URL);
    const titleEl = modal.querySelector('.long-down-title');
    if (titleEl) titleEl.textContent = `Long Down Watch (>= 1 Hr) — ${activeLongDownItems.length} Active`;

    updateBottomCardTabBar(modal, '#e65100', `Long Down (${activeLongDownItems.length})`, () => renderLongDownCard(activeLongDownItems, false));

    const bodyEl = modal.querySelector('.long-down-body');
    if (bodyEl) {
      if (activeBottomCardTab === 'repairs') {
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

        activeLongDownItems.forEach((item) => {
          const card = document.createElement('div');
          card.style.cssText = `border-left:4px solid ${item.isRtj ? '#7c3aed' : '#e65100'};background:#fff;padding:8px 10px;margin-bottom:8px;border-radius:4px;border-top:1px solid #ffe0b2;border-right:1px solid #ffe0b2;border-bottom:1px solid #ffe0b2;`;
          const line1 = document.createElement('div');
          line1.style.cssText = 'font-weight:bold;color:#bf360c;margin-bottom:3px;';
          line1.textContent = `${formatCellLabel(item.cellKey)} (${item.owner}) — Tester ${item.testerId} | Handler ${item.handlerId}`;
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
    activeWaitingItems = items || [];
    activeAcknowledgedItems = ackItems || [];
    activeLongDownItems = longDownItems || [];

    if (!activeWaitingItems.length) {
      const justClearedWaiting = hadWaitingBefore;
      hadWaitingBefore = false;
      currentAlertSignature = '';
      lastSignalTimestamp = 0;
      isAlertMinimized = false;

      if (activeLongDownItems.length > 0) {
        renderLongDownCard(activeLongDownItems, forceSignal);
      } else {
        currentLongDownSignature = '';
        lastLongDownSignalTimestamp = 0;
        isLongDownMinimized = false;
        renderKudosCard(false);
        if (justClearedWaiting) showCelebrationBanner();
      }
      return;
    }

    hadWaitingBefore = true;
    currentLongDownSignature = '';
    lastLongDownSignalTimestamp = 0;
    isLongDownMinimized = false;
    isKudosMinimized = false;
    ensureAlertStyles();

    const signature = activeWaitingItems.map((i) => `${i.uniqueKey}|${i.owner}|${i.comments || ''}`).sort().join('||');
    const now = Date.now();
    const isNewState = signature !== currentAlertSignature;
    const isReminderDue = now - lastSignalTimestamp >= REMINDER_INTERVAL_MS;

    if (isNewState) {
      currentAlertSignature = signature;
      isAlertMinimized = false;
      activeBottomCardTab = 'main';
    }

    const shouldSignal = forceSignal || isNewState || isReminderDue;
    if (shouldSignal) lastSignalTimestamp = now;
    const countsText = getCountsSummaryText();

    if (isAlertMinimized) {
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
        bindSmoothButton(dock, () => { isAlertMinimized = false; renderMechanicalAlert(activeWaitingItems, activeAcknowledgedItems, activeLongDownItems, true); });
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
      bindSmoothButton(minBtn, () => { isAlertMinimized = true; renderMechanicalAlert(activeWaitingItems, activeAcknowledgedItems, activeLongDownItems, false); });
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
      bindSmoothButton(minimizeFooterBtn, () => { isAlertMinimized = true; renderMechanicalAlert(activeWaitingItems, activeAcknowledgedItems, activeLongDownItems, false); });
      footer.appendChild(minimizeFooterBtn);

      modal.append(header, tabBar, body, footer);
      document.body.appendChild(modal);
    }

    syncPeepingGifTopper(modal, DOWN_PEEP_GIF_URL);
    const titleEl = modal.querySelector('.mech-alert-title');
    const rtjWaitCount = activeWaitingItems.filter((i) => i.isRtj).length;
    if (titleEl) {
      titleEl.textContent = `Mechanical Waiting (${activeWaitingItems.length}${rtjWaitCount > 0 ? ` • ${rtjWaitCount} RTJ` : ''}) • In Repair (${activeAcknowledgedItems.length})`;
    }

    updateBottomCardTabBar(modal, '#c62828', `Waiting (${activeWaitingItems.length})`, () => renderMechanicalAlert(activeWaitingItems, activeAcknowledgedItems, activeLongDownItems, false));

    const bodyEl = modal.querySelector('.mech-alert-body');
    if (bodyEl) {
      if (activeBottomCardTab === 'repairs') {
        bodyEl.style.background = '#f8fafc';
        renderActiveRepairsIntoBody(bodyEl);
      } else {
        bodyEl.style.background = '#fff';
        bodyEl.replaceChildren();
        const subnote = document.createElement('p');
        subnote.style.cssText = 'margin:0 0 10px 0;color:#555;font-size:12px;';
        subnote.textContent = `${countsText} (Handler Problem / UNITS SEARCH-LM only):`;
        bodyEl.appendChild(subnote);

        activeWaitingItems.forEach((item) => {
          const card = document.createElement('div');
          card.style.cssText = `border-left:4px solid ${item.isRtj ? '#7c3aed' : '#c62828'};background:${item.isRtj ? '#faf5ff' : '#fff5f5'};padding:8px 10px;margin-bottom:8px;border-radius:4px;`;

          const line1 = document.createElement('div');
          line1.style.cssText = 'font-weight:bold;margin-bottom:3px;';
          line1.textContent = `${formatCellLabel(item.cellKey)} (${item.owner}) — Tester ${item.testerId} | Handler ${item.handlerId}`;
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

  function ensureDropdownExists() {
    if (!isTesterViewerPage()) return null;
    const form = document.querySelector('#equiptrkviewer-filter-form') || document.querySelector('form[data-drupal-selector="equiptrkviewer-filter-form"]');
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
      upgradeSelectToCustom(select, 'mech-cselect-inline');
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

  async function runFilterNow() {
    if (isApplyingFilter || isScheduleManagerOpen) return;
    isApplyingFilter = true;

    try {
      if (isTesterHistoryPage() && !isTesterViewerPage()) {
        if (!historyScanState.summary && !historyScanState.isScanning) {
          refreshCurrentHistoryPageSummaryOnly();
        }
        renderHistoryDock();
        return;
      }

      const select = ensureDropdownExists();
      ensureBgGradientDropdown();
      applyBgGradientTheme(selectedBgGradient);

      const focusGroupSelect = document.querySelector('#edit-tester-type');
      const mainTable = document.querySelector('#table_viewer');
      const waitingTable = document.querySelector('#table_viewer_waiting');
      const wrapper = document.querySelector('.form-item-cell-filter');
      if (wrapper) wrapper.style.display = 'inline-flex';

      const currentCellVal = select?.value || '';
      const requiredGroup = getRequiredFocusGroupForCell(currentCellVal);
      if (requiredGroup && focusGroupSelect && !matchesFocusGroupLabel(focusGroupSelect, requiredGroup)) {
        const triggered = syncFocusGroupToTarget(focusGroupSelect, requiredGroup);
        if (triggered) {
          scheduleFilter(350);
          return;
        }
      }

      const effectiveSelectedCell = select ? select.value : '';
      removeScrapedRows(mainTable);
      removeScrapedRows(waitingTable);

      if (effectiveSelectedCell && isTesterViewerPage()) {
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
      recordShiftTechTelemetry(mainTable, waitingTable);
      renderMechanicalAlert(waitingItems, acknowledgedItems, longDownItems, false);
    } finally {
      isApplyingFilter = false;
    }
  }

  function scheduleFilter(delay = 100) {
    if (isScheduleManagerOpen) return;
    if (scheduledApplyTimer) clearTimeout(scheduledApplyTimer);
    scheduledApplyTimer = setTimeout(() => {
      scheduledApplyTimer = null;
      runFilterNow();
    }, delay);
  }

  setInterval(() => {
    if (!isScheduleManagerOpen && isTesterViewerPage()) runFilterNow();
  }, LIVE_SCAN_INTERVAL_MS);

  runFilterNow();
  if (isTesterViewerPage()) [250, 700, 1500, 3000].forEach((ms) => setTimeout(runFilterNow, ms));

  const focusGroupSelect = document.querySelector('#edit-tester-type');
  if (focusGroupSelect) {
    focusGroupSelect.addEventListener('change', () => {
      scheduleFilter(50);
    });
  }

  const waitingToggle = document.querySelector('#edit-btn-hide-pareto');
  if (waitingToggle && isTesterViewerPage()) waitingToggle.addEventListener('change', () => scheduleFilter(150));

  const observerTarget = document.body || document.documentElement;
  if (observerTarget) {
    const observer = new MutationObserver((mutations) => {
      if (isApplyingFilter || isInUserInteractionGrace()) return;
      const ownIdsSelector = '#mechanical-waiting-popup-modal, #mechanical-waiting-dock, #mechanical-long-down-modal, #mechanical-long-down-dock, #mechanical-kudos-modal, #mechanical-kudos-dock, #mech-history-dock, #mech-schedule-manager-panel, #mech-celebration-banner, #mech-links-modal-overlay, .mech-cselect-menu, .mech-cselect';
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

    observer.observe(observerTarget, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] });
  }
})();