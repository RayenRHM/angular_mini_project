import { Component, computed, signal } from '@angular/core';
import { EventCardComponent } from '../event-card/event-card.component';
import { EVENT_CATEGORIES, EVENTS } from '../events';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCardComponent],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css'
})
export class EventListComponent {
  events = signal(EVENTS);
  favorites = signal<number[]>([]);
  selectedCategory = signal('All');
  categories = EVENT_CATEGORIES;
  favoriteCount = computed(() => this.favorites().length);

  visibleEvents = computed(() => {
    const category = this.selectedCategory();
    return this.events().filter((event) => category === 'All' || event.category === category);
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  toggleFavorite(eventId: number): void {
    this.favorites.update((current) =>
      current.includes(eventId)
        ? current.filter((id) => id !== eventId)
        : [...current, eventId]
    );
  }
}
