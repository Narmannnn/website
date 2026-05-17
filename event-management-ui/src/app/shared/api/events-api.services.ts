import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TicketTypeDto {
  id: number;
  eventId: number;
  type: string;
  price: number;
  quantity: number;
  status: number; // enum
}

export interface EventDto {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  locationName: string;
  latitude?: number;
  longitude?: number;
  capacity: number;
  category: string;
  status: number;
  ticketTypes: TicketTypeDto[];
}

export interface UiEventCard {
  id: number;
  title: string;
  description: string;
  date: string;
  endDate: string;
  location: string;
  price: number;
  image: string;
  gateOpen?: string;
  artist?: string;
  category: string;
  latitude?: number;
  longitude?: number;
  distanceKm?: number;
  popularity?: number;
  ticketTypes: TicketTypeDto[];
}

export type EventsQuery =
  | {
      q?: string;
      category?: string;
      sort?: string;
    }
  | undefined;

const categoryImages: Record<string, string> = {
  bars: 'assets/media/BC_23mar_16-9_vzpbfl.png',
  sport: 'assets/media/black-coffee-msg-billboard-1548.webp',
  sports: 'assets/media/black-coffee-msg-billboard-1548.webp',
  theater: 'assets/media/COVER_yzviyc.avif',
  cinema: 'assets/media/COVER_yzviyc.avif',
  circus: 'assets/media/COVER_yzviyc.avif',
  events: 'assets/media/COVER_yzviyc.avif',
};

function formatDate(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString('en-CA');
}

export function mapEventDtoToUi(event: EventDto): UiEventCard {
  const lowestPrice = event.ticketTypes.length
    ? Math.min(...event.ticketTypes.map((ticket) => Number(ticket.price)))
    : 0;
  const normalizedCategory = (event.category ?? '').toLowerCase();

  return {
    id: event.id,
    title: event.title,
    description: event.description,
    date: formatDate(event.startDate),
    endDate: formatDate(event.endDate),
    location: event.locationName,
    price: lowestPrice,
    image: categoryImages[normalizedCategory] ?? 'assets/media/COVER_yzviyc.avif',
    gateOpen: event.startDate,
    artist: undefined,
    category: event.category,
    latitude: event.latitude,
    longitude: event.longitude,
    popularity: event.id,
    ticketTypes: event.ticketTypes,
  };
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5174/api';

  constructor(private http: HttpClient) { }

  getEvents(q?: string, category?: string, sort?: string): Observable<EventDto[]>;
  getEvents(query?: EventsQuery): Observable<EventDto[]>;
  getEvents(
    queryOrQ?: EventsQuery | string,
    category?: string,
    sort?: string
  ): Observable<EventDto[]> {
    const query =
      typeof queryOrQ === 'string'
        ? { q: queryOrQ, category, sort }
        : (queryOrQ ?? {});

    return this.http.get<EventDto[]>(`${this.baseUrl}/events`, {
      params: {
        ...(query.q ? { q: query.q } : {}),
        ...(query.category ? { category: query.category } : {}),
        ...(query.sort ? { sort: query.sort } : {}),
      }
    });
  }

  getEvent(id: number): Observable<EventDto> {
    return this.http.get<EventDto>(`${this.baseUrl}/events/${id}`);
  }
}

