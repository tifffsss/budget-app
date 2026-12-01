import { Component, inject } from '@angular/core'
import { ButtonDirective } from 'primeng/button'
import { RouterLink, RouterLinkActive } from '@angular/router'
import { AuthService } from '../auth/auth-service'

@Component({
  selector: 'app-navbar',
  imports: [ButtonDirective, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  authService = inject(AuthService)

}
