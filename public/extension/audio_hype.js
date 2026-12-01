/**
 * Statusphere LCT40 Cell Filter & Alerts - Module 3: audio_hype.js
 * Contains Web Audio API tone synthesis, soundboard SFX,
 * desktop notifications, and celebration banners.
 */
(() => {
  'use strict';

  const S = (window.StatusphereMech = window.StatusphereMech || {});

  let hypeAudioCtx = null;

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

  function playGentleNotificationTone() {
    try {
      if (!canUseAudioContext()) return;
      playHypeTone(660, 0.14, 'sine', 0, 0.06);
      playHypeTone(880, 0.22, 'sine', 0.14, 0.06);
    } catch (_) {}
  }

  function showCelebrationBanner(text = 'Zero Waiting! All queued mechanical items cleared 🎉') {
    document.getElementById('mech-celebration-banner')?.remove();
    const banner = document.createElement('div');
    banner.id = 'mech-celebration-banner';
    banner.textContent = text;
    banner.style.cssText =
      'position:fixed;top:16px;right:18px;z-index:1000002;background:#0f766e;color:#fff;border:2px solid #99f6e4;padding:10px 16px;border-radius:8px;font-family:Arial,sans-serif;font-weight:bold;font-size:13px;box-shadow:0 10px 24px rgba(15,23,42,0.28)';
    document.body.appendChild(banner);
    HYPE_SFX.levelup();
    setTimeout(() => banner.remove(), 4200);
  }

  function sendBrowserLongDownNotification(items) {
    if (!('Notification' in window) || !items || !items.length) return;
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
    else if (Notification.permission === 'default') {
      Notification.requestPermission().then((perm) => { if (perm === 'granted') showNow(); }).catch(() => {});
    }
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
      if (S.bindSmoothButton) S.bindSmoothButton(btn, fn);
      else btn.addEventListener('click', fn);
      bar.appendChild(btn);
    });
    return bar;
  }

  // Export to namespace
  Object.assign(S, {
    canUseAudioContext,
    ensureHypeAudio,
    playHypeTone,
    HYPE_SFX,
    playGentleNotificationTone,
    showCelebrationBanner,
    sendBrowserLongDownNotification,
    createHypeSoundboardBar
  });
})();
