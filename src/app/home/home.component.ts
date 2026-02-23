import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

type DifficultyKey = 'easy' | 'medium' | 'hard' | 'expert';

const DIFFICULTY_PRESETS: Record<DifficultyKey, { label: string; cols: number; rows: number }> = {
  easy: { label: 'Easy', cols: 4, rows: 3 },
  medium: { label: 'Medium', cols: 4, rows: 4 },
  hard: { label: 'Hard', cols: 6, rows: 4 },
  expert: { label: 'Expert', cols: 6, rows: 6 },
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private router = inject(Router);

  highScore = 2840;

  difficulty: DifficultyKey = 'easy';
  timerEnabled = true;
  soundEnabled = true;

  get difficultyLabel() {
    return DIFFICULTY_PRESETS[this.difficulty].label;
  }

  setDifficulty(key: DifficultyKey) {
    this.difficulty = key;
  }

  toggleTimer() {
    this.timerEnabled = !this.timerEnabled;
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
  }

  playNow() {
    const preset = DIFFICULTY_PRESETS[this.difficulty];
    this.router.navigate(['/game'], {
      queryParams: {
        d: this.difficulty,
        cols: preset.cols,
        rows: preset.rows,
        timer: this.timerEnabled ? 1 : 0,
        sound: this.soundEnabled ? 1 : 0,
      },
    });
  }

  goRules() {
    this.router.navigate(['/rules']);
  }

  openSettings() {
    this.router.navigate(['/settings']);
  }
}