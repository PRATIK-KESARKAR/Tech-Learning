import React, { useState, useEffect } from "react";
import { FaAngleLeft, FaAngleRight, FaPlus, FaTimes, FaTrash, FaEdit } from "react-icons/fa";
import { db } from "../../../configs/dbConnect";
import { Events } from "../../../configs/dbSchema";
import "../../../public/calender/style.css";

const CalendarOfEvents = () => {
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [formData, setFormData] = useState({
    event_title: "",
    event_description: "",
    event_time_from: "",
    event_time_to: "",
  });
  const [editingEventId, setEditingEventId] = useState(null);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  // Fetch events from the database
  const fetchEvents = async () => {
    try {
      const eventList = await db.select().from(Events);
      setEvents(eventList);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Handler to add or update an event
  const handleSaveEvent = async () => {
    const { event_title, event_description, event_time_from, event_time_to } = formData;
    const event_date = selectedDate.toISOString().split("T")[0];

    if (!event_title || !event_time_from || !event_time_to) {
      alert("Please fill all required fields");
      return;
    }

    try {
      if (editingEventId) {
        // Update event
        await db.update(Events)
          .set({ event_title, event_description, event_time_from, event_time_to, event_date })
          .where(Events.event_id.eq(editingEventId));
      } else {
        // Add new event
        await db.insert(Events).values({
          event_title,
          event_description,
          event_time_from,
          event_time_to,
          event_date,
          created_at: new Date().toISOString(),
        });
      }

      setFormData({ event_title: "", event_description: "", event_time_from: "", event_time_to: "" });
      setEditingEventId(null);
      setShowAddEvent(false);
      fetchEvents(); // Refresh events
    } catch (error) {
      console.error("Error saving event:", error);
    }
  };

  // Handler to delete an event
  const handleDeleteEvent = async (event_id) => {
    try {
      await db.delete(Events).where(Events.event_id.eq(event_id));
      fetchEvents(); // Refresh events
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };

  // Handler to start editing an event
  const handleEditEvent = (event) => {
    setEditingEventId(event.event_id);
    setFormData({
      event_title: event.event_title,
      event_description: event.event_description,
      event_time_from: event.event_time_from,
      event_time_to: event.event_time_to,
    });
    setShowAddEvent(true);
  };

  const daysInMonth = () => new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();

  const renderDays = () => {
    const totalDays = daysInMonth();
    const currentDay = new Date().getDate();
    const today = new Date();

    return Array.from({ length: totalDays }, (_, i) => {
      const day = i + 1;
      const isToday =
        day === currentDay &&
        selectedDate.getMonth() === today.getMonth() &&
        selectedDate.getFullYear() === today.getFullYear();

      return (
        <div
          key={day}
          className={`day ${isToday ? "today" : ""}`}
          onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day))}
        >
          {day}
        </div>
      );
    });
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <FaAngleLeft onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))} />
        <h2>
          {months[selectedDate.getMonth()]} {selectedDate.getFullYear()}
        </h2>
        <FaAngleRight onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))} />
      </div>

      <div className="calendar-body">
        <div className="days-grid">{renderDays()}</div>
        <button onClick={() => setSelectedDate(new Date())}>Today</button>
      </div>

      <div className="event-sidebar">
        <div className="event-header">
          <h3>{selectedDate.toLocaleDateString("en-US", { weekday: "long" })}</h3>
          <p>{selectedDate.toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" })}</p>
        </div>

        <div className="event-list">
          {events.filter((e) => e.event_date === selectedDate.toISOString().split("T")[0]).length === 0 ? (
            <p>No Events</p>
          ) : (
            events
              .filter((e) => e.event_date === selectedDate.toISOString().split("T")[0])
              .map((event) => (
                <div key={event.event_id} className="event-item">
                  <h4>{event.event_title}</h4>
                  <p>{event.event_description}</p>
                  <p>
                    {event.event_time_from} - {event.event_time_to}
                  </p>
                  <div className="event-actions">
                    <FaEdit onClick={() => handleEditEvent(event)} />
                    <FaTrash onClick={() => handleDeleteEvent(event.event_id)} />
                  </div>
                </div>
              ))
          )}
        </div>

        {showAddEvent && (
          <div className="add-event-form">
            <input
              type="text"
              placeholder="Event Title"
              value={formData.event_title}
              onChange={(e) => setFormData({ ...formData, event_title: e.target.value })}
            />
            <textarea
              placeholder="Event Description"
              value={formData.event_description}
              onChange={(e) => setFormData({ ...formData, event_description: e.target.value })}
            />
            <input
              type="time"
              placeholder="From"
              value={formData.event_time_from}
              onChange={(e) => setFormData({ ...formData, event_time_from: e.target.value })}
            />
            <input
              type="time"
              placeholder="To"
              value={formData.event_time_to}
              onChange={(e) => setFormData({ ...formData, event_time_to: e.target.value })}
            />
            <button onClick={handleSaveEvent}>{editingEventId ? "Update Event" : "Add Event"}</button>
            <FaTimes onClick={() => setShowAddEvent(false)} />
          </div>
        )}

        <button className="add-event-btn" onClick={() => setShowAddEvent(true)}>
          <FaPlus /> Add Event
        </button>
      </div>
    </div>
  );
};

export default CalendarOfEvents;
