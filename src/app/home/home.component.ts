import { SettingsService } from '../settings.service';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { DifficultyKey, DIFFICULTY_PRESETS } from '../difficulty';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private settings = inject(SettingsService);
  private router = inject(Router);

  highScore = Number(localStorage.getItem('memoryMatch.best')) || 0;

  get difficulty() { return this.settings.prefs.difficulty; }
  get timerEnabled() { return this.settings.prefs.timer; }
  get soundEnabled() { return this.settings.prefs.effects; }

  get difficultyLabel() {
    return DIFFICULTY_PRESETS[this.difficulty].label;
  }

  setDifficulty(key: DifficultyKey) {
    this.settings.update({ difficulty: key });
  }

  toggleTimer() {
    this.settings.update({ timer: !this.timerEnabled });
  }

  toggleSound() {
    this.settings.update({ effects: !this.soundEnabled });
  }

  playNow() {
    this.router.navigate(['/game'], { queryParams: { d: this.difficulty } });
  }

  goRules() {
    this.router.navigate(['/rules']);
  }

  openSettings() {
    this.router.navigate(['/settings']);
  }
}
