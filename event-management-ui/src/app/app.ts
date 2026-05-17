import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { NavbarComponent } from './shared/navbar/navbar';
import { FooterComponent } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  showLogin = false;

  openLogin(): void {
    this.showLogin = true;
    document.body.style.overflow = 'hidden';
  }

  closeLogin(): void {
    this.showLogin = false;
    document.body.style.overflow = '';
  }

  onLoginBackdropClick(e: MouseEvent): void {
    // if user clicks the dark background (not the popup itself)
    if (e.target === e.currentTarget) this.closeLogin();
  }
}
