export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  maxAttendees: number;
  createdAt: Date;
}

export interface Attendee {
  id: string;
  eventId: string;
  username: string;
  email: string;
  registeredAt: Date;
}

export interface EventWithAttendees extends Event {
  attendees: Attendee[];
  availableSlots: number;
}
