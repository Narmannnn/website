export interface EventCard {
  id: number;
  title: string;
  date: string;
  location: string;
  price: number;
  ticketTypes: TicketType[];
  image: string;
  gateOpen: string;
  artist?: string;
  description: string;
  category: 'cinema' | 'sport' | 'theater' | 'bars' | 'circus';

  latitude?: number;
  longitude?: number;
  distanceKm?: number;
  popularity?: number;

}


export const EVENTS: EventCard[] = [
  {
    id: 1,
    title: 'Bar Night: Live DJ',
    date: '2025-12-25',
    location: 'City Bar',
    price: 15,
    image: 'assets/media/BC_23mar_16-9_vzpbfl.png',
    description: 'Live DJ night with great music and vibes. Doors open at 20:00.',
    ticketTypes: [
      { type: 'Terrace', price: 20, quantity: 200 },
      { type: 'VIP', price: 50, quantity: 30 },
      { type: 'Backstage', price: 120, quantity: 10 },
    ],
    gateOpen: '20:00',
    artist: 'Black Coffee',
    category: 'bars',
    latitude: 41.7151,
    longitude: 44.8271,
    popularity: 60,
  },
  {
    id: 2,
    title: 'საქართველოს - ესპანეთი',
    date: '2025-11-15',
    location: 'ბორის პაიჭაძის სტადიონი',
    price: 20,
    image: 'assets/media/black-coffee-msg-billboard-1548.webp',
    description: 'Stadium match event. Entry opens 2 hours before kickoff.',
    ticketTypes: [
      { type: 'Terrace', price: 20, quantity: 200 },
      { type: 'VIP', price: 50, quantity: 30 },
      { type: 'Backstage', price: 120, quantity: 10 },
    ],
    gateOpen: '21:00',
    category: 'sport',
    latitude: 41.7167,
    longitude: 44.7833,
    popularity: 85,
  },
];

export type TicketType = {
  type: string;
  price: number;
  quantity: number; // available amount
};
