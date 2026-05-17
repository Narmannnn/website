import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { CheckoutService } from '../../shared/checkout.service';
import { FavoritesService } from '../../shared/favorites.service';
import { ApiService, TicketTypeDto, UiEventCard, mapEventDtoToUi } from '../../shared/api.service';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetailsComponent implements OnInit {
  event: UiEventCard | null = null;

  selectedTicket: TicketTypeDto | null = null;
  qty = 1;

  constructor(
    private router: Router,
    private checkout: CheckoutService,
    private route: ActivatedRoute,
    private fav: FavoritesService,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getEvent(id).subscribe({
      next: (ev) => {
        this.event = mapEventDtoToUi(ev);

        // default ticket selection
        if (ev.ticketTypes?.length) {
          this.selectedTicket = ev.ticketTypes[0];
        }
      },
      error: () => {
        this.event = null;
      }
    });
  }

  get mapUrl(): string {
    if (!this.event?.latitude || !this.event?.longitude) return '';
    return `https://www.google.com/maps?q=${this.event.latitude},${this.event.longitude}`;
  }

  // favorites
  isFavorite(id: number): boolean {
    return this.fav.isFavorite(id);
  }
  toggleFavorite(id: number): void {
    this.fav.toggle(id);
  }

  // quantity controls
  dec(): void {
    this.qty = Math.max(1, this.qty - 1);
  }
  inc(): void {
    this.qty = this.qty + 1;
  }

  selectTicket(t: TicketTypeDto): void {
    this.selectedTicket = t;
    this.qty = 1;
  }

  goCheckout(): void {
    if (!this.event || !this.selectedTicket) {
      return;
    }

    this.checkout.setSelection({
      eventId: this.event.id,
      ticketType: this.selectedTicket.type,
      ticketPrice: Number(this.selectedTicket.price),
      quantity: this.qty,
    });
    this.router.navigate(['/checkout', this.event.id]);
  }

  get total(): number {
    if (!this.selectedTicket) return 0;
    return Number(this.selectedTicket.price) * this.qty;
  }
}
