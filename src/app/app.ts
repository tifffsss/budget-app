import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar'
import { Toast } from 'primeng/toast'
import { Header } from './header/header';

@Component({
  imports: [RouterOutlet, Navbar, Toast, Header],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('budget-frontend');
}
