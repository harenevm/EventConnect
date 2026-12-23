import { useEffect, useState } from "react";
import EventGrid from "../components/EventGrid";
import AppLayout from "../components/AppLayout";

export default function StudentDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((r) => r.json())
      .then((d) => setEvents(d.events || []))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold">🎉 Upcoming Events</h1>
        <p className="text-gray-600 mt-2">Latest events posted by organizers — register quickly.</p>
      </div>

      <EventGrid events={events} loading={loading} />
    </AppLayout>
  );
}
