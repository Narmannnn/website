import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private key = 'favorites';

  private read(): number[] {
    try {
      const raw = localStorage.getItem(this.key);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.map(Number).filter(n => !isNaN(n)) : [];
    } catch {
      return [];
    }
  }

  private write(ids: number[]): void {
    localStorage.setItem(this.key, JSON.stringify([...new Set(ids)]));
  }

  getAll(): number[] {
    return this.read();
  }

  isFavorite(id: number): boolean {
    return this.read().includes(id);
  }

  toggle(id: number): void {
    const ids = this.read();
    const i = ids.indexOf(id);
    if (i >= 0) ids.splice(i, 1);
    else ids.push(id);
    this.write(ids);
  }
}
