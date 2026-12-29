import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EVENTS } from '../events';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.css'
})
export class EventDetailsComponent {
  private route = inject(ActivatedRoute);
  private eventId = Number(this.route.snapshot.paramMap.get('id'));
  event = EVENTS.find((item) => item.id === this.eventId);
}
