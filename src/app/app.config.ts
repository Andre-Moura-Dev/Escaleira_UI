import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/authInterceptor';
import { loadingInterceptor } from './interceptors/loadingInterceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([loadingInterceptor, authInterceptor])),
    provideToastr({
      positionClass: 'toast-top-right',
      timeOut: 4500,
      closeButton: true,
      progressBar: true,
      progressAnimation: 'decreasing',
      preventDuplicates: true,
      maxOpened: 3
    }),
    provideAnimations(),
    MessageService,
    ConfirmationService,
    DialogService
  ]
};