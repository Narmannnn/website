import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { EVENTS, EventCard } from '../../shared/events.data';

type SortMode = 'relevance' | 'upcoming' | 'popular' | 'priceLow';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class SearchComponent implements OnInit {
  // query + filters
  q = '';
  category: string = 'all';
  sort: SortMode = 'relevance';

  // data
  allEvents: EventCard[] = EVENTS;
  results: EventCard[] = [];

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(qp => {
      this.q = (qp.get('q') ?? '').trim();
      this.applyFilters();
    });
  }

  constructor(private route: ActivatedRoute) { }

  applyFilters(): void {
    const query = this.q.toLowerCase();

    let list = [...this.allEvents];

    // category filter
    if (this.category !== 'all') {
      list = list.filter(e => (e.category ?? '').toLowerCase() === this.category);
    }

    // text filter
    if (query) {
      list = list.filter(e =>
        (e.title ?? '').toLowerCase().includes(query) ||
        (e.location ?? '').toLowerCase().includes(query) ||
        (e.description ?? '').toLowerCase().includes(query)
      );
    }

    // sorting
    if (this.sort === 'upcoming') {
      list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    } else if (this.sort === 'popular') {
      list.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
    } else if (this.sort === 'priceLow') {
      list.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    } else {
      // relevance: simple fallback (no changes)
    }

    this.results = list;
  }
}
