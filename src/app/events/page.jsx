import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getEvents() {
    const res = await fetch(`${API_URL}/api/events`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
}

export default async function EventsPage() {
    const events = await getEvents();

    return (
        <main className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="mb-2 text-3xl font-bold">Upcoming Events</h1>
            <p className="mb-8 text-sm opacity-70">
                Join a community service event near you.
            </p>

            {events.length === 0 ? (
                <p className="py-20 text-center opacity-70">
                    No upcoming events yet. Be the first to{" "}
                    <Link href="/events/create" className="underline">create one</Link>.
                </p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {events.map((event) => (
                        <div
                            key={event._id}
                            className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-700"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={event.thumbnail}
                                alt={event.title}
                                className="h-48 w-full object-cover"
                            />
                            <div className="flex flex-1 flex-col gap-2 p-4">
                                <span className="w-fit rounded-full bg-blue-600/20 px-3 py-1 text-xs text-blue-400">
                                    {event.eventType}
                                </span>
                                <h2 className="text-lg font-semibold">{event.title}</h2>
                                <p className="text-sm opacity-70">📍 {event.location}</p>
                                <p className="text-sm opacity-70">📅 {event.date}</p>
                                <Link
                                    href={`/events/${event._id}`}
                                    className="mt-auto rounded-lg bg-blue-600 py-2 text-center text-sm font-medium text-white"
                                >
                                    View Event
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}