import { randomUUID } from "crypto";
import { Attendee, Event, EventWithAttendees } from "../types/event.types.js";
import { IEventRepository } from "./event.repository.interface.js";

export class InMemoryEventRepository implements IEventRepository {
  private events: Event[] = [];
  private attendees: Attendee[] = [];

  async createEvent(
    eventData: Omit<Event, "id" | "createdAt">
  ): Promise<Event> {
    const event: Event = {
      ...eventData,
      id: randomUUID(),
      createdAt: new Date(),
    };
    this.events.push(event);
    return event;
  }

  async findEventById(eventId: string): Promise<Event | null> {
    return this.events.find((event) => event.id === eventId) || null;
  }

  async getAllEvents(): Promise<Event[]> {
    return [...this.events];
  }

  async addAttendee(
    attendeeData: Omit<Attendee, "id" | "registeredAt">
  ): Promise<Attendee> {
    // check if event exists
    const event = await this.findEventById(attendeeData.eventId);
    if (!event) {
      throw new Error("Event not found");
    }

    // check if event is full
    const eventAttendees = this.attendees.filter(
      (a) => a.eventId === attendeeData.eventId
    );
    if (eventAttendees.length >= event.maxAttendees) {
      throw new Error("Event is full");
    }

    const attendee: Attendee = {
      ...attendeeData,
      id: randomUUID(),
      registeredAt: new Date(),
    };
    this.attendees.push(attendee);
    return attendee;
  }

  async getEventWithAttendees(
    eventId: string
  ): Promise<EventWithAttendees | null> {
    const event = await this.findEventById(eventId);
    if (!event) return null;

    const eventAttendees = this.attendees.filter((a) => a.eventId === eventId);

    return {
      ...event,
      attendees: eventAttendees,
      availableSlots: event.maxAttendees - eventAttendees.length,
    };
  }

  async removeAttendee(attendeeId: string): Promise<boolean> {
    const index = this.attendees.findIndex((a) => a.id === attendeeId);
    if (index === -1) return false;

    this.attendees.splice(index, 1);
    return true;
  }
}
