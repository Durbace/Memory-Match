import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

type Step = {
  icon: string;
  step: string;
  title: string;
  text: string;
};

type ScoreCard = {
  icon: string;
  title: string;
  text: string;
};

@Component({
  selector: 'app-rules',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './rules.component.html',
  styleUrl: './rules.component.scss',
})
export class RulesComponent {
  private router = inject(Router);

  steps: Step[] = [
    {
      icon: 'style',
      step: 'STEP 01',
      title: 'Flip',
      text: 'Click any two cards on the board to reveal their hidden symbols. Memorize their positions!',
    },
    {
      icon: 'match_word',
      step: 'STEP 02',
      title: 'Match',
      text: 'Find two identical cards. Once matched, they will stay face up or disappear from the board.',
    },
    {
      icon: 'trophy',
      step: 'STEP 03',
      title: 'Win',
      text: 'Clear all cards to complete the level. Aim for the fastest time and the lowest move count!',
    },
  ];

  scoring: ScoreCard[] = [
    {
      icon: 'calculate',
      title: 'Moves Counter',
      text: 'Every attempt to find a match (flipping two cards) counts as exactly one move. Efficiency is key to ranking higher on the leaderboard.',
    },
    {
      icon: 'timer',
      title: 'Time Management',
      text: 'The clock starts as soon as you flip the first card. Your total completion time is recorded for the global rankings.',
    },
  ];

  backToMenu() {
    this.router.navigate(['/']);
  }

  startGame() {
    this.router.navigate(['/game']);
  }

  viewScores() {
    this.router.navigate(['/leaderboard']);
  }
}
