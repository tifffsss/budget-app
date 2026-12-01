import { Component, effect, inject, signal } from '@angular/core'
import { ButtonDirective } from 'primeng/button'
import { Router, RouterLink, RouterLinkActive } from '@angular/router'
import { AuthService } from '../auth/auth-service'
import { MessageService } from 'primeng/api'

@Component({
  selector: 'app-navbar',
  imports: [ButtonDirective, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  router = inject(Router)
  authService = inject(AuthService)
  messageService = inject(MessageService)
  readonly DARK_MODE_KEY = 'dark-mode'

  isDark = signal(localStorage.getItem(this.DARK_MODE_KEY) === 'true')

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
