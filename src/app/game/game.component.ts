import { SettingsService } from '../settings.service';
import { Component, inject, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DifficultyKey, DIFFICULTY_PRESETS } from '../difficulty';

const symbols = [
  'star', 'favorite', 'bolt', 'sunny', 'diamond', 'pets',
  'music_note', 'change_history', 'dark_mode', 'local_florist', 'eco', 'circle',
  'flight', 'umbrella', 'emoji_events', 'anchor', 'content_cut', 'rocket_launch',
];
type Card = { symbol: string; open: boolean; matched: boolean };

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss',
})
export class GameComponent implements OnDestroy {
  private settings = inject(SettingsService);
  private params = inject(ActivatedRoute).snapshot.queryParamMap;
  private key = (this.params.get('d') ?? this.settings.prefs.difficulty) as DifficultyKey;
  level = Object.hasOwn(DIFFICULTY_PRESETS, this.key) ? DIFFICULTY_PRESETS[this.key] : DIFFICULTY_PRESETS.easy;
  timed = this.params.has('timer') ? this.params.get('timer') !== '0' : this.settings.prefs.timer;
  sound = this.params.get('sound') !== '0';
  total = this.level.rows * this.level.cols / 2;
  cards: Card[] = [];
  moves = 0;
  pairs = 0;
  seconds = 0;
  previewSeconds = 0;
  get previewing() { return this.previewSeconds > 0; }
  private first?: Card;
  private pending?: number;
  private clock?: number;
  private started = 0;

  constructor() {
    this.restart();
  }

  get time() {
    return [Math.floor(this.seconds / 60), this.seconds % 60]
      .map(n => String(n).padStart(2, '0')).join(':');
  }

  get score() {
    return Math.max(0, this.pairs * 100 - (this.moves - this.pairs) * 10);
  }

  restart() {
    this.stop();
    this.first = undefined;
    this.moves = this.pairs = this.seconds = 0;
    const faces = symbols.slice(0, this.total);
    this.previewSeconds = this.settings.prefs.preview ? this.level.previewMs / 1000 : 0;
    this.cards = [...faces, ...faces].map(symbol => ({ symbol, open: this.previewing, matched: false }));
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
    if (this.previewing) {
      this.countDown(performance.now() + this.level.previewMs);
    }
  }

  private countDown(deadline: number) {
    const remaining = deadline - performance.now();
    if (remaining <= 0) {
      for (const card of this.cards) card.open = false;
      this.previewSeconds = 0;
      this.pending = undefined;
      return;
    }

    const step = this.level.previewMs % 1000 === 0 ? 1000 : 100;
    const ticks = Math.ceil(remaining / step);
    this.previewSeconds = ticks * step / 1000;
    const delay = remaining - (ticks - 1) * step;
    this.pending = window.setTimeout(() => this.countDown(deadline), Math.ceil(delay));
  }

  flip(card: Card) {
    if (card.open || this.pending !== undefined) return;
    if (this.timed && this.clock === undefined) {
      this.started = Date.now();
      this.clock = window.setInterval(() => this.tick(), 1000);
    }
    card.open = true;
    const previous = this.first;
    if (!previous) {
      this.first = card;
      this.tone(440);
      return;
    }

    this.first = undefined;
    this.moves++;
    if (previous.symbol !== card.symbol) {
      this.pending = window.setTimeout(() => {
        previous.open = card.open = false;
        this.pending = undefined;
      }, this.settings.prefs.reveal);
      this.tone(220);
      return;
    }

    previous.matched = card.matched = true;
    this.pairs++;
    if (this.pairs === this.total) {
      if (this.timed) this.tick();
      this.stop();
      const best = Number(localStorage.getItem('memoryMatch.best')) || 0;
      if (this.score > best) localStorage.setItem('memoryMatch.best', String(this.score));
    }
    this.tone(this.pairs === this.total ? 1046 : 660);
  }

  private tick() {
    this.seconds = Math.floor((Date.now() - this.started) / 1000);
  }

  private tone(hz: number) {
    if (this.sound) this.settings.effect(hz);
  }

  private stop() {
    window.clearTimeout(this.pending);
    window.clearInterval(this.clock);
    this.pending = this.clock = undefined;
  }

  ngOnDestroy() {
    this.stop();
  }
}
