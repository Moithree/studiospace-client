"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const STATUS_BADGE = {
  Pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  Confirmed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  Completed: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  Cancelled: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
};

export default function MyBookingsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    if (!isPending && !session?.user?.email) {
      router.replace("/login");
    }
  }, [isPending, session?.user?.email, router]);

  useEffect(() => {
    if (!session?.user?.email) return;
    let active = true;

    async function loadBookings() {
      try {
        await fetch(`${API_URL}/api/jwt`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            email: session.user.email,
            name: session.user.name,
          }),
        });

        const res = await fetch(`${API_URL}/api/bookings`, {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json();
        if (!active) return;
        setBookings(Array.isArray(data) ? data : []);
      } catch {
        if (!active) return;
        setBookings([]);
      } finally {
        if (!active) return;
        setLoading(false);
      }
    }

    loadBookings();
    return () => {
      active = false;
    };
  }, [session?.user?.email, session?.user?.name]);

  async function handleCancelBooking(bookingId) {
    try {
      setCancellingId(bookingId);
      const res = await fetch(`${API_URL}/api/bookings/${bookingId}/cancel`, {
        method: "PATCH",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Could not cancel booking.");
        return;
      }

      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: "Cancelled" } : b))
      );
      toast.success("Booking cancelled.");
    } catch {
      toast.error("Error cancelling booking.");
    } finally {
      setCancellingId(null);
    }
  }

  if (isPending || !session?.user?.email) {
    return <div className="max-w-6xl mx-auto px-4 py-12">Loading bookings...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Bookings</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Track your studio reservations, session times, and booking statuses.
          </p>
        </div>
        <Link
          href="/studios"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold w-fit"
        >
          Browse Studios
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-zinc-200 dark:bg-zinc-900 animate-pulse"
            />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-12 text-center space-y-4">
          <h2 className="text-lg font-semibold">No studio bookings yet</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Explore studios and reserve a slot for your next shoot or recording session.
          </p>
          <Link
            href="/studios"
            className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
          >
            Explore Studios
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const badgeStyle = STATUS_BADGE[booking.status] || STATUS_BADGE.Pending;
            return (
              <div
                key={booking._id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {booking.studioImage && (
                    <img
                      src={booking.studioImage}
                      alt={booking.studioTitle}
                      className="w-24 h-20 rounded-xl object-cover shrink-0 bg-zinc-800"
                    />
                  )}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeStyle}`}
                      >
                        {booking.status || "Pending"}
                      </span>
                      <span className="text-xs text-zinc-500">
                        {booking.bookingDate} • {booking.startTime} - {booking.endTime}
                      </span>
                    </div>
                    <h2 className="font-bold text-lg">{booking.studioTitle}</h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {booking.location} • {booking.hours || 1} hr(s) • Total:{" "}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        ${booking.totalPrice || 0}
                      </span>
                    </p>
                  </div>
                </div>

                {booking.status === "Pending" && (
                  <button
                    type="button"
                    disabled={cancellingId === booking._id}
                    onClick={() => handleCancelBooking(booking._id)}
                    className="px-4 py-2 rounded-lg border border-red-500/40 text-red-500 hover:bg-red-500/10 disabled:opacity-60 text-xs font-semibold self-end sm:self-center"
                  >
                    {cancellingId === booking._id ? "Cancelling..." : "Cancel Booking"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}