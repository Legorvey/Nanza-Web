/* Adapted from LivingFurFooter by Systra Tools (@systra-tools, MIT License).
 * Procedural Web Audio ASMR engine: strictly opt-in (sound OFF by default). */

export function createFurAudio({ listen, onStateChange, isDisposed }) {
  let audio = null;
  let master = null;
  let noise = null;
  let rustleGain = null;
  let rustleFilter = null;
  let rustleSource = null;
  let muted = true;
  let lastMove = null;
  let rustleTimer = 0;

  function emitState(rustling) {
    onStateChange({
      muted,
      audioState: audio?.state || 'locked',
      rustling,
    });
  }

  function ensureAudio() {
    if (muted || isDisposed()) return Promise.resolve(false);
    try {
      if (!audio) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return Promise.resolve(false);
        audio = new AudioCtor();
        master = audio.createGain();
        master.gain.value = 0.45;
        master.connect(audio.destination);
        noise = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate);
        const data = noise.getChannelData(0);
        let brown = 0;
        for (let i = 0; i < data.length; i++) {
          const white = Math.random() * 2 - 1;
          brown = 0.88 * brown + 0.12 * white;
          data[i] = white * 0.58 + brown * 0.42;
        }
        rustleSource = audio.createBufferSource();
        rustleSource.buffer = noise;
        rustleSource.loop = true;
        const hp = audio.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 400;
        rustleFilter = audio.createBiquadFilter();
        rustleFilter.type = 'lowpass';
        rustleFilter.frequency.value = 2800;
        rustleGain = audio.createGain();
        rustleGain.gain.value = 0;
        rustleSource
          .connect(hp)
          .connect(rustleFilter)
          .connect(rustleGain)
          .connect(master);
        rustleSource.start();
        listen(audio, 'statechange', () => emitState());
      }
      return audio
        .resume()
        .then(() => {
          emitState();
          return !muted && audio.state === 'running';
        })
        .catch(() => false);
    } catch {
      return Promise.resolve(false);
    }
  }

  function quietRustle() {
    if (!audio || !rustleGain) return;
    const t = audio.currentTime;
    rustleGain.gain.setTargetAtTime(0, t, 0.065);
    emitState(false);
  }

  function rustle(e) {
    if (muted || !audio || audio.state !== 'running') return;
    const now = performance.now();
    if (lastMove) {
      const dt = Math.max(8, now - lastMove.t);
      const speed = Math.min(
        2.4,
        Math.hypot(e.clientX - lastMove.x, e.clientY - lastMove.y) / dt,
      );
      const level = Math.pow(Math.min(1, speed / 1.35), 0.72) * 0.092;
      const t = audio.currentTime;
      rustleGain.gain.setTargetAtTime(level, t, 0.032);
      rustleFilter.frequency.setTargetAtTime(1350 + speed * 1050, t, 0.065);
      emitState(level > 0.003);
      window.clearTimeout(rustleTimer);
      rustleTimer = window.setTimeout(quietRustle, 100);
    }
    lastMove = { x: e.clientX, y: e.clientY, t: now };
  }

  function puff() {
    if (muted || !audio || audio.state !== 'running' || isDisposed()) return;
    const t = audio.currentTime;
    const src = audio.createBufferSource();
    src.buffer = noise;
    const hp = audio.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 520;
    const lp = audio.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(3600, t);
    lp.frequency.exponentialRampToValueAtTime(1150, t + 0.38);
    const g = audio.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.17, t + 0.045);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
    src.connect(hp).connect(lp).connect(g).connect(master);
    src.start(t, Math.random() * 1.8);
    src.stop(t + 0.5);
  }

  function gust(direction) {
    if (muted || !audio || audio.state !== 'running' || isDisposed()) return;
    const t = audio.currentTime;
    const src = audio.createBufferSource();
    src.buffer = noise;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900, t);
    filter.frequency.exponentialRampToValueAtTime(650, t + 0.65);
    filter.Q.value = 0.55;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.13, t + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    src.connect(filter).connect(gain);
    if (audio.createStereoPanner) {
      const pan = audio.createStereoPanner();
      pan.pan.setValueAtTime(-direction * 0.75, t);
      pan.pan.linearRampToValueAtTime(direction * 0.75, t + 0.65);
      gain.connect(pan).connect(master);
    } else {
      gain.connect(master);
    }
    src.start(t, Math.random());
    src.stop(t + 0.85);
  }

  function toggle() {
    muted = !muted;
    if (muted) {
      quietRustle();
      if (master && audio) {
        master.gain.setTargetAtTime(0, audio.currentTime, 0.025);
      }
      emitState(false);
      return;
    }
    ensureAudio().then((ok) => {
      if (ok && master && audio && !isDisposed()) {
        master.gain.setTargetAtTime(0.45, audio.currentTime, 0.035);
      }
      emitState(false);
    });
  }

  function resetMove() {
    lastMove = null;
  }

  function dispose() {
    window.clearTimeout(rustleTimer);
    if (audio && audio.state !== 'closed') {
      audio.close().catch(() => {});
    }
    audio = null;
    master = null;
    noise = null;
    rustleGain = null;
    rustleFilter = null;
    rustleSource = null;
  }

  return {
    emitState,
    rustle,
    puff,
    gust,
    quietRustle,
    resetMove,
    toggle,
    dispose,
    isMuted: () => muted,
  };
}
