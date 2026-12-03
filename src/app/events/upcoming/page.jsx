const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default async function UpcomingEventsPage() {
  let events = [];

  try {
    const res = await fetch(`${API_URL}/api/events`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      events = Array.isArray(data) ? data : data.events || [];
    }
  } catch (error) {
    console.error("Failed to fetch upcoming events:", error);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>

      {events.length === 0 ? (
        <p className="text-gray-400">No upcoming events found right now.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event._id || event.id}
              className="border border-gray-700 rounded-lg p-5 space-y-2"
            >
              <h2 className="text-xl font-semibold">{event.title}</h2>
              {event.eventType && (
                <span className="inline-block text-xs px-2 py-1 rounded bg-blue-600/20 text-blue-300">
                  {event.eventType}
                </span>
              )}
              {event.location && <p className="text-sm text-gray-300">{event.location}</p>}
              {event.date && <p className="text-sm text-gray-400">{event.date}</p>}
              {event.description && (
                <p className="text-sm text-gray-300 line-clamp-3">{event.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}