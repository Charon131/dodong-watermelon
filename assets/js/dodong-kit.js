// 比格多栋游乐场共享音效与大厅素材引擎（各游戏独立专属图包）
// Beagle audio samples: n_audioman (CC BY 4.0) & Jace (CC0) via Freesound.org
window.DodongKit = (() => {
  const HUB_ICONS = {
      "mLeft": "./assets/images/hub/mLeft.webp",
      "mCenter": "./assets/images/hub/mCenter.webp",
      "mRight": "./assets/images/hub/mRight.webp",
      "cardWatermelon": "./assets/images/hub/cardWatermelon.webp",
      "cardSheep": "./assets/images/hub/cardSheep.webp",
      "cardCatch": "./assets/images/hub/cardCatch.webp",
      "card2048": "./assets/images/hub/card2048.webp",
      "cardRun": "./assets/images/hub/cardRun.webp"
  };

  const AUDIO_FILES = {
      "wer_long": "./assets/audio/wer_long.mp3",
      "wer_short": "./assets/audio/wer_short.mp3",
      "wer_howl": "./assets/audio/wer_howl.mp3"
  };

  const SOUND_KEY = 'dodong_suika_sound_mode';
  const MODES = ['wer', 'bubble', 'off'];

  let mode = localStorage.getItem(SOUND_KEY) || 'wer';
  if (!MODES.includes(mode)) mode = 'wer';

  let ctx = null;
  const buffers = {};
  const loading = {};

  function preloadClips(ac) {
    if (!ac) return;
    Object.keys(AUDIO_FILES).forEach((key) => {
      if (buffers[key] || loading[key]) return;
      loading[key] = fetch(AUDIO_FILES[key])
        .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error('HTTP ' + res.status))))
        .then((ab) => ac.decodeAudioData(ab))
        .then((buf) => {
          buffers[key] = buf;
        })
        .catch(() => {
          delete loading[key];
        });
    });
  }

  function ensureAudio(force = false) {
    if (!force && mode === 'off') return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (ctx) preloadClips(ctx);
    return ctx;
  }

  document.addEventListener('WeixinJSBridgeReady', () => ensureAudio(), false);

  function playClip(key, delay = 0, rate = 1.0, vol = 0.72, maxDur = 0) {
    const ac = ensureAudio(true);
    const buf = buffers[key];
    if (ac && buf) {
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = Math.max(0.65, Math.min(1.65, rate));
      const g = ac.createGain();
      const t = ac.currentTime + delay;
      g.gain.setValueAtTime(vol, t);
      src.connect(g);
      g.connect(ac.destination);
      src.start(t);
      if (maxDur > 0) {
        g.gain.setValueAtTime(vol, t + Math.max(0.05, maxDur - 0.08));
        g.gain.exponentialRampToValueAtTime(0.001, t + maxDur);
        src.stop(t + maxDur + 0.02);
      }
      return;
    }

    const url = AUDIO_FILES[key];
    if (!url) return;
    const run = () => {
      try {
        const a = new Audio(url);
        a.volume = Math.min(1, vol);
        a.playbackRate = Math.max(0.7, Math.min(1.6, rate));
        a.play().catch(() => {});
      } catch {}
    };
    if (delay > 0) setTimeout(run, delay * 1000);
    else run();
  }

  function tone(freq, dur = 0.14, type = 'sine', vol = 0.14, delay = 0, endFreq = null) {
    const ac = ensureAudio();
    if (!ac) return;
    const t = ac.currentTime + delay;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur * 0.85);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + dur + 0.01);
  }

  return {
    HUB_ICONS,
    AUDIO_FILES,
    getMode: () => mode,
    setMode(nextMode) {
      if (MODES.includes(nextMode)) mode = nextMode;
      return mode;
    },
    cycleMode() {
      mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
      try { localStorage.setItem(SOUND_KEY, mode); } catch {}
      if (mode === 'wer') playClip('wer_long', 0, 1.05, 0.70, 0.60);
      else if (mode === 'bubble') tone(440, 0.12, 'sine', 0.14, 0, 660);
      return mode;
    },
    bindSoundBtn(btn, onLabel) {
      const sync = () => {
        btn.classList.toggle('wer-mode', mode === 'wer');
        btn.textContent = mode === 'wer' ? '🐶 wer叫' : (mode === 'bubble' ? '🔊 气泡' : '🔇 静音');
      };
      sync();
      btn.addEventListener('click', () => {
        const m = this.cycleMode();
        sync();
        if (onLabel) {
          onLabel(m === 'wer' ? '🐶 真实比格 wer叫！' : (m === 'bubble' ? '🔊 清脆气泡音效' : '🔇 已静音'));
        }
      });
    },
    ensureAudio,
    playTap() {
      if (mode === 'off') return;
      if (mode === 'wer') playClip('wer_short', 0, 1.18 + Math.random() * 0.14, 0.36, 0.30);
      else tone(380, 0.09, 'sine', 0.11, 0, 230);
    },
    playMatch(level = 2, big = false) {
      if (mode === 'off') return;
      if (mode === 'wer') {
        const r = Math.max(0.84, 1.24 - level * 0.03);
        if (big) {
          playClip('wer_short', 0, 1.08, 0.68, 0.28);
          playClip('wer_long', 0.18, 0.98, 0.80, 0.60);
          playClip('wer_howl', 0.48, 1.02, 0.86, 0);
        } else {
          playClip('wer_long', 0, r, 0.68, 0.50);
        }
      } else {
        const notes = [330, 392, 440, 494, 523, 587, 659, 784, 880, 1046];
        const f = notes[Math.min(level, notes.length - 1)];
        tone(f * 0.85, 0.18, 'sine', 0.15, 0, f * 1.15);
        if (big) [523, 659, 784, 1046].forEach((n, i) => tone(n, 0.28, 'triangle', 0.16, i * 0.08));
      }
    },
    playWin() {
      if (mode === 'off') return;
      if (mode === 'wer') {
        playClip('wer_short', 0, 1.1, 0.72, 0.28);
        playClip('wer_short', 0.18, 1.22, 0.75, 0.28);
        playClip('wer_howl', 0.38, 1.04, 0.90, 0);
      } else {
        [523, 659, 784, 1046, 1318].forEach((n, i) => tone(n, 0.32, 'triangle', 0.16, i * 0.08));
      }
    },
    playLose() {
      if (mode === 'off') return;
      if (mode === 'wer') playClip('wer_howl', 0, 0.86, 0.76, 0);
      else [392, 349, 294].forEach((n, i) => tone(n, 0.22, 'sine', 0.12, i * 0.12));
    },
    playJump() {
      if (mode === 'off') return;
      if (mode === 'wer') playClip('wer_short', 0, 1.24 + Math.random() * 0.12, 0.40, 0.24);
      else tone(320, 0.12, 'sine', 0.12, 0, 620);
    },
    playClip,
  };
})();
