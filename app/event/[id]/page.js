// File: app/event/[id]/page.js
"use client";
import { supabase } from "../../../lib/supabaseClient";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function EventPage({ params }) {
  const [event, setEvent] = useState(null);
  const [message, setMessage] = useState("");
  const eventId = params.id;
  const DEMO_USER_ID = 9;

  useEffect(() => {
    const fetchEvent = async () => {
      if (eventId) {
        const { data, error } = await supabase
          .from("events")
          .select("*")
          .eq("id", eventId)
          .single();
        if (error) console.error("Error fetching event", error);
        else setEvent(data);
      }
    };
    fetchEvent();
  }, [eventId]);

  const handleRsvp = async (status) => {
    setMessage("Submitting...");
    const { error } = await supabase
      .from("rsvps")
      .upsert(
        { user_id: DEMO_USER_ID, event_id: eventId, status: status },
        { onConflict: "user_id, event_id" }
      );
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage(`Success! Your RSVP has been set to "${status}".`);
    }
  };

  if (!event)
    return <div style={{ padding: "2rem" }}>Loading event details...</div>;

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      <Link href="/" style={{ color: "#0070f3" }}>
        ← Back to All Events
      </Link>
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p>
        <strong>City:</strong> {event.city}
      </p>
      <p>
        <strong>Date:</strong> {new Date(event.date).toLocaleString()}
      </p>
      <div
        style={{
          marginTop: "2rem",
          borderTop: "1px solid #ddd",
          paddingTop: "1rem",
        }}
      >
        <h3>RSVP as Ivy Lewis (User ID 9):</h3>
        <button
          onClick={() => handleRsvp("Yes")}
          style={{ margin: "5px", padding: "10px 15px", cursor: "pointer" }}
        >
          Yes
        </button>
        <button
          onClick={() => handleRsvp("Maybe")}
          style={{ margin: "5px", padding: "10px 15px", cursor: "pointer" }}
        >
          Maybe
        </button>
        <button
          onClick={() => handleRsvp("No")}
          style={{ margin: "5px", padding: "10px 15px", cursor: "pointer" }}
        >
          No
        </button>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
}
