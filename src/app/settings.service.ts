import { Injectable, inject } from '@angular/core';
import { AudioService } from './audio.service';
import { DIFFICULTY_PRESETS, DifficultyKey } from './difficulty';

const defaults = {
  color: '#137fec', music: true, musicVolume: 25, effects: true, effectsVolume: 65,
  motion: true, timer: true, preview: true, difficulty: 'easy' as DifficultyKey, reveal: 850,
};
type Preferences = typeof defaults;
const storageKey = 'memoryMatch.preferences';

function readSettings(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    const p = { ...defaults, ...saved };
    if (!/^#[0-9a-f]{6}$/i.test(p.color) || !Object.hasOwn(DIFFICULTY_PRESETS, p.difficulty)
      || ![550, 850, 1500].includes(p.reveal)
      || ![p.musicVolume, p.effectsVolume].every(v => Number.isInteger(v) && v >= 0 && v <= 100)
      || ![p.music, p.effects, p.motion, p.timer, p.preview].every(v => typeof v === 'boolean')) return defaults;
    return p;
  } catch { return defaults; }
}

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private audio = inject(AudioService);
  prefs = readSettings();
  saved = true;

  constructor() { this.theme(); }

  update(changes: Partial<Preferences>) {
    this.prefs = { ...this.prefs, ...changes };
    this.theme();
    this.syncMusic();
    try {
      localStorage.setItem(storageKey, JSON.stringify(this.prefs));
      this.saved = true;
    } catch { this.saved = false; }
  }

  syncMusic(muted = false) {
    this.audio.play(this.prefs.music && !document.hidden && !muted ? this.prefs.musicVolume : 0);
  }

  effect(hz: number) {
    if (this.prefs.effects) this.audio.tone(hz, this.prefs.effectsVolume);
  }

  reset() { this.update(defaults); }

  private theme() {
    const root = document.documentElement;
    const { color, motion } = this.prefs;
    const rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
    const [r, g, b] = rgb.map(n => (n / 255) ** 2.2);
    const light = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    root.style.setProperty('--accent', color);
    root.style.setProperty('--accent-rgb', rgb.join(', '));
    root.style.setProperty('--on-accent', light > 0.19 ? '#060b11' : '#fff');
    root.style.setProperty('--highlight', light < 0.32 ? 'color-mix(in srgb, var(--accent), white 44%)' : color);
    root.classList.toggle('reduced-motion', !motion);
  }
}
