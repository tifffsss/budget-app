import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core'
import { provideRouter, withComponentInputBinding } from '@angular/router'
import { routes } from './app.routes'
import { provideHttpClient, withInterceptors } from '@angular/common/http'
import { providePrimeNG } from 'primeng/config'
import Aura from '@primeuix/themes/aura'
import { MessageService } from 'primeng/api'
import { definePreset } from '@primeuix/themes'
import { environment } from '../environments/environment'
import { authInterceptor } from './auth/auth-interceptor'
import { firstValueFrom } from 'rxjs'
import { AuthService } from './auth/auth-service'
import { provideSignalFormsConfig } from '@angular/forms/signals'
import { LOCALE_ID } from '@angular/core'
import { registerLocaleData } from '@angular/common'
import localeFr from '@angular/common/locales/fr'

registerLocaleData(localeFr)

const MyPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{indigo.50}',
      100: '{indigo.100}',
      200: '{indigo.200}',
      300: '{indigo.300}',
      400: '{indigo.400}',
      500: '{indigo.500}',
      600: '{indigo.600}',
      700: '{indigo.700}',
      800: '{indigo.800}',
      900: '{indigo.900}',
      950: '{indigo.950}',
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '#f4f5f9',
          100: '#eceef3',
          200: '#e2e5ec',
          300: '#cbd0db',
          400: '#9aa1b1',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#0b0f19',
        },
      },
    },
    formField: {
      hoverBorderColor: '{primary.color}',
      borderRadius: '5rem',
    },
  },
})

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: LOCALE_ID, useValue: 'fr-FR' },
    provideAppInitializer(() => firstValueFrom(inject(AuthService).loadCurrentUser())),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])), // withXhr() à ajouter quand on voudra uploader des factures et voir la progression
    providePrimeNG({
      theme: {
        preset: MyPreset,
        options: {
          darkModeSelector: '.app-dark',
        },
      },
      license: environment.PRIMEUI_LICENSE_KEY,
      translation: {
        monthNames: [
          'janvier',
          'février',
          'mars',
          'avril',
          'mai',
          'juin',
          'juillet',
          'août',
          'septembre',
          'octobre',
          'novembre',
          'décembre',
        ],
        monthNamesShort: [
          'janv.',
          'févr.',
          'mars',
          'avr.',
          'mai',
          'juin',
          'juil.',
          'août',
          'sept.',
          'oct.',
          'nov.',
          'déc.',
        ],
      },
    }),
    provideSignalFormsConfig({
      classes: {
        'ng-untouched': (field) => !field.state().touched(),
      },
    }),
    MessageService,
  ],
}
