import express from 'express';
import { IEventRepository } from '../repositories/event.repository.interface.js';
import { InMemoryEventRepository } from '../repositories/event.repository.memory.js';
import { DatabaseEventRepository } from '../repositories/event.repository.database.js';

const router = express.Router();

// Dependency Injection: We inject the repository
// For now, we use in-memory, but we can swap it later!
// const eventRepository: IEventRepository = new InMemoryEventRepository();

// Persisting to LibSQL
const eventRepository: IEventRepository = new DatabaseEventRepository();

// Create a new event
router.post('/events', async (req, res) => {
  try {
    const event = await eventRepository.createEvent(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Get all events
router.get('/events', async (req, res) => {
  const events = await eventRepository.getAllEvents();
  res.json(events);
});

// Get event with attendees
router.get('/events/:id', async (req, res) => {
  const event = await eventRepository.getEventWithAttendees(req.params.id);
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }
  res.json(event);
});

// Register attendee
router.post('/events/:id/attendees', async (req, res) => {
  try {
    const attendee = await eventRepository.addAttendee({
      eventId: req.params.id,
      ...req.body,
    });
    res.status(201).json(attendee);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

// Remove attendee
router.delete('/attendees/:id', async (req, res) => {
  const success = await eventRepository.removeAttendee(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Attendee not found' });
  }
  res.status(204).send(); // No content
});

export default router;