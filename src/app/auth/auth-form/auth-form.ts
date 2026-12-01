import { Component, inject, signal } from '@angular/core'
import { form, required, FormRoot, FormField, minLength } from '@angular/forms/signals'
import { Card } from 'primeng/card'
import { InputTextModule } from 'primeng/inputtext'
import { InputPassword } from 'primeng/inputpassword'
import { IconField } from 'primeng/iconfield'
import { InputIcon } from 'primeng/inputicon'
import { ButtonDirective } from 'primeng/button'
import { AuthService } from '../auth-service'
import { Router } from '@angular/router'
import { MessageService } from 'primeng/api'
import { firstValueFrom } from 'rxjs'

interface LoginData {
  username: string
  password: string
}

@Component({
  selector: 'app-auth-form',
  imports: [
    Card,
    InputTextModule,
    ButtonDirective,
    InputPassword,
    IconField,
    InputIcon,
    FormRoot,
    FormField,
  ],
  templateUrl: './auth-form.html',
  styleUrl: './auth-form.scss',
})
export class AuthForm {
  messageService = inject(MessageService)
  authService = inject(AuthService)
  router = inject(Router)

  mode = signal<'login' | 'register'>('login')
  masked = signal(true)

  loginModel = signal<LoginData>({
    username: '',
    password: '',
  })

  loginForm = form(
    this.loginModel,
    (schemaPath) => {
      required(schemaPath.username, { message: 'Le nom d\'utilisateur est requis' })
      required(schemaPath.password, { message: 'Le mot de passe est requis' })
      minLength(schemaPath.password, 4, { message: 'Le mot de passe est requis (min 4 char.)' })
    },
    {
      submission: {
        action: async (field) => {
          const { username, password } = field().value()

          return this.mode() === 'login'
            ? this.login(username, password)
            : this.register(username, password)
        },
      },
    },
  )

  toggleMode() {
    this.mode.update((value) => (value === 'login' ? 'register' : 'login'))
  }

  async login(username: string, password: string) {
    try {
      await firstValueFrom(this.authService.login(username, password))
      void this.router.navigate(['/'])
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erreur',
        detail: 'Connexion impossible, réessayez',
      })
    }
  }

  async register(username: string, password: string) {
    try {
      await firstValueFrom(this.authService.register(username, password))
      void this.router.navigate(['/'])
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erreur',
        detail: 'Création du compte impossible, réessayez',
      })
    }
  }
}
