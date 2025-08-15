const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    registeredCount: {
      type: Number,
      default: 0,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["conference", "workshop", "webinar", "meetup", "other"],
      default: "other",
    },
    status: {
      type: String,
      enum: ["active", "upcoming", "expired"],
      default: "upcoming",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for determining status based on date
eventSchema.virtual("currentStatus").get(function () {
  const now = new Date();
  const eventDate = new Date(this.date);

  if (eventDate < now) {
    return "expired";
  } else if (eventDate.toDateString() === now.toDateString()) {
    return "active";
  } else {
    return "upcoming";
  }
});

module.exports = mongoose.model("Event", eventSchema);
