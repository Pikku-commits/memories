// The user's full recording is streamed locally. All other sounds are synthesized.
export function createAudio() {
  const track = new Audio('./assets/music.mp3');
  track.loop = true;
  track.preload = 'none';
  const prefs = { music: true, rain: true, ambience: true, effects: true, muted: false, volume: 0.65 };
  const place = { speed: 0, stop: null, night: 0, quiet: false };
  let ctx, master, rain, ambient, effects, tin, tires, kettle, wind;
  let activated = false, paused = false, nextDrop = 0, nextThunder = 0, nextNote = 0;
  let lastMix = -1, lastTrackVolume = 0, blocked = false;
  const bus = (destination, volume = 0) => {
    const node = ctx.createGain();
    node.gain.value = volume;
    node.connect(destination);
    return node;
  };
  function initialize() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    ctx = new AudioContext();
    master = bus(ctx.destination);
    rain = bus(master);
    ambient = bus(master);
    effects = bus(master);
    const frames = ctx.sampleRate * 3;
    const texture = ctx.createBuffer(2, frames, ctx.sampleRate);
    for (let side = 0; side < 2; side++) {
      const data = texture.getChannelData(side);
      for (let i = 0; i < frames; i++) data[i] = Math.random() * 2 - 1;
    }
    function layer(output, type, frequency, amount, offset) {
      const source = ctx.createBufferSource();
      source.buffer = texture;
      source.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = frequency;
      filter.Q.value = 0.55;
      const gain = bus(output, amount);
      source.connect(filter).connect(gain);
      source.start(0, offset);
      return gain;
    }
    layer(rain, 'lowpass', 3600, 0.11, 0);
    tin = layer(rain, 'bandpass', 3200, 0, 1.3);
    tires = layer(ambient, 'lowpass', 390, 0, 0.8);
    kettle = layer(ambient, 'bandpass', 2450, 0, 2.1);
    wind = layer(ambient, 'lowpass', 600, 0, 1.1);
    nextThunder = ctx.currentTime + 27;
  }
  function target(node, level) {
    node.gain.setTargetAtTime(level, ctx.currentTime, 0.16);
  }
  function synth(output, frequency, duration, strength, delay = 0, type = 'sine', endFrequency) {
    if (!ctx || !output || paused || prefs.muted) return;
    const start = ctx.currentTime + delay;
    const voice = ctx.createOscillator();
    const envelope = ctx.createGain();
    voice.type = type;
    voice.frequency.setValueAtTime(frequency, start);
    if (endFrequency) voice.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    envelope.gain.setValueAtTime(0.00001, start);
    envelope.gain.exponentialRampToValueAtTime(strength, start + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.00001, start + duration);
    voice.connect(envelope).connect(output);
    voice.onended = () => { voice.disconnect(); envelope.disconnect(); };
    voice.start(start);
    voice.stop(start + duration + 0.02);
  }
  function syncTrack() {
    track.volume = Math.max(0, Math.min(1, lastTrackVolume));
    if (!activated || paused || prefs.muted || !prefs.music || document.hidden) {
      track.pause();
    } else if (track.paused && !blocked) {
      track.play()?.catch(() => { blocked = true; });
    }
  }
  function mix() {
    const quiet = place.quiet ? 0.25 : 1;
    const level = Math.max(0, Math.min(1, Number(prefs.volume) || 0));
    lastTrackVolume = level * (place.quiet ? 0.12 : 0.53);
    syncTrack();
    if (!ctx) return;
    target(master, prefs.muted || paused || document.hidden ? 0 : level);
    target(rain, prefs.rain ? quiet : 0);
    target(ambient, prefs.ambience ? quiet : 0);
    target(effects, prefs.effects ? 1 : 0);
    const atTea = place.stop === 'tea' || place.stop === 'return';
    target(tin, atTea ? 0.12 : 0.012);
    target(tires, Math.min(0.21, Math.abs(place.speed || 0) * 0.016));
    target(kettle, atTea ? 0.052 : 0);
    target(wind, 0.04 + 0.018 * Math.sin(ctx.currentTime * 0.21));
  }
  function unlock() {
    activated = true; paused = false; blocked = false;
    if (!ctx) {
      try { initialize(); } catch { /* HTML audio also works on its own. */ }
    }
    if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
    mix();
  }
  function update(values = {}) {
    Object.assign(place, values);
    if (!ctx || !activated || paused || document.hidden) return;
    const now = ctx.currentTime;
    if (now - lastMix < 0.2) return;
    lastMix = now;
    mix();
    if (prefs.muted) return;
    const tea = place.stop === 'tea' || place.stop === 'return';
    if (tea && prefs.rain && now > nextDrop) {
      nextDrop = now + 0.17 + Math.random() * 0.7;
      synth(tin, 670 + Math.random() * 1050, 0.14, 0.17);
    }
    if (now > nextThunder) {
      nextThunder = now + 40 + Math.random() * 27;
      if (prefs.ambience && !place.quiet) synth(ambient, 61, 3.2, 0.026, 0, 'triangle', 32);
    }
    if (place.quiet && prefs.ambience && now > nextNote) {
      nextNote = now + 5.5;
      [196, 293.66, 392].forEach((hz, i) => synth(ambient, hz, 3, 0.1, i * 0.4));
    }
  }
  function play(name) {
    if (!ctx || !prefs.effects || prefs.muted || paused) return;
    if (name === 'bell') {
      for (const delay of [0, 0.105]) {
        synth(effects, 1270, 0.64, 0.11, delay);
        synth(effects, 2470, 0.39, 0.04, delay);
        synth(effects, 3620, 0.2, 0.02, delay);
      }
    } else if (name === 'spoon') {
      synth(effects, 1930, 0.22, 0.055);
      synth(effects, 2480, 0.17, 0.028, 0.09);
    } else {
      const notes = { answer: [740], gift: [523, 659, 784], rose: [659, 988], letter: [392, 494, 587] }[name];
      notes?.forEach((hz, i) => synth(effects, hz, 0.58, 0.034, i * 0.13));
    }
  }
  function pause() {
    paused = true;
    mix();
  }
  document.addEventListener('visibilitychange', () => {
    mix();
    if (document.hidden && ctx?.state === 'running') ctx.suspend().catch(() => {});
    else if (activated && !paused && ctx?.state === 'suspended') ctx.resume().catch(() => {});
  });
  return { unlock, update, play, pause, set(values) { Object.assign(prefs, values); blocked = false; mix(); } };
}
