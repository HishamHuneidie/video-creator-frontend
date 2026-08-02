import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { requestContextInterceptor } from './core/request-context.interceptor';
import { RuntimeConfigService } from './core/runtime-config.service';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([requestContextInterceptor])),
    provideAppInitializer(() => inject(RuntimeConfigService).load()),
  ],
};
