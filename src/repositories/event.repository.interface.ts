import { Attendee, Event, EventWithAttendees } from "../types/event.types.js";

export interface IEventRepository {
  // Event operations
  createEvent(event: Omit<Event, "id" | "createdAt">): Promise<Event>;
  findEventById(eventId: string): Promise<Event | null>;
  getAllEvents(): Promise<Event[]>;

  // Attendee operations
  addAttendee(
    attendee: Omit<Attendee, "id" | "registeredAt">
  ): Promise<Attendee>;
  getEventWithAttendees(eventId: string): Promise<EventWithAttendees | null>;
  removeAttendee(attendeeId: string): Promise<boolean>;
}
