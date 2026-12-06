// audio.js — bunyi PEMBURU KOMET v3 tanpa aset: semua nada disintesis dengan
// WebAudio (oscillator + gain), tidak ada file suara, tidak ada network.
// Dipanggil hanya dari gestur pemain (klik/tombol), sesuai kebijakan autoplay.
export function createAudio() {
  let ctx = null;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function blip(freq, dur, type, vol) {
    const ac = ensure();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol || 0.08, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  }
  return {
    thrust() { blip(90, 0.18, 'sawtooth', 0.04); },
    scan() { blip(660, 0.25, 'sine', 0.07); blip(990, 0.3, 'sine', 0.05); },
    discovery() { blip(523, 0.22, 'triangle', 0.09); setTimeout(() => blip(784, 0.3, 'triangle', 0.09), 140); setTimeout(() => blip(1046, 0.4, 'triangle', 0.07), 300); },
    dock() { blip(392, 0.2, 'triangle', 0.08); setTimeout(() => blip(523, 0.35, 'triangle', 0.08), 160); },
  };
}
