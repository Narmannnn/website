import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FavoritesService } from '../../shared/favorites.service';
import { ApiService, UiEventCard, mapEventDtoToUi } from '../../shared/api.service';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class CategoryComponent implements OnInit {
  type: string = '';
  filteredEvents: UiEventCard[] = [];

  constructor(
    private route: ActivatedRoute,
    private fav: FavoritesService,
    private api: ApiService
  ) { }

  isFavorite(id: number): boolean {
    return this.fav.isFavorite(id);
  }
  toggleFavorite(id: number): void {
    this.fav.toggle(id);
  }

  sortByPopularity(): void {
    this.filteredEvents = [...this.filteredEvents].sort(
      (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0)
    );
  }

  sortByDate(): void {
    this.filteredEvents = [...this.filteredEvents].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(pm => {
      this.type = (pm.get('type') ?? '').toLowerCase();
      this.loadCategory();
    });
  }

  private loadCategory(): void {
    // If you still want "events" to mean "all events"
    if (this.type === 'events') {
      this.api.getEvents().subscribe({
        next: (list) => this.filteredEvents = (list ?? []).map(mapEventDtoToUi),
        error: () => this.filteredEvents = []
      });
      return;
    }

    // Otherwise filter by category from backend (recommended)
    this.api.getEvents({ category: this.type }).subscribe({
      next: (list) => this.filteredEvents = (list ?? []).map(mapEventDtoToUi),
      error: () => this.filteredEvents = []
    });
  }

  get pageTitle(): string {
    if (!this.type) return 'Category';
    if (this.type === 'events') return 'Events';
    return this.type.charAt(0).toUpperCase() + this.type.slice(1);
  }
}
