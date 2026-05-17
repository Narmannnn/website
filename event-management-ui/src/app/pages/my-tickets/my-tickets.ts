import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type TicketStatus = 'ACTIVE' | 'USED' | 'EXPIRED';

type MyTicketVm = {
  id: string;
  eventTitle: string;
  eventDate: string;
  location: string;
  ticketType: string;
  qty: number;
  orderId: string;
  status: TicketStatus;
};

@Component({
  selector: 'app-my-tickets',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-tickets.html',
  styleUrl: './my-tickets.css',
})
export class MyTicketsComponent {
  // UI-only: keep empty by default (backend will fill later)
  tickets: MyTicketVm[] = [];

  // Optional: show sample UI while developing (set true if you want)
  showDemo = false;

  get viewTickets(): MyTicketVm[] {
    if (!this.showDemo) return this.tickets;

    // Demo only (remove whenever you want)
    return [
      {
        id: 't1',
        eventTitle: 'Bar Night: Live DJ',
        eventDate: '2025-12-25',
        location: 'City Bar',
        ticketType: 'VIP',
        qty: 2,
        orderId: 'ORD-AB12CD34',
        status: 'ACTIVE',
      },
      {
        id: 't2',
        eventTitle: 'საქართველოს - ესპანეთი',
        eventDate: '2025-11-15',
        location: 'ბორის პაიჭაძის სტადიონი',
        ticketType: 'Terrace',
        qty: 1,
        orderId: 'ORD-XY98PQ11',
        status: 'USED',
      },
    ];
  }

  badgeText(s: TicketStatus): string {
    if (s === 'ACTIVE') return 'Active';
    if (s === 'USED') return 'Used';
    return 'Expired';
  }
}
