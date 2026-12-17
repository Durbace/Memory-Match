import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    // Static hosts cannot rewrite deep links to index.html.
    document.querySelector('base')?.getAttribute('href') === './'
      ? provideRouter(routes, withHashLocation())
      : provideRouter(routes),
  ]
};
