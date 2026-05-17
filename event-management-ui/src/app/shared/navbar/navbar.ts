import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService } from '../../shared/language.service';
import { DICT } from '../../shared/i18n';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent {
  @Output() loginClick = new EventEmitter<void>();

  langOpen = false;

  constructor(public lang: LanguageService, private router: Router ) { }

  search(q: string): void {
    const query = (q ?? '').trim();
    if (!query) return;

    this.router.navigate(['/search'], { queryParams: { q: query } });
  }



  t(key: string): string {
    return DICT[this.lang.lang][key] ?? key;
  }

  setLanguage(code: 'en' | 'ka'): void {
    this.lang.setLang(code);
    this.langOpen = false;
  }


  onLoginClick(): void {
    this.loginClick.emit();
  }
}
