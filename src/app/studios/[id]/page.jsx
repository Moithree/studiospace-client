"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function calcHours(startTime, endTime) {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  const diffMinutes = eh * 60 + em - (sh * 60 + sm);
  return diffMinutes > 0 ? +(diffMinutes / 60).toFixed(2) : 0;
}

export default function StudioDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [studio, setStudio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);

  // Booking modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("12:00");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState("");

  useEffect(() => {
    if (!id) return;
    let active = true;

    fetch(`${API_URL}/api/studios/${id}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setStudio(data && !data.message ? data : null);
      })
      .catch(() => {
        if (!active) return;
        setStudio(null);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const gallery = useMemo(() => {
    if (!studio) return [];
    const extra = [
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1574717024653-61fd3113ff6d?auto=format&fit=crop&w=1200&q=80",
    ];
    return [studio.image, ...extra].filter(Boolean);
  }, [studio]);

  const hours = calcHours(startTime, endTime);
  const totalPrice = +(hours * (studio?.hourlyRate || 0)).toFixed(2);

  function openBookingModal() {
    if (!session?.user?.email) {
      toast.error("Please log in to book a studio workspace.");
      router.push("/login");
      return;
    }
    setModalError("");
    setModalOpen(true);
  }

  async function handleBookingSubmit(e) {
    e.preventDefault();
    setModalError("");

    if (!bookingDate || hours <= 0) {
      setModalError("Please select a valid date and an end time after start time.");
      return;
    }

    try {
      setSubmitting(true);

      // Ensure JWT cookie is synced before protected booking request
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
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          studioId: studio._id,
          studioTitle: studio.title,
          studioImage: studio.image,
          location: studio.location,
          hourlyRate: studio.hourlyRate,
          bookingDate,
          startTime,
          endTime,
          hours,
          totalPrice,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setModalError(data.message || "Could not reserve this slot.");
        toast.error(data.message || "Could not reserve this slot.");
        return;
      }

      toast.success("Booking submitted with Pending status!");
      setModalOpen(false);
      router.push("/my-bookings");
    } catch {
      setModalError("Network error while creating booking.");
      toast.error("Network error while creating booking.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
        <div className="h-96 rounded-2xl bg-zinc-200 dark:bg-zinc-900 animate-pulse" />
        <div className="h-40 rounded-2xl bg-zinc-200 dark:bg-zinc-900 animate-pulse" />
      </div>
    );
  }

  if (!studio) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">Studio Not Found</h1>
        <button
          type="button"
          onClick={() => router.push("/studios")}
          className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-medium"
        >
          Back to Studios
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      {/* Gallery */}
      <div className="space-y-3">
        <div className="h-[340px] md:h-[440px] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <img
            src={gallery[activeImg] || studio.image}
            alt={studio.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {gallery.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImg(idx)}
              className={`h-20 w-28 rounded-xl overflow-hidden border-2 shrink-0 ${
                activeImg === idx ? "border-emerald-500" : "border-transparent opacity-70"
              }`}
            >
              <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Details + Booking Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                {studio.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold">
                ★ {studio.rating || "4.9"}
              </span>
              <span className="text-zinc-500">Max Capacity: {studio.maxCapacity || 6} people</span>
            </div>
            <h1 className="text-3xl font-bold">{studio.title}</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{studio.location}</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold">Workspace Overview</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {studio.overview}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold">Included Amenities</h2>
            <div className="flex flex-wrap gap-2">
              {(studio.amenities && studio.amenities.length > 0
                ? studio.amenities
                : ["High-Speed Wi-Fi", "Acoustic Treatment", "Lighting Gear", "Restroom Access"]
              ).map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-medium"
                >
                  ✓ {item}
                </span>
              ))}
            </div>
          </div>

          {/* Host Info & Reviews */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500">Hosted by</p>
                <h3 className="font-bold text-base">{studio.ownerName || "Verified Host"}</h3>
                <p className="text-xs text-zinc-500">{studio.ownerEmail}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-500 font-semibold">
                Verified Host
              </span>
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-2">
              <h4 className="font-semibold text-sm">Creator Reviews</h4>
              {(studio.reviews || []).map((rev, idx) => (
                <div key={idx} className="text-sm text-zinc-600 dark:text-zinc-300">
                  <span className="font-semibold">{rev.user}</span> • ★ {rev.rating}/5 —{" "}
                  <span>{rev.comment}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Reservation Box */}
        <div className="h-fit rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5 shadow-sm">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                ${studio.hourlyRate}
              </span>
              <span className="text-sm text-zinc-500"> / hour</span>
            </div>
            <span className="text-xs text-zinc-500">
              Deposit: ${studio.securityDeposit || 0}
            </span>
          </div>

          <button
            type="button"
            onClick={openBookingModal}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
          >
            Book Workspace Now
          </button>

          <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center">
            Double-booking protection active against confirmed time slots.
          </p>
        </div>
      </div>

      {/* Booking Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Reserve {studio.title}</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-zinc-500 hover:text-zinc-800 dark:hover:text-white text-lg"
              >
                ✕
              </button>
            </div>

            {modalError && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-500 font-medium">
                {modalError}
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">Booking Date</label>
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Start Time</label>
                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">End Time</label>
                  <input
                    type="time"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Production Notes (Optional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share shoot type or equipment needs..."
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                />
              </div>

              <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800/70 p-3 flex items-center justify-between text-sm">
                <span>Duration: {hours} hrs</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  Total: ${totalPrice}
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold"
                >
                  {submitting ? "Booking..." : "Confirm Reservation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}