import { Injectable, OnDestroy } from '@angular/core';

// One eight-bar loop. Each step is an eighth note, zero is a rest.
function melody(ctx: AudioContext) {
  const notes = [
    76, 0, 79, 81, 0, 79, 76, 0, 72, 0, 76, 0, 74, 0, 0, 0,
    69, 0, 72, 76, 0, 74, 72, 0, 67, 0, 71, 0, 74, 0, 0, 0,
    76, 0, 79, 83, 0, 81, 79, 0, 76, 0, 72, 0, 74, 76, 0, 0,
    69, 0, 72, 74, 0, 76, 72, 0, 71, 0, 74, 0, 72, 0, 0, 0,
  ];
  const step = Math.round(ctx.sampleRate * 0.35);
  const buffer = ctx.createBuffer(1, step * notes.length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  function pluck(index: number, midi: number, level: number) {
    const frequency = 440 * 2 ** ((midi - 69) / 12);
    for (let i = 0; i < step * 4; i++) {
      const t = i / ctx.sampleRate;
      const phase = 2 * Math.PI * frequency * t;
      const envelope = Math.min(1, t * 70) * Math.exp(-5 * t);
      data[(index * step + i) % data.length] +=
        level * envelope * (Math.sin(phase) + 0.14 * Math.sin(2 * phase));
    }
  }
  notes.forEach((note, i) => { if (note) pluck(i, note, 0.16); });
  [48, 55, 53, 55, 45, 48, 53, 55].forEach((root, bar) => {
    pluck(bar * 8, root, 0.13);
    pluck(bar * 8 + 4, root + 7, 0.09);
  });
  return buffer;
}

@Injectable({ providedIn: 'root' })
export class AudioService implements OnDestroy {
  private ctx?: AudioContext;
  private music?: GainNode;
  private track?: AudioBufferSourceNode;

  play(volume: number) {
    if (!window.AudioContext || (!volume && !this.music)) return;
    const ctx = this.ctx ??= new AudioContext();
    if (ctx.state === 'suspended' && volume) void ctx.resume();
    if (!this.music) {
      this.music = ctx.createGain();
      this.music.gain.value = 0;
      this.music.connect(ctx.destination);
    }
    if (volume && !this.track) {
      this.track = ctx.createBufferSource();
      this.track.buffer = melody(ctx);
      this.track.loop = true;
      this.track.connect(this.music);
      this.track.start();
    }
    this.music.gain.setTargetAtTime(volume / 100, ctx.currentTime, 0.025);
  }

  tone(hz: number, volume: number) {
    if (!volume || !window.AudioContext) return;
    const ctx = this.ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const wave = ctx.createOscillator();
    const gain = ctx.createGain();
    wave.frequency.value = hz;
    gain.gain.setValueAtTime(volume * 0.0012, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    wave.connect(gain).connect(ctx.destination);
    wave.start();
    wave.stop(ctx.currentTime + 0.2);
  }

  ngOnDestroy() { void this.ctx?.close(); }
}
