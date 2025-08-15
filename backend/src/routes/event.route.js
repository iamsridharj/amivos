const express = require("express");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");
const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getGroupedEvents,
} = require("../controller/event.controller");

// Public routes
router.get("/", getAllEvents);
router.get("/:id", getEventById);

// Protected admin routes
router.post("/", authMiddleware, adminMiddleware, createEvent);
router.put("/:id", authMiddleware, adminMiddleware, updateEvent);
router.delete("/:id", authMiddleware, adminMiddleware, deleteEvent);
router.get("/admin/grouped", authMiddleware, adminMiddleware, getGroupedEvents);

module.exports = router;
