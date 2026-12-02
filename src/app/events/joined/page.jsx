// src/app/events/joined/page.jsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PrivateRoute from "@/components/PrivateRoute";
import { authClient } from "@/lib/auth-client";

function JoinedEventsContent() {
    const { data: session } = authClient.useSession();
    const [joinedEvents, setJoinedEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJoined = async () => {
            if (!session?.user?.email) return;
            setLoading(true);
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
                const res = await fetch(
                    `${apiUrl}/events/joined?email=${encodeURIComponent(session.user.email)}`
                );
                const data = await res.json();
                setJoinedEvents(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Failed to fetch joined events:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJoined();
    }, [session?.user?.email]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-2">Joined Events</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">
                Social development initiatives you have signed up to volunteer for.
            </p>

            {loading ? (
                <div className="min-h-[40vh] flex items-center justify-center">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
                </div>
            ) : joinedEvents.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-zinc-300 dark:border-zinc-800 rounded-2xl">
                    <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                        You haven&apos;t joined any events yet.
                    </p>
                    <Link
                        href="/events/upcoming"
                        className="inline-block rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-2.5 transition"
                    >
                        Browse Upcoming Events
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {joinedEvents.map((event) => (
                        <div
                            key={event._id}
                            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm"
                        >
                            <img
                                src={event.thumbnail}
                                alt={event.title}
                                className="h-48 w-full object-cover"
                            />
                            <div className="p-5">
                                <span className="inline-block rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold px-3 py-1 mb-2">
                                    {event.eventType}
                                </span>
                                <h2 className="text-lg font-bold mb-1">{event.title}</h2>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                                    📍 {event.location} • 📅{" "}
                                    {new Date(event.eventDate).toLocaleDateString("en-GB")}
                                </p>
                                <Link
                                    href={`/events/${event._id}`}
                                    className="text-sm font-semibold text-emerald-600 hover:underline"
                                >
                                    View Event Details →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function JoinedEventsPage() {
    return (
        <PrivateRoute>
            <JoinedEventsContent />
        </PrivateRoute>
    );
}