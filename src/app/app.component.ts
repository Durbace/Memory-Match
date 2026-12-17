import { SettingsService } from './settings.service';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  host: {
    '(document:click)': 'syncMusic()',
    '(document:keydown)': 'syncMusic()',
    '(document:visibilitychange)': 'syncMusic()',
  },
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnDestroy {
  private settings = inject(SettingsService);
  private smallScreen = window.matchMedia('(width < 768px), (pointer: coarse) and (height <= 500px)');
  showNotice = signal(this.smallScreen.matches);
  private onScreenChange = () => {
    this.showNotice.set(this.smallScreen.matches);
    this.syncMusic();
  };

  constructor() {
    this.smallScreen.addEventListener('change', this.onScreenChange);
  }

  syncMusic() {
    this.settings.syncMusic(this.showNotice());
  }

  ngOnDestroy() {
    this.smallScreen.removeEventListener('change', this.onScreenChange);
  }

  title = 'Memory-Match';
}
