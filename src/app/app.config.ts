import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';

import { APP_ROUTES } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Router is configured globally; features can be lazy-loaded via `loadChildren`.
    provideRouter(APP_ROUTES, withPreloading(PreloadAllModules)),

    // HttpClient is provided app-wide. Services can inject it via Angular DI.
    provideHttpClient(),
  ],
};

