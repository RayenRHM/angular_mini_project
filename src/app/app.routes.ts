import { Routes } from '@angular/router';
import { EventDetailsComponent } from './event-details/event-details.component';
import { EventListComponent } from './event-list/event-list.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'events' },
  { path: 'events', component: EventListComponent },
  { path: 'events/:id', component: EventDetailsComponent },
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about.component').then((page) => page.AboutComponent)
  },
  { path: '**', component: NotFoundComponent }
];
