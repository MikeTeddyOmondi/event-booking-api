import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const events = sqliteTable('events', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  date: text('date').notNull(),
  maxAttendees: integer('max_attendees').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const attendees = sqliteTable('attendees', {
  id: text('id').primaryKey(),
  eventId: text('event_id').notNull().references(() => events.id),
  userName: text('user_name').notNull(),
  email: text('email').notNull(),
  registeredAt: integer('registered_at', { mode: 'timestamp' }).notNull(),
});
