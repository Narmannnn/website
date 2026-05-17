import { Injectable } from '@angular/core';
import { Lang } from './i18n';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private key = 'lang';
  lang: Lang = 'en';

  constructor() {
    const saved = (localStorage.getItem(this.key) as Lang | null);
    if (saved === 'en' || saved === 'ka') this.lang = saved;
  }

  setLang(l: Lang): void {
    this.lang = l;
    localStorage.setItem(this.key, l);
  }

  toggle(): void {
    this.setLang(this.lang === 'en' ? 'ka' : 'en');
  }
}
