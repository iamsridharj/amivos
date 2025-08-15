const Event = require("../models/event.model");

// Get all events
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });

    // Update status based on current date
    const eventsWithStatus = events.map((event) => {
      const eventObj = event.toObject();
      eventObj.status = event.currentStatus;
      return eventObj;
    });

    res.json(eventsWithStatus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single event by ID
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const eventObj = event.toObject();
    eventObj.status = event.currentStatus;

    res.json(eventObj);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new event (Admin only)
const createEvent = async (req, res) => {
  try {
    const eventData = {
      ...req.body,
      createdBy: req.userId,
    };

    const event = new Event(eventData);
    await event.save();

    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update event (Admin only)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete event (Admin only)
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get events grouped by status (Admin only)
const getGroupedEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });

    const grouped = {
      active: [],
      upcoming: [],
      expired: [],
    };

    events.forEach((event) => {
      const status = event.currentStatus;
      grouped[status].push(event.toObject());
    });

    res.json(grouped);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getGroupedEvents,
};
