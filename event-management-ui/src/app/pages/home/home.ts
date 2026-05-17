import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../shared/favorites.service';
import { LanguageService } from '../../shared/language.service';
import { DICT } from '../../shared/i18n';
import { ApiService, UiEventCard, mapEventDtoToUi } from '../../shared/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  // carousel
  carouselImages: string[] = [
    'assets/media/black-coffee-msg-billboard-1548.webp',
    'assets/media/BC_23mar_16-9_vzpbfl.png',
    'assets/media/COVER_vzyivc.avif',
  ];
  currentSlide = 0;

  constructor(
    private fav: FavoritesService,
    public lang: LanguageService,
    private api: ApiService
  ) { }

  t(key: string): string {
    return DICT[this.lang.lang][key] ?? key;
  }

  isFavorite(id: number): boolean {
    return this.fav.isFavorite(id);
  }
  toggleFavorite(id: number): void {
    this.fav.toggle(id);
  }

  // events (UI shape)
  allEvents: UiEventCard[] = [];
  popularEvents: UiEventCard[] = [];
  upcomingEvents: UiEventCard[] = [];
  nearMeEvents: UiEventCard[] = [];

  // location
  locationEnabled = false;
  locationError = '';
  userLat: number | null = null;
  userLng: number | null = null;

  ngOnInit(): void {
    this.loadEvents();
  }

  private loadEvents(): void {
    this.api.getEvents().subscribe({
      next: (list) => {
        this.allEvents = (list ?? []).map(mapEventDtoToUi);
        this.refreshLists();
      },
      error: () => {
        this.allEvents = [];
        this.refreshLists();
      }
    });
  }

  // ---------------- CAROUSEL ----------------
  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.carouselImages.length) % this.carouselImages.length;
  }
  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.carouselImages.length;
  }
  goToSlide(i: number): void {
    this.currentSlide = i;
  }

  // ---------------- LISTS ----------------
  private refreshLists(): void {
    // Popular (temporary: newest first, until you add popularity to DB)
    this.popularEvents = [...this.allEvents]
      .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
      .slice(0, 4);

    // Upcoming
    const today = new Date();
    this.upcomingEvents = [...this.allEvents]
      .filter(e => new Date(e.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 4);

    this.updateNearMe();
  }

  enableLocation(): void {
    this.locationError = '';

    if (!navigator.geolocation) {
      this.locationError = 'Geolocation not supported.';
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        this.userLat = pos.coords.latitude;
        this.userLng = pos.coords.longitude;
        this.locationEnabled = true;
        this.updateNearMe();
      },
      (err) => {
        this.locationEnabled = false;
        this.locationError = err?.message || 'Location permission denied.';
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  private updateNearMe(): void {
    if (!this.locationEnabled || this.userLat == null || this.userLng == null) {
      this.nearMeEvents = [];
      return;
    }

    for (const ev of this.allEvents) {
      if (ev.latitude == null || ev.longitude == null) {
        ev.distanceKm = undefined;
        continue;
      }
      ev.distanceKm = this.haversineKm(this.userLat, this.userLng, ev.latitude, ev.longitude);
    }

    this.nearMeEvents = [...this.allEvents]
      .filter(e => e.distanceKm != null)
      .sort((a, b) => (a.distanceKm! - b.distanceKm!))
      .slice(0, 4);
  }

  private haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private deg2rad(d: number): number {
    return d * (Math.PI / 180);
  }
}
