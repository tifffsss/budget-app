import { Component, effect, signal, inject } from '@angular/core'
import { ButtonDirective } from 'primeng/button'
import { Router, RouterLink } from '@angular/router'
import { AuthService } from '../auth/auth-service'
import { MessageService } from 'primeng/api'

@Component({
  selector: 'app-header',
  imports: [ButtonDirective, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly DARK_MODE_KEY = 'dark-mode'
  isDark = signal(localStorage.getItem(this.DARK_MODE_KEY) === 'true')
  router = inject(Router)
  authService = inject(AuthService)
  messageService = inject(MessageService)

  constructor() {
    effect(() => {
      document.documentElement.classList.toggle('app-dark', this.isDark())
      localStorage.setItem(this.DARK_MODE_KEY, String(this.isDark()))
    })
  }

  toggleDarkMode() {
    this.isDark.update((value) => !value)
  }

  logout() {
    this.authService
      .logout()
      .subscribe({
        next: () => {
          void this.router.navigate(['/'])
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Erreur',
            detail: 'La déconnexion a échoué',
          })
        },
      })
  }
}
