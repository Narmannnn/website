import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import QRCode from 'qrcode';
import { CheckoutService } from '../../shared/checkout.service';
import { LanguageService } from '../../shared/language.service';
import { DICT } from '../../shared/i18n';
import { EVENTS, EventCard } from '../../shared/events.data';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class CheckoutComponent implements OnInit {
  event: EventCard | null = null;
  purchased = false;

  email = '';
  payment: '' | 'card' | 'applepay' | 'googlepay' | 'paypal' = '';

  orderId = '';
  qrDataUrl: string | null = null;

  constructor(
    private route: ActivatedRoute,
    public checkout: CheckoutService,
    public lang: LanguageService
  ) { }

  ngOnInit(): void {
    const pm = this.route.snapshot.paramMap;

    const idParam =
      pm.get('id') ??
      pm.get('eventId') ??
      pm.get('event') ??
      pm.get('eventID'); // just in case

    const id = Number(idParam);

    console.log('CHECKOUT PARAMS:', pm.keys, 'idParam=', idParam, 'id=', id);

    if (!Number.isFinite(id)) {
      this.event = null;
      return;
    }

    this.event = EVENTS.find(e => e.id === id) ?? null;
  }


  t(key: string): string {
    return DICT[this.lang.lang]?.[key] ?? key;
  }

  get ticketType(): string {
    return this.checkout.getSelection()?.ticketType ?? '—';
  }

  get quantity(): number {
    return this.checkout.getSelection()?.quantity ?? 1;
  }

  get total(): number {
    const sel = this.checkout.getSelection();
    if (!sel) return 0;
    return sel.ticketPrice * sel.quantity;
  }

  async purchase(): Promise<void> {
    if (!this.event) return;
    if (!this.email.trim() || !this.payment) return;

    this.purchased = true;
    this.orderId = 'ORD-' + Math.random().toString(36).slice(2, 10).toUpperCase();

    const payload = JSON.stringify({
      orderId: this.orderId,
      eventId: this.event.id,
      ticketType: this.ticketType,
      quantity: this.quantity,
      total: this.total,
      email: this.email,
      payment: this.payment,
    });
    this.qrDataUrl = await QRCode.toDataURL(payload, { margin: 1, width: 240 });

    try {
      const mod: any = await import('qrcode');
      const QRCode = mod.default ?? mod;
      this.qrDataUrl = await QRCode.toDataURL(payload, { margin: 1, width: 240 });
    } catch {
      this.qrDataUrl = null;
    }
  }
}
