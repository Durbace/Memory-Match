import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

type Step = {
  icon: string;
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
  imports: [CommonModule],
  templateUrl: './rules.component.html',
  styleUrl: './rules.component.scss',
})
export class RulesComponent {
  private router = inject(Router);

  steps: Step[] = [
    {
      icon: 'style',
      title: 'Flip',
      text: 'Turn over two cards and remember where each symbol is.',
    },
    {
      icon: 'match_word',
      title: 'Match',
      text: 'Matching cards stay face up. The others flip back over.',
    },
    {
      icon: 'trophy',
      title: 'Win',
      text: 'Find all the pairs in as few moves as possible.',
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
}
