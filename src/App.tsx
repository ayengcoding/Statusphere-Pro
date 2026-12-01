/**
 * Statusphere LCT40 Cell Filter & Mechanical Alerts - Companion Web App & Simulator
 *
 * Provides:
 * 1. 1-Click Complete Extension (.ZIP) Downloader using JSZip (bundles all 6 modular scripts, manifest.json, style.css)
 * 2. Resolution for the "Could not load javascript audio_hype.js" Chrome error
 * 3. File Inspector with code preview and individual file download
 * 4. Full Interactive Statusphere Simulator with Cell 1–8 filtering, cross-group scraping, mechanical alerts, RTJ badges, soundboard, and schedule manager
 */

import React, { useState, useEffect } from 'react';
import JSZip from 'jszip';
import {
  Download,
  FolderArchive,
  FileCode,
  Check,
  Copy,
  AlertTriangle,
  Layers,
  Cpu,
  Play,
  Volume2,
  RefreshCw,
  Sliders,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Wrench,
  Info,
  Sparkles,
  ChevronRight,
  ChevronDown,
  FileText,
  Terminal,
  X,
  Users,
  Palette,
  Bell,
  Search,
  Globe,
  UploadCloud
} from 'lucide-react';

interface ExtFile {
  name: string;
  category: string;
  description: string;
  lines: number;
  size: string;
  path: string;
}

const EXTENSION_FILES: ExtFile[] = [
  {
    name: 'manifest.json',
    category: 'Configuration',
    description: 'Manifest V3 configuration with sequential script loading order and analog.com domain matches',
    lines: 29,
    size: '633 B',
    path: '/extension/manifest.json'
  },
  {
    name: 'links_data.js',
    category: 'Module 1: Links & Tools',
    description: '40+ System Quick Links (Intest, Opcenter, Statusphere, STSLM), FontAwesome icon injector, and search modal',
    lines: 380,
    size: '15.9 KB',
    path: '/extension/links_data.js'
  },
  {
    name: 'config.js',
    category: 'Module 2: Mappings & Presets',
    description: 'Cell 1–8 tester mappings (LCT40, NI, 5040), crew shift schedule presets, normalized tester resolution, local storage',
    lines: 574,
    size: '21.9 KB',
    path: '/extension/config.js'
  },
  {
    name: 'audio_hype.js',
    category: 'Module 3: Audio & Alerts',
    description: 'Web Audio tone synthesizer (zero external audio files), shift soundboard, desktop notifications for >=1h downs',
    lines: 133,
    size: '5.1 KB',
    path: '/extension/audio_hype.js'
  },
  {
    name: 'history_scanner.js',
    category: 'Module 4: Shift Telemetry',
    description: '12h shift interval calculations, shift telemetry tracking, resolveTesterListForGroup bugfix, timeout-guarded scraper',
    lines: 1046,
    size: '45.6 KB',
    path: '/extension/history_scanner.js'
  },
  {
    name: 'ui_components.js',
    category: 'Module 5: UI Elements',
    description: 'Custom dropdown replacements, peeping GIF toppers, mechanical waiting alert popup/dock, long down watch, schedule manager panel',
    lines: 1923,
    size: '99.7 KB',
    path: '/extension/ui_components.js'
  },
  {
    name: 'content.js',
    category: 'Module 6: Main Orchestrator',
    description: 'Live DOM observer with loop guards, STSLM2/INT NI row scraper, Cell 1–8 table filtering, and dynamic row renumbering',
    lines: 440,
    size: '23.9 KB',
    path: '/extension/content.js'
  },
  {
    name: 'style.css',
    category: 'Styles',
    description: 'Complete UI styles, header banners, table padding overrides, mechanical modals, RTJ badges, theme gradients',
    lines: 971,
    size: '31.4 KB',
    path: '/extension/style.css'
  },
  {
    name: 'README.md',
    category: 'Documentation',
    description: 'Step-by-step Chrome installation guide, architecture division breakdown, and troubleshooting tips',
    lines: 70,
    size: '4.4 KB',
    path: '/extension/README.md'
  }
];

// Sample simulated equipment data
interface TesterRow {
  id: string;
  testerId: string;
  handlerId: string;
  cell: string;
  status: 'DOWN' | 'RUNNING' | 'WAITING' | 'MAINT';
  reason: string;
  causeCode: string;
  comments: string;
  duration: number; // mins
  tech: string;
  isRtj?: boolean;
  isMechanical: boolean;
  focusGroup: string;
}

const INITIAL_TESTER_ROWS: TesterRow[] = [
  {
    id: '1',
    testerId: '11153',
    handlerId: '3531',
    cell: 'CELL1',
    status: 'DOWN',
    reason: 'JAM IN TRACK',
    causeCode: 'JAM',
    comments: 'Track 2 jam near shuttle. RTJ required.',
    duration: 74,
    tech: 'Ariel M.',
    isRtj: true,
    isMechanical: true,
    focusGroup: 'INT LCT40'
  },
  {
    id: '2',
    testerId: '11154',
    handlerId: '3532',
    cell: 'CELL1',
    status: 'RUNNING',
    reason: 'PRODUCTION',
    causeCode: 'PROD',
    comments: 'Running lot #889211',
    duration: 120,
    tech: 'Ariel M.',
    isMechanical: false,
    focusGroup: 'INT LCT40'
  },
  {
    id: '3',
    testerId: '11158',
    handlerId: '3540',
    cell: 'CELL2',
    status: 'WAITING',
    reason: 'FEED ERROR',
    causeCode: 'FEED',
    comments: 'Handler input arm stuck. Needs mechanic immediately.',
    duration: 18,
    tech: 'Rick G.',
    isRtj: false,
    isMechanical: true,
    focusGroup: 'INT LCT40'
  },
  {
    id: '4',
    testerId: 'STSLM2-04',
    handlerId: '3541',
    cell: 'CELL2',
    status: 'RUNNING',
    reason: 'PRODUCTION',
    causeCode: 'PROD',
    comments: 'Special tester mapped to Cell 2',
    duration: 95,
    tech: 'Rick G.',
    isMechanical: false,
    focusGroup: 'STSLM2'
  },
  {
    id: '5',
    testerId: '11162',
    handlerId: '3545',
    cell: 'CELL3',
    status: 'DOWN',
    reason: 'CALIBRATION FAIL',
    causeCode: 'CAL',
    comments: 'DIB check failed electrical test',
    duration: 35,
    tech: 'Rene G.',
    isMechanical: false, // Electrical, should NOT trigger mechanical alert!
    focusGroup: 'INT LCT40'
  },
  {
    id: '6',
    testerId: '11165',
    handlerId: '3548',
    cell: 'CELL3',
    status: 'WAITING',
    reason: 'MOTOR OVERLOAD',
    causeCode: 'MOTOR',
    comments: 'Shuttle motor 3 overheating. RTJ flagged.',
    duration: 12,
    tech: 'Rene G.',
    isRtj: true,
    isMechanical: true,
    focusGroup: 'INT LCT40'
  },
  {
    id: '7',
    testerId: '11170',
    handlerId: '3555',
    cell: 'CELL4',
    status: 'WAITING',
    reason: 'PICK ARM ALIGNMENT',
    causeCode: 'PICK',
    comments: 'Suction cup worn out, dropping units.',
    duration: 25,
    tech: 'Jayson',
    isRtj: false,
    isMechanical: true,
    focusGroup: 'INT NI'
  },
  {
    id: '8',
    testerId: '11172',
    handlerId: '3557',
    cell: 'CELL5',
    status: 'RUNNING',
    reason: 'PRODUCTION',
    causeCode: 'PROD',
    comments: 'Yield 99.4%',
    duration: 210,
    tech: 'Jayson',
    isMechanical: false,
    focusGroup: 'INT NI'
  },
  {
    id: '9',
    testerId: '11180',
    handlerId: '3560',
    cell: 'CELL6',
    status: 'DOWN',
    reason: 'SENSOR DEFECT',
    causeCode: 'SENSOR',
    comments: 'Optical sensor 4 intermittent reading.',
    duration: 88,
    tech: 'Rey/Lito',
    isMechanical: true,
    focusGroup: 'INT 5040'
  },
  {
    id: '10',
    testerId: '11185',
    handlerId: '3565',
    cell: 'CELL7',
    status: 'RUNNING',
    reason: 'PRODUCTION',
    causeCode: 'PROD',
    comments: 'Nominal running',
    duration: 140,
    tech: 'Rey/Lito',
    isMechanical: false,
    focusGroup: 'INT 5040'
  },
  {
    id: '11',
    testerId: '11190',
    handlerId: '3570',
    cell: 'CELL8',
    status: 'WAITING',
    reason: 'DOCKING LEVER LOOSE',
    causeCode: 'DOCKING',
    comments: 'Clamp lever loosened during vibration.',
    duration: 8,
    tech: 'Rey/Lito',
    isRtj: true,
    isMechanical: true,
    focusGroup: 'INT 5040'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'package' | 'simulator' | 'history' | 'soundboard' | 'github'>('package');
  const [selectedFile, setSelectedFile] = useState<string>('manifest.json');
  const [fileContent, setFileContent] = useState<string>('');
  const [isLoadingFile, setIsLoadingFile] = useState<boolean>(false);
  const [copiedFile, setCopiedFile] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [zipSuccess, setZipSuccess] = useState<boolean>(false);

  // Simulator State
  const [selectedCellFilter, setSelectedCellFilter] = useState<string>('');
  const [currentFocusGroup, setCurrentFocusGroup] = useState<string>('INT LCT40');
  const [hidePareto, setHidePareto] = useState<boolean>(false);
  const [activeTheme, setActiveTheme] = useState<string>('classic');
  const [isAlertModalOpen, setIsAlertModalOpen] = useState<boolean>(true);
  const [isAlertDocked, setIsAlertDocked] = useState<boolean>(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState<boolean>(false);
  const [isQuickLinksOpen, setIsQuickLinksOpen] = useState<boolean>(false);
  const [crewPreset, setCrewPreset] = useState<string>('shift_a_ariel');
  const [breakCover, setBreakCover] = useState<string>('');
  const [audioFeedback, setAudioFeedback] = useState<string>('');

  // Shift Telemetry State
  const [techRepairs, setTechRepairs] = useState<Record<string, { fixes: number; mins: number }>>({
    'Ariel M.': { fixes: 5, mins: 92 },
    'Rick G.': { fixes: 4, mins: 68 },
    'Rene G.': { fixes: 3, mins: 45 },
    'Jayson': { fixes: 6, mins: 110 },
    'Rey/Lito': { fixes: 4, mins: 80 }
  });

  // Load selected file content
  useEffect(() => {
    let isCancelled = false;
    setIsLoadingFile(true);
    fetch(`/extension/${selectedFile}`)
      .then((res) => {
        if (!res.ok) throw new Error('File not found');
        return res.text();
      })
      .then((text) => {
        if (!isCancelled) {
          setFileContent(text);
          setIsLoadingFile(false);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          setFileContent(`// Error loading ${selectedFile}: ${err.message}`);
          setIsLoadingFile(false);
        }
      });
    return () => {
      isCancelled = true;
    };
  }, [selectedFile]);

  // Audio tone generator
  const playSynthesizedTone = (freq: number, duration: number, type: OscillatorType = 'sine') => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  };

  const playHypeSfx = (type: 'chime' | 'levelup' | 'rimshot' | 'hype') => {
    setAudioFeedback(`Playing ${type.toUpperCase()} sound!`);
    setTimeout(() => setAudioFeedback(''), 2500);

    if (type === 'chime') {
      playSynthesizedTone(784, 0.2);
      setTimeout(() => playSynthesizedTone(1046.5, 0.4), 120);
    } else if (type === 'levelup') {
      [523, 659, 784, 1046].forEach((f, idx) => {
        setTimeout(() => playSynthesizedTone(f, 0.18, 'triangle'), idx * 80);
      });
    } else if (type === 'rimshot') {
      playSynthesizedTone(220, 0.08, 'sawtooth');
      setTimeout(() => playSynthesizedTone(440, 0.12, 'square'), 70);
      setTimeout(() => playSynthesizedTone(130, 0.25, 'triangle'), 150);
    } else if (type === 'hype') {
      [440, 554, 659, 880, 1108].forEach((f, idx) => {
        setTimeout(() => playSynthesizedTone(f, 0.22, 'sine'), idx * 70);
      });
    }
  };

  // ZIP packaging function
  const handleDownloadZip = async () => {
    setIsZipping(true);
    setZipSuccess(false);

    try {
      const zip = new JSZip();

      // Fetch and pack each extension file
      for (const file of EXTENSION_FILES) {
        try {
          const res = await fetch(file.path);
          if (res.ok) {
            const text = await res.text();
            zip.file(file.name, text);
          }
        } catch (e) {
          console.error(`Failed to pack ${file.name}`, e);
        }
      }

      // Generate the zip blob
      const blob = await zip.generateAsync({ type: 'blob' });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = 'Statusphere_LCT40_Cell_Filter_Modular.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);

      setZipSuccess(true);
      setTimeout(() => setZipSuccess(false), 4000);
    } catch (err) {
      alert(`Could not build ZIP: ${(err as Error).message}`);
    } finally {
      setIsZipping(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(fileContent);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  const handleSingleDownload = (file: ExtFile) => {
    fetch(file.path)
      .then((res) => res.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
  };

  // Calculate filtered testers
  const filteredTesters = INITIAL_TESTER_ROWS.filter((row) => {
    if (selectedCellFilter && row.cell !== selectedCellFilter) {
      // Cross-group check (STSLM2 for Cell 2)
      if (selectedCellFilter === 'CELL2' && row.testerId.startsWith('STSLM2')) {
        return true;
      }
      return false;
    }
    return true;
  });

  const waitingItems = filteredTesters.filter(
    (row) => (row.status === 'WAITING' || row.status === 'DOWN') && row.isMechanical
  );
  const longDownItems = filteredTesters.filter(
    (row) => row.status === 'DOWN' && row.duration >= 60 && row.isMechanical
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/30">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">Statusphere LCT40</span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Modular MV3 v1.3
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Cell Filter & Mechanical Alerts for *://*.analog.com/*
              </p>
            </div>
          </div>

          {/* Quick Actions & Navigation Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('package')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'package'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FolderArchive className="w-4 h-4" />
              <span>Extension & Fix</span>
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'simulator'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>Live Simulator</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'history'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Shift Telemetry</span>
            </button>
            <button
              onClick={() => setActiveTab('soundboard')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'soundboard'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>Soundboard</span>
            </button>
            <button
              onClick={() => setActiveTab('github')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'github'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>Publish without CMD</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* CRITICAL FIX BANNER: Addressing user's screenshot error directly */}
        <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border border-amber-500/40 rounded-2xl p-5 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0 mt-0.5">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-amber-200">
                    Fix for Chrome Error: <span className="font-mono text-sm bg-black/40 px-2 py-0.5 rounded text-amber-300">Could not load javascript 'audio_hype.js' for script</span>
                  </h2>
                  <span className="px-2 py-0.5 text-xs font-semibold rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    Solved
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                  In your screenshot, Chrome rejected loading from <code className="bg-black/50 px-1.5 py-0.5 rounded text-cyan-300 font-mono text-xs">L:\Test\R.Geling\LINKS\ArielM\New</code> because <code className="text-amber-300 font-mono text-xs">audio_hype.js</code> is registered in <code className="text-slate-200 font-mono text-xs">manifest.json</code> but was not yet copied into that folder. Chrome requires <strong>all 8 files</strong> to reside in the exact same directory.
                </p>
                <div className="text-xs text-slate-400 flex flex-wrap gap-2 pt-1 items-center">
                  <span className="text-slate-200 font-semibold">Easy 1-step fix:</span>
                  <span>1. Click the button on the right to download the complete ZIP</span>
                  <span>→</span>
                  <span>2. Extract all files into your folder</span>
                  <span>→</span>
                  <span>3. Click <strong>"Retry"</strong> in Chrome!</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
              <button
                onClick={handleDownloadZip}
                disabled={isZipping}
                className="w-full md:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isZipping ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Packaging Extension...</span>
                  </>
                ) : zipSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Downloaded! Ready to Extract</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download Complete Extension (.ZIP)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* TAB 1: EXTENSION PACKAGE & CODE INSPECTOR */}
        {activeTab === 'package' && (
          <div className="space-y-6">
            {/* Modularization Explanation Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Why Content.js Was Divided</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  The original script was <strong>4,094 lines</strong> in a single file (~202 KB), causing heavy parsing lag, frozen tabs, and a fatal unhandled <code className="text-rose-300 bg-rose-950/40 px-1 rounded">resolveTesterListForGroup</code> ReferenceError when scanning focus groups.
                </p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Loop Guard & Network Timeouts</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Added re-entrancy locks to <code className="text-emerald-300 font-mono text-[11px]">MutationObserver</code> to stop recursive DOM self-triggering, plus <code className="text-emerald-300 font-mono text-[11px]">AbortController</code> 8-second timeouts on history scraping requests.
                </p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm mb-2">
                  <Cpu className="w-4 h-4" />
                  <span>Isolated Namespace Architecture</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Divided into 6 modular files communicating cleanly via Chrome's isolated world <code className="text-indigo-300 font-mono text-[11px]">window.StatusphereMech</code> namespace, loaded sequentially in <code className="text-indigo-300 font-mono text-[11px]">manifest.json</code>.
                </p>
              </div>
            </div>

            {/* File Explorer & Code Viewer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* File list sidebar */}
              <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-cyan-400" />
                    <span className="font-bold text-sm text-white">Extension Files (9 total)</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">All required</span>
                </div>

                <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
                  {EXTENSION_FILES.map((file) => {
                    const isSelected = selectedFile === file.name;
                    return (
                      <div
                        key={file.name}
                        onClick={() => setSelectedFile(file.name)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-cyan-950/40 border-cyan-500/50 text-white shadow-sm ring-1 ring-cyan-500/30'
                            : 'bg-slate-800/40 border-slate-800/80 text-slate-300 hover:bg-slate-800/80 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono text-xs font-semibold flex items-center gap-1.5">
                            <span className={isSelected ? 'text-cyan-400' : 'text-slate-400'}>
                              {file.name.endsWith('.json') ? '⚙️' : file.name.endsWith('.css') ? '🎨' : file.name.endsWith('.md') ? '📖' : '📜'}
                            </span>
                            {file.name}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-slate-400">
                            {file.size}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-1">{file.description}</p>
                        <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/60 pt-1.5">
                          <span>{file.lines} lines</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSingleDownload(file);
                            }}
                            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 hover:underline"
                          >
                            <Download className="w-3 h-3" />
                            <span>Save</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <button
                    onClick={handleDownloadZip}
                    disabled={isZipping}
                    className="w-full py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs flex items-center justify-center gap-2 shadow transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download All in 1 ZIP Archive</span>
                  </button>
                </div>
              </div>

              {/* Code viewer pane */}
              <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
                <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-300">{selectedFile}</span>
                    <span className="text-xs text-slate-400">
                      — {EXTENSION_FILES.find((f) => f.name === selectedFile)?.description}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopyCode}
                      className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition flex items-center gap-1.5"
                    >
                      {copiedFile ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-400" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        const file = EXTENSION_FILES.find((f) => f.name === selectedFile);
                        if (file) handleSingleDownload(file);
                      }}
                      className="px-2.5 py-1 text-xs rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-900/50 transition flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>

                <div className="relative flex-1 bg-black/70 p-4 font-mono text-xs text-slate-200 overflow-auto max-h-[520px]">
                  {isLoadingFile ? (
                    <div className="flex items-center justify-center h-48 text-slate-400 gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                      <span>Loading file code...</span>
                    </div>
                  ) : (
                    <pre className="leading-relaxed whitespace-pre font-mono selection:bg-cyan-500/40">
                      {fileContent}
                    </pre>
                  )}
                </div>
              </div>
            </div>

            {/* Chrome Setup Guide */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-cyan-400" />
                <span>How to Install in Google Chrome (Step-by-Step)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">1</div>
                  <h4 className="font-semibold text-slate-200">Download & Extract</h4>
                  <p className="text-slate-400">
                    Click <strong>"Download Complete Extension (.ZIP)"</strong> above. Extract all contents into your folder (e.g. <code className="text-cyan-300 font-mono text-[10px]">L:\Test\R.Geling\LINKS\ArielM\New</code>).
                  </p>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">2</div>
                  <h4 className="font-semibold text-slate-200">Open Chrome Extensions</h4>
                  <p className="text-slate-400">
                    In Chrome, navigate to <code className="bg-black/60 px-1 py-0.5 rounded text-amber-300 font-mono text-[11px]">chrome://extensions</code> in your address bar.
                  </p>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">3</div>
                  <h4 className="font-semibold text-slate-200">Developer Mode & Load</h4>
                  <p className="text-slate-400">
                    Ensure the <strong>Developer mode</strong> toggle in the top-right is <strong>ON</strong>. Click <strong>"Load unpacked"</strong> or click <strong>"Retry"</strong> if already selected.
                  </p>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">4</div>
                  <h4 className="font-semibold text-slate-200">Open Statusphere</h4>
                  <p className="text-slate-400">
                    Open any Analog Devices Statusphere viewer (e.g. <code className="text-cyan-300 font-mono text-[10px]">*.analog.com/*</code>). The Cell dropdown and alerts will immediately appear!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE STATUSPHERE SIMULATOR */}
        {activeTab === 'simulator' && (
          <div className="space-y-6">
            {/* Simulator Toolbar & Status */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <span className="font-bold text-sm text-white">Analog Devices Statusphere Simulation</span>
                  <p className="text-xs text-slate-400 font-mono">/gt/equiptrkviewer/tester_viewer</p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {/* Theme Selector */}
                <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1 text-xs">
                  <Palette className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-slate-400">Theme:</span>
                  <select
                    value={activeTheme}
                    onChange={(e) => setActiveTheme(e.target.value)}
                    className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="classic">Analog Classic</option>
                    <option value="teal">Deep Teal</option>
                    <option value="indigo">Midnight Indigo</option>
                    <option value="emerald">Emerald Glow</option>
                    <option value="slate">Dark Slate</option>
                    <option value="violet">Violet Dusk</option>
                  </select>
                </div>

                <button
                  onClick={() => setIsScheduleOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 border border-slate-700 transition"
                >
                  <Users className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Schedule Manager</span>
                </button>

                <button
                  onClick={() => setIsQuickLinksOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 border border-slate-700 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                  <span>All System Links (40+)</span>
                </button>
              </div>
            </div>

            {/* Simulated Drupal Filter Form (#equiptrkviewer-filter-form) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center justify-between">
                <span>Filter Options</span>
                <span className="text-cyan-400 normal-case font-normal">Injected with Cell / Group selector</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                {/* Standard Drupal Focus Group Selector */}
                <div className="flex items-center gap-2">
                  <label className="text-slate-300 font-semibold">Tester Focus Group:</label>
                  <select
                    value={currentFocusGroup}
                    onChange={(e) => setCurrentFocusGroup(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:ring-1 focus:ring-cyan-500"
                  >
                    <option value="INT LCT40">INT LCT40</option>
                    <option value="INT NI">INT NI</option>
                    <option value="INT 5040">INT 5040</option>
                  </select>
                </div>

                {/* OUR INJECTED CELL FILTER DROPDOWN (#edit-cell-filter) */}
                <div className="flex items-center gap-2 bg-cyan-950/40 border border-cyan-500/40 p-1.5 px-3 rounded-xl shadow-sm">
                  <label htmlFor="edit-cell-filter" className="text-cyan-300 font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>Cell / Group:</span>
                  </label>
                  <select
                    id="edit-cell-filter"
                    value={selectedCellFilter}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedCellFilter(val);
                      // Auto-switch focus group or cross-group scrape simulation
                      if (val === 'CELL4' || val === 'CELL5') {
                        setCurrentFocusGroup('INT NI');
                      } else if (val === 'CELL6' || val === 'CELL7' || val === 'CELL8') {
                        setCurrentFocusGroup('INT 5040');
                      } else if (val.startsWith('CELL')) {
                        setCurrentFocusGroup('INT LCT40');
                      }
                    }}
                    className="bg-slate-950 border border-cyan-500/50 rounded-lg px-3 py-1 text-white font-medium focus:ring-1 focus:ring-cyan-400"
                  >
                    <option value="">All Cells</option>
                    <option value="CELL1">Cell 1 (INT LCT40)</option>
                    <option value="CELL2">Cell 2 (INT LCT40)</option>
                    <option value="CELL3">Cell 3 (INT LCT40)</option>
                    <option value="CELL4">Cell 4 (INT NI)</option>
                    <option value="CELL5">Cell 5 (INT NI)</option>
                    <option value="CELL6">Cell 6 (INT 5040)</option>
                    <option value="CELL7">Cell 7 (INT 5040)</option>
                    <option value="CELL8">Cell 8 (INT 5040)</option>
                  </select>
                </div>

                {/* Hide Pareto toggle */}
                <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={hidePareto}
                    onChange={(e) => setHidePareto(e.target.checked)}
                    className="rounded bg-slate-950 border-slate-700 text-cyan-600 focus:ring-cyan-500"
                  />
                  <span>Hide Pareto / Waiting Panel</span>
                </label>

                {selectedCellFilter && (
                  <button
                    onClick={() => setSelectedCellFilter('')}
                    className="text-xs text-slate-400 hover:text-white underline ml-auto"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            </div>

            {/* Waiting Equipment Table (#table_viewer_waiting) */}
            {!hidePareto && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-md">
                <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 header-waiting">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                    <span className="font-bold text-xs uppercase tracking-wider text-amber-300">
                      Waiting Tester: {waitingItems.length}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Filtered by: {selectedCellFilter || 'All Cells'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table id="table_viewer_waiting" className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-800/60 text-slate-300 border-b border-slate-800 text-[11px] uppercase tracking-wider">
                        <th className="py-2.5 px-3 w-12 text-center">#</th>
                        <th className="py-2.5 px-3">Tester ID</th>
                        <th className="py-2.5 px-3">Handler ID</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Reason</th>
                        <th className="py-2.5 px-3">Cause Code</th>
                        <th className="py-2.5 px-3">Comments</th>
                        <th className="py-2.5 px-3 text-right">Duration</th>
                        <th className="py-2.5 px-3">Mechanic</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-mono">
                      {waitingItems.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="py-8 text-center text-slate-500 font-sans">
                            🎉 No waiting mechanical items for the current filter selection!
                          </td>
                        </tr>
                      ) : (
                        waitingItems.map((item, idx) => (
                          <tr key={item.id} className="hover:bg-amber-950/20 transition-colors">
                            <td className="py-2.5 px-3 text-center text-slate-400">{idx + 1}</td>
                            <td className="py-2.5 px-3 font-bold text-white flex items-center gap-1.5">
                              <span>{item.testerId}</span>
                              {item.isRtj && (
                                <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-bold">
                                  RTJ
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-slate-300">{item.handlerId}</td>
                            <td className="py-2.5 px-3">
                              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold text-[10px]">
                                {item.status}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-slate-300 font-sans">{item.reason}</td>
                            <td className="py-2.5 px-3 text-cyan-300">{item.causeCode}</td>
                            <td className="py-2.5 px-3 text-slate-400 max-w-xs truncate font-sans">
                              {item.comments}
                            </td>
                            <td className="py-2.5 px-3 text-right font-semibold text-amber-300">
                              {item.duration}m
                            </td>
                            <td className="py-2.5 px-3 text-slate-200 font-sans">{item.tech}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Main Equipment Status Table (#table_viewer) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-md">
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-slate-300">
                  Equipment Status Overview ({filteredTesters.length} active testers)
                </span>
                <span className="text-[11px] text-slate-400">Focus Group: {currentFocusGroup}</span>
              </div>

              <div className="overflow-x-auto">
                <table id="table_viewer" className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-800/60 text-slate-300 border-b border-slate-800 text-[11px] uppercase tracking-wider">
                      <th className="py-2.5 px-3 w-12 text-center">#</th>
                      <th className="py-2.5 px-3">Cell</th>
                      <th className="py-2.5 px-3">Tester ID</th>
                      <th className="py-2.5 px-3">Handler ID</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3">Reason</th>
                      <th className="py-2.5 px-3">Comments</th>
                      <th className="py-2.5 px-3 text-right">Duration</th>
                      <th className="py-2.5 px-3">Technician</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {filteredTesters.map((item, idx) => {
                      const isDown = item.status === 'DOWN';
                      const isWaiting = item.status === 'WAITING';
                      return (
                        <tr
                          key={item.id}
                          className={`transition-colors ${
                            isDown
                              ? 'bg-rose-950/15 hover:bg-rose-950/25'
                              : isWaiting
                              ? 'bg-amber-950/15 hover:bg-amber-950/25'
                              : 'hover:bg-slate-800/40'
                          }`}
                        >
                          <td className="py-2.5 px-3 text-center text-slate-400">{idx + 1}</td>
                          <td className="py-2.5 px-3 text-cyan-400 font-semibold">{item.cell}</td>
                          <td className="py-2.5 px-3 font-bold text-white flex items-center gap-1.5">
                            <span>{item.testerId}</span>
                            {item.isRtj && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-bold">
                                RTJ
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-slate-300">{item.handlerId}</td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                item.status === 'RUNNING'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : isDown
                                  ? 'bg-rose-500/20 text-rose-300'
                                  : 'bg-amber-500/20 text-amber-300'
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-300 font-sans">{item.reason}</td>
                          <td className="py-2.5 px-3 text-slate-400 max-w-xs truncate font-sans">
                            {item.comments}
                          </td>
                          <td className="py-2.5 px-3 text-right font-semibold text-slate-300">
                            {item.duration}m
                          </td>
                          <td className="py-2.5 px-3 text-slate-200 font-sans">{item.tech}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* SIMULATED INJECTED EXTENSION MODAL: Mechanical Waiting Alert */}
            {isAlertModalOpen && waitingItems.length > 0 && !isAlertDocked && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-amber-500/50 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 ring-2 ring-amber-500/20">
                  <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 px-4 py-3 border-b border-amber-500/40 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-400 animate-bounce" />
                      <span className="font-bold text-sm text-amber-200">
                        Mechanical Waiting Alert ({waitingItems.length})
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setIsAlertDocked(true)}
                        className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white text-xs"
                        title="Dock to bottom"
                      >
                        Minimize
                      </button>
                      <button
                        onClick={() => setIsAlertModalOpen(false)}
                        className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
                    {waitingItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-slate-950 p-3 rounded-xl border border-amber-500/30 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-white">
                            {item.cell} ({item.tech}) — Tester {item.testerId} | Handler {item.handlerId}
                          </span>
                          {item.isRtj && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">
                              RTJ REQUIRED
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-300">
                          Status: <span className="text-amber-400 font-semibold">{item.status}</span> —{' '}
                          {item.reason} ({item.causeCode}) ({item.duration} mins)
                        </div>
                        {item.comments && (
                          <div className="text-[11px] p-2 rounded bg-amber-950/30 text-amber-200 border-l-2 border-amber-500">
                            {item.comments}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-950 px-4 py-2.5 border-t border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => playHypeSfx('chime')}
                      className="text-xs text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Test Chime</span>
                    </button>
                    <button
                      onClick={() => setIsAlertDocked(true)}
                      className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs shadow transition"
                    >
                      Acknowledge & Dock
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* DOCKED BOTTOM BAR (when minimized) */}
            {isAlertDocked && waitingItems.length > 0 && (
              <div className="fixed bottom-4 right-4 z-40">
                <button
                  onClick={() => setIsAlertDocked(false)}
                  className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 font-bold text-xs border border-amber-400 animate-pulse"
                >
                  <Bell className="w-4 h-4" />
                  <span>Mechanical Alert ({waitingItems.length} Waiting) — Click to Expand</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: 12-HOUR SHIFT REPAIR TELEMETRY */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Clock className="w-5 h-5 text-cyan-400" />
                    <span>12-Hour Shift Mechanical Repair Telemetry</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Simulates history scraping from <code className="text-cyan-300 font-mono text-[11px]">/gt/equiptrkhist/testerhist</code> with technician fix tally, duration sums, and copyable summary.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const text = Object.entries(techRepairs)
                      .map(([tech, st]) => `${tech}: ${st.fixes} fix(es) — Total: ${Math.floor(st.mins / 60)}h ${st.mins % 60}m`)
                      .join('\n');
                    navigator.clipboard.writeText(text);
                    alert('Shift repair telemetry report copied to clipboard!');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Shift Telemetry Report</span>
                </button>
              </div>

              {/* Technician Repair Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {Object.entries(techRepairs).map(([tech, data]) => {
                  const hours = Math.floor(data.mins / 60);
                  const mins = data.mins % 60;
                  return (
                    <div
                      key={tech}
                      className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2 hover:border-cyan-500/40 transition"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">{tech}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-mono font-semibold">
                          {data.fixes} fixes
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 flex items-center justify-between">
                        <span>Total Repair Time:</span>
                        <span className="font-mono text-slate-200 font-bold">
                          {hours > 0 ? `${hours}h ` : ''}
                          {mins}m
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-1.5 rounded-full"
                          style={{ width: `${Math.min(100, (data.mins / 120) * 100)}%` }}
                        />
                      </div>
                      <div className="pt-2 flex items-center justify-end">
                        <button
                          onClick={() => {
                            setTechRepairs((prev) => ({
                              ...prev,
                              [tech]: { fixes: prev[tech].fixes + 1, mins: prev[tech].mins + 15 }
                            }));
                            playHypeSfx('levelup');
                          }}
                          className="text-[11px] text-cyan-400 hover:text-cyan-300 font-medium"
                        >
                          + Log Quick Fix (+15m)
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SOUNDBOARD & SYSTEM LINKS */}
        {activeTab === 'soundboard' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-cyan-400" />
                  <span>Shift Hype Soundboard (Web Audio Synthesizer)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Built into <code className="text-cyan-300 font-mono text-[11px]">audio_hype.js</code> using real-time Web Audio API frequency modulation. Zero external MP3/WAV dependencies!
                </p>
              </div>

              {audioFeedback && (
                <div className="p-3 bg-cyan-950/50 border border-cyan-500/40 rounded-xl text-xs text-cyan-200 animate-in fade-in">
                  🔊 {audioFeedback}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button
                  onClick={() => playHypeSfx('chime')}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500 text-left transition space-y-1"
                >
                  <span className="text-lg">🔔</span>
                  <div className="font-bold text-sm text-white">Chime</div>
                  <div className="text-[11px] text-slate-400">Two-tone notification</div>
                </button>

                <button
                  onClick={() => playHypeSfx('levelup')}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500 text-left transition space-y-1"
                >
                  <span className="text-lg">🎮</span>
                  <div className="font-bold text-sm text-white">Level Up</div>
                  <div className="text-[11px] text-slate-400">Upward arpeggio win</div>
                </button>

                <button
                  onClick={() => playHypeSfx('rimshot')}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500 text-left transition space-y-1"
                >
                  <span className="text-lg">🥁</span>
                  <div className="font-bold text-sm text-white">Rimshot</div>
                  <div className="text-[11px] text-slate-400">Shift humor / punchline</div>
                </button>

                <button
                  onClick={() => playHypeSfx('hype')}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500 text-left transition space-y-1"
                >
                  <span className="text-lg">📣</span>
                  <div className="font-bold text-sm text-white">Hype Fanfare</div>
                  <div className="text-[11px] text-slate-400">Zero waiting celebratory fanfare</div>
                </button>
              </div>
            </div>

            {/* System Links Preview */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-cyan-400" />
                <span>Analog Devices Intranet Quick Links Directory</span>
              </h3>
              <p className="text-xs text-slate-400">
                Over 40 categorized links embedded in <code className="text-cyan-300 font-mono text-[11px]">links_data.js</code> accessible with a single click.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="font-bold text-cyan-300">Intest Tools (15 links)</span>
                  <p className="text-[11px] text-slate-400">LCT40 Viewer, Tester History, Intest Maintenance, Equipment Status</p>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="font-bold text-emerald-300">Opcenter Execution (8 links)</span>
                  <p className="text-[11px] text-slate-400">Lot dispatch, WIP tracker, hold management, yield analytics</p>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="font-bold text-indigo-300">STSLM & Others (17 links)</span>
                  <p className="text-[11px] text-slate-400">STSLM2 viewer, documentation, spare parts inventory, calibration logs</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PUBLISH TO GITHUB PAGES WITHOUT CMD */}
        {activeTab === 'github' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Top Overview Banner */}
            <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-emerald-950/80 border border-emerald-500/40 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <Globe className="w-5 h-5" />
                    </span>
                    <h2 className="text-lg font-bold text-emerald-200">
                      Publish to GitHub Pages (100% In Browser — No CMD Required)
                    </h2>
                  </div>
                  <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                    Since you cannot use the command line (cmd) on your current computer, you can publish directly through the GitHub web interface in your browser. We've pre-compiled all HTML, CSS, JavaScript, and extension files for you.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 pt-1">
                    <span>Your Live URL will be:</span>
                    <a
                      href="https://ayengcoding.github.io/Statusphere-Pro/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black/50 px-2 py-0.5 rounded underline hover:text-emerald-200 flex items-center gap-1"
                    >
                      <span>https://ayengcoding.github.io/Statusphere-Pro/</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="shrink-0 w-full md:w-auto flex flex-col gap-2">
                  <a
                    href="/downloads/docs-folder-for-github.zip"
                    download="docs-folder-for-github.zip"
                    className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download "docs" Folder (.ZIP)</span>
                  </a>
                  <p className="text-[11px] text-center text-emerald-300 font-medium">
                    ✓ Recommended: matches your <code className="bg-black/40 px-1 rounded">/docs</code> setting in GitHub!
                  </p>
                </div>
              </div>
            </div>

            {/* Step-by-Step Visual Walkthrough Matching Their Screen */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <UploadCloud className="w-5 h-5 text-emerald-400" />
                  <span>3 Simple Steps in Your Web Browser (No Terminal / No Git Commands)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Follow these steps directly on your open tab (<code className="text-cyan-300 font-mono text-[11px]">github.com/ayengcoding/Statusphere-Pro</code>)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* STEP 1 */}
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 relative">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <h4 className="font-bold text-sm text-white">Change Source to "Deploy from a branch"</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    On the Settings → Pages screen from your screenshot:
                  </p>
                  <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                    <li>
                      Click the <strong className="text-slate-200">Source</strong> dropdown (where it currently says <em>"GitHub Actions"</em>).
                    </li>
                    <li>
                      Select <strong className="text-emerald-300">"Deploy from a branch"</strong>.
                    </li>
                    <li>
                      Choose Branch: <strong className="text-slate-200">main</strong> and Folder: <strong className="text-slate-200">/ (root)</strong>.
                    </li>
                    <li>
                      Click the <strong className="text-slate-200">Save</strong> button.
                    </li>
                  </ul>
                </div>

                {/* STEP 2 */}
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 relative">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <h4 className="font-bold text-sm text-white">Upload Pre-Built Files via Browser</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Download and extract the pre-built ZIP above on your PC, then:
                  </p>
                  <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                    <li>
                      Click the <strong className="text-slate-200">&lt;&gt; Code</strong> tab at the top-left of GitHub.
                    </li>
                    <li>
                      Click <strong className="text-slate-200">Add file</strong> → <strong className="text-emerald-300">Upload files</strong>.
                    </li>
                    <li>
                      Drag & drop <code className="text-cyan-300 font-mono text-[10px]">index.html</code>, the <code className="text-cyan-300 font-mono text-[10px]">assets</code> folder, and <code className="text-cyan-300 font-mono text-[10px]">extension</code> folder.
                    </li>
                    <li>
                      Scroll down and click the green <strong className="text-emerald-300">"Commit changes"</strong> button.
                    </li>
                  </ul>
                </div>

                {/* STEP 3 */}
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 relative">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <h4 className="font-bold text-sm text-white">Your Site is Published!</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    GitHub Pages takes about 30–60 seconds to process the uploaded files.
                  </p>
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-300 space-y-1">
                    <span className="text-slate-400 block">Your site is live at:</span>
                    <span className="font-mono text-emerald-300 font-bold break-all">
                      https://ayengcoding.github.io/Statusphere-Pro/
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Anyone can open this link to use the Statusphere Simulator and download the extension!
                  </p>
                </div>
              </div>
            </div>

            {/* Alternative: If keeping GitHub Actions */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300">
                    Alternative: Keeping "GitHub Actions" Source
                  </h4>
                  <p className="text-xs text-slate-400">
                    If you prefer keeping Source as "GitHub Actions", in your screenshot click <strong className="text-cyan-400">"create your own"</strong>, then paste this workflow YAML:
                  </p>
                </div>
                <button
                  onClick={() => {
                    const yaml = `name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: deploy-pages@v4
        id: deployment`;
                    navigator.clipboard.writeText(yaml);
                    alert('GitHub Actions workflow YAML copied to clipboard!');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 flex items-center gap-1.5 border border-slate-700 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Workflow YAML</span>
                </button>
              </div>
            </div>
          </div>
        )}
        {isScheduleOpen && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-cyan-400" />
                  <span className="font-bold text-base text-white">Shift Crew Schedule Manager</span>
                </div>
                <button
                  onClick={() => setIsScheduleOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Quick Crew Presets:</label>
                  <select
                    value={crewPreset}
                    onChange={(e) => setCrewPreset(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="shift_a_ariel">Shift A — Ariel M. & Rick G.</option>
                    <option value="shift_b_rene">Shift B — Rene G. & Jayson</option>
                    <option value="shift_c_lito">Shift C — Rey & Lito</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Break Cover Mechanic:</label>
                  <input
                    type="text"
                    value={breakCover}
                    onChange={(e) => setBreakCover(e.target.value)}
                    placeholder="e.g. Ariel M. (covers during shift break)"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white placeholder-slate-500"
                  />
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-300">Active Shift Pairing:</div>
                  <div>• Cell 1 & 3: Ariel M.</div>
                  <div>• Cell 2 & 4: Rick G.</div>
                  <div>• Cell 5 & 7: Jayson</div>
                  <div>• Cell 6 & 8: Rey/Lito</div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setIsScheduleOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setIsScheduleOpen(false);
                    alert('Schedule settings saved to local storage!');
                  }}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow"
                >
                  Save Schedule
                </button>
              </div>
            </div>
          </div>
        )}

        {/* QUICK LINKS MODAL (Simulated) */}
        {isQuickLinksOpen && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-base text-white">Analog Quick Links Directory</span>
                </div>
                <button
                  onClick={() => setIsQuickLinksOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs max-h-80 overflow-y-auto">
                <div className="space-y-1">
                  <span className="font-bold text-cyan-300 uppercase tracking-wider text-[10px]">
                    Statusphere & Intest Links
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <a href="#test" className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500 text-slate-200 block truncate">
                      Tester Viewer (/tester_viewer)
                    </a>
                    <a href="#test" className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500 text-slate-200 block truncate">
                      Tester History (/testerhist)
                    </a>
                    <a href="#test" className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500 text-slate-200 block truncate">
                      Pareto Analysis
                    </a>
                    <a href="#test" className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500 text-slate-200 block truncate">
                      Maintenance Calendar
                    </a>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="font-bold text-emerald-300 uppercase tracking-wider text-[10px]">
                    Opcenter Execution & Shopfloor
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <a href="#test" className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500 text-slate-200 block truncate">
                      Opcenter Dispatch
                    </a>
                    <a href="#test" className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500 text-slate-200 block truncate">
                      WIP Dashboard
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  onClick={() => setIsQuickLinksOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-4 px-4 text-center text-xs text-slate-500">
        Statusphere LCT40 Cell Filter & Mechanical Alerts • Optimized Modular Manifest V3 Edition
      </footer>
    </div>
  );
}
