/**
 * Statusphere LCT40 Cell Filter & Alerts - Module 1: links_data.js
 * Contains the complete Analog & Intest factory links directory,
 * modal viewer, search filter, and clipboard helpers.
 */
(() => {
  'use strict';

  const S = (window.StatusphereMech = window.StatusphereMech || {});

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

  // Export to namespace
  S.ALL_SYSTEM_LINKS = ALL_SYSTEM_LINKS;
  S.ensureFontAwesome = ensureFontAwesome;
  S.showLinksToast = showLinksToast;
  S.openAllLinksModal = openAllLinksModal;
})();
