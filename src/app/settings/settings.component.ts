import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsService } from '../settings.service';

@Component({
  selector: 'app-settings',
  imports: [RouterLink],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  settings = inject(SettingsService);
  get p() { return this.settings.prefs; }
  colors = [
    ['Ocean', '#137fec'], ['Iris', '#9472ff'], ['Rose', '#fa628e'],
    ['Mango', '#ffae42'], ['Mint', '#31d7aa'], ['Sky', '#43ceff'],
  ];
  speeds = [{ label: 'Fast', ms: 550 }, { label: 'Normal', ms: 850 }, { label: 'Relaxed', ms: 1500 }];
}
