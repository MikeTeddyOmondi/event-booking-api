import { randomUUID } from 'crypto';
import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import { eq } from 'drizzle-orm';
import { events, attendees } from '../db/schema.js';
import { IEventRepository } from '../repositories/event.repository.interface.js';
import { Event, Attendee, EventWithAttendees } from '../types/event.types.js';
import "dotenv/config"

export class DatabaseEventRepository implements IEventRepository {
  private db;

  constructor() {
    const client = createClient({
      url: process.env.DATABASE_URL ?? 'file:local.db',
      authToken: process.env.DATABASE_AUTH_TOKEN,
    });
    this.db = drizzle(client);
  }

  async createEvent(eventData: Omit<Event, 'id' | 'createdAt'>): Promise<Event> {
    const event: Event = {
      ...eventData,
      id: randomUUID(),
      createdAt: new Date(),
    };

    await this.db.insert(events).values({
      id: event.id,
      title: event.title,
      description: event.description,
      date: event.date,
      maxAttendees: event.maxAttendees,
      createdAt: event.createdAt,
    });

    return event;
  }

  async findEventById(id: string): Promise<Event | null> {
    const [result] = await this.db.select().from(events).where(eq(events.id, id));
    return result || null;
  }

  async getAllEvents(): Promise<Event[]> {
    return await this.db.select().from(events);
  }

  async addAttendee(attendeeData: Omit<Attendee, 'id' | 'registeredAt'>): Promise<Attendee> {
    const event = await this.findEventById(attendeeData.eventId);
    if (!event) {
      throw new Error('Event not found');
    }

    const currentAttendees = await this.db
      .select()
      .from(attendees)
      .where(eq(attendees.eventId, attendeeData.eventId));

    if (currentAttendees.length >= event.maxAttendees) {
      throw new Error('Event is full');
    }

    const attendee: Attendee = {
      ...attendeeData,
      id: randomUUID(),
      registeredAt: new Date(),
    };

    await this.db.insert(attendees).values({
      id: attendee.id,
      eventId: attendee.eventId,
      userName: attendee.username,
      email: attendee.email,
      registeredAt: attendee.registeredAt,
    });

    return attendee;
  }

  async getEventWithAttendees(eventId: string): Promise<EventWithAttendees | null> {
    const event = await this.findEventById(eventId);
    if (!event) return null;

    const eventAttendees = await this.db
      .select()
      .from(attendees)
      .where(eq(attendees.eventId, eventId));

    return {
      ...event,
      attendees: eventAttendees,
      availableSlots: event.maxAttendees - eventAttendees.length,
    };
  }

  async removeAttendee(attendeeId: string): Promise<boolean> {
    const result = await this.db
      .delete(attendees)
      .where(eq(attendees.id, attendeeId));
    return result.rowsAffected > 0;
  }
}