import { notFound } from "next/navigation";
import JoinButton from "./JoinButton";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const res = await fetch(`${API_URL}/api/events/${id}`, { cache: "no-store" });
  if (!res.ok) notFound();
  const event = await res.json();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <img
        src={event.thumbnail}
        alt={event.title}
        className="mb-6 h-72 w-full rounded-xl object-cover"
      />
      <span className="rounded-full bg-blue-600/20 px-3 py-1 text-xs text-blue-400">
        {event.eventType}
      </span>
      <h1 className="mt-3 text-3xl font-bold">{event.title}</h1>
      <div className="mt-3 space-y-1 text-sm opacity-70">
        <p>📍 {event.location}</p>
        <p>📅 {event.date}</p>
        <p>👤 Organized by {event.creatorEmail}</p>
      </div>
      <p className="mt-6 leading-relaxed">{event.description}</p>

      <JoinButton eventId={event._id} />
    </main>
  );
}