import { useState, useEffect } from "react";

function Dashboard() {

  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Load events from localStorage
  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(storedEvents);
  }, []);

  // Save to localStorage whenever events change
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = { title, date, description };

    if (editIndex !== null) {
      const updatedEvents = [...events];
      updatedEvents[editIndex] = newEvent;
      setEvents(updatedEvents);
      setEditIndex(null);
    } else {
      setEvents([...events, newEvent]);
    }

    setTitle("");
    setDate("");
    setDescription("");
  };

  const deleteEvent = (index) => {
    const updatedEvents = events.filter((_, i) => i !== index);
    setEvents(updatedEvents);
  };

  const editEvent = (index) => {
    const event = events[index];
    setTitle(event.title);
    setDate(event.date);
    setDescription(event.description);
    setEditIndex(index);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Event Dashboard 🎉</h2>

      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          {editIndex !== null ? "Update Event" : "Add Event"}
        </button>
      </form>

      {/* Event List */}
      <h3>Your Events</h3>

      {events.length === 0 ? (
        <p>No events created yet.</p>
      ) : (
        events.map((event, index) => (
          <div
            key={index}
            style={{
              background: "#f0f0f0",
              padding: "15px",
              marginTop: "10px",
              borderRadius: "5px",
              borderLeft: "4px solid #007bff",
            }}
          >
            <h4>{event.title}</h4>
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Description:</strong> {event.description}</p>

            <button
              onClick={() => editEvent(index)}
              style={{ marginRight: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteEvent(index)}
              style={{ background: "red", color: "white", border: "none" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;