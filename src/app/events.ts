export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Build a tiny web app',
    category: 'Workshop',
    date: '2027-01-17',
    place: 'The Makers Room',
    price: 0,
    imageUrl: 'images/tiny-web-app.svg',
    description: 'Pair up, sketch an idea and build a small web app in one afternoon. Bring your curiosity; we will bring the snacks and a friendly guide.'
  },
  {
    id: 2,
    title: 'Designing for everyone',
    category: 'Talk',
    date: '2027-01-22',
    place: 'North Hall, Room 204',
    price: 8,
    imageUrl: 'images/design-talk.svg',
    description: 'A practical conversation about making digital products easier to use. Learn a few simple accessibility checks you can use in your next project.'
  },
  {
    id: 3,
    title: 'Campus photo walk',
    category: 'Meetup',
    date: '2027-01-28',
    place: 'Meet by the library steps',
    price: 0,
    imageUrl: 'images/photo-walk.svg',
    description: 'Take a relaxed walk around campus and look for little details worth a photograph. Any camera is welcome, including the one on your phone.'
  },
  {
    id: 4,
    title: 'Ideas after hours',
    category: 'Meetup',
    date: '2027-02-04',
    place: 'Common Ground Café',
    price: 12,
    imageUrl: 'images/ideas-night.svg',
    description: 'Meet people from different courses, share what you are working on and find a partner for your next big or small idea.'
  },
  {
    id: 5,
    title: 'Friendly five-a-side',
    category: 'Sport',
    date: '2027-02-11',
    place: 'Riverside Sports Field',
    price: 5,
    imageUrl: 'images/five-a-side.svg',
    description: 'A no-pressure five-a-side match for all experience levels. Wear comfortable shoes and come ready for a good time.'
  },
  {
    id: 6,
    title: 'Student project showcase',
    category: 'Talk',
    date: '2027-02-18',
    place: 'Innovation Studio',
    price: 0,
    imageUrl: 'images/project-showcase.svg',
    description: 'See what fellow students have been making this term. Short demos, open questions and plenty of time to chat after the presentations.'
  }
];

export const EVENT_CATEGORIES = ['All', 'Workshop', 'Talk', 'Meetup', 'Sport'];
