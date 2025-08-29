// File: app/page.js
import { supabase } from "../lib/supabaseClient";
import Link from "next/link";

async function getEvents() {
  const { data, error } = await supabase
    .from("events")
    .select("id, title, date, city")
    .order("date", { ascending: true });

  if (error) {
    console.error("Error fetching events:", error);
    return [];
  }
  return data;
}

export default async function HomePage() {
  const events = await getEvents();

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Upcoming Events</h1>
      {events.map((event) => (
        <div
          key={event.id}
          style={{
            border: "1px solid #ddd",
            padding: "1rem",
            margin: "1rem 0",
            borderRadius: "8px",
          }}
        >
          <h2>{event.title}</h2>
          <p>
            <strong>City:</strong> {event.city}
          </p>
          <p>
            <p>
              <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
            </p>
          </p>
          <Link
            href={`/event/${event.id}`}
            style={{
              textDecoration: "none",
              color: "#0070f3",
              fontWeight: "bold",
            }}
          >
            View & RSVP →
          </Link>
        </div>
      ))}
    </div>
  );
}
