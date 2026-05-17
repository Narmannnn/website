import { Injectable } from '@angular/core';

export type PaymentMethod = 'card' | 'applepay' | 'googlepay' | 'paypal';

export interface CheckoutSelection {
  eventId: number;
  ticketType: string;
  ticketPrice: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private selection: CheckoutSelection | null = null;

  setSelection(sel: CheckoutSelection) {
    this.selection = sel;
  }

  getSelection() {
    return this.selection;
  }

  clear() {
    this.selection = null;
  }
}
