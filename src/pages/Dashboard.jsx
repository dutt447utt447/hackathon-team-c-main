import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(storedEvents);
  }, []);

  const upcomingEvents = events.filter(
    (event) => new Date(event.date) >= new Date()
  );

  return (
    <div style={{ padding: "30px", maxWidth: "1000px", margin: "0 auto" }}>

      {/* Welcome Section */}
      <div style={{ marginBottom: "30px" }}>
        <h1>Welcome to Dashboard 🎉</h1>
        <p style={{ fontSize: "18px", color: "#555" }}>
          Manage your events from here.
        </p>
      </div>

      {/* Statistics Section */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div style={cardStyle}>
          <h2>{events.length}</h2>
          <p>Total Events</p>
        </div>

        <div style={cardStyle}>
          <h2>{upcomingEvents.length}</h2>
          <p>Upcoming Events</p>
        </div>
      </div>

      {/* Quick Action */}
      <div style={{ marginBottom: "30px" }}>
        <button
          onClick={() => navigate("/events")}
          style={buttonStyle}
        >
          ➕ Create New Event
        </button>
      </div>

      {/* Recent Events Preview */}
      <div>
        <h2>Recent Events</h2>

        {events.length === 0 ? (
          <p style={{ color: "#777" }}>
            No events yet. Click "Create New Event" to add one.
          </p>
        ) : (
          events.slice(0, 3).map((event, index) => (
            <div key={index} style={eventCard}>
              <h3>{event.title}</h3>
              <p><strong>Date:</strong> {event.date}</p>
              <p>{event.description}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

const cardStyle = {
  flex: 1,
  background: "#f5f5f5",
  padding: "20px",
  borderRadius: "8px",
  textAlign: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px"
};

const eventCard = {
  background: "#fafafa",
  padding: "15px",
  marginTop: "15px",
  borderRadius: "6px",
  borderLeft: "4px solid #007bff"
};

export default Dashboard;