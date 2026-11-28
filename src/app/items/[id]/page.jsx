"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ItemDetailsPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("12:00");

  useEffect(() => {
    if (!id) return;
    fetch(`${API_URL}/product/${id}`)
      .then((res) => res.json())
      .then((data) => setItem(data));
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ itemId: id, date, startTime, endTime }),
    });
    const data = await res.json();

    if (res.status === 409) {
      toast.error(data.message || "Time slot already booked!");
      return;
    }
    if (!res.ok) {
      toast.error(data.message || "Booking failed");
      return;
    }
    toast.success("Booking request submitted!");
  };

  if (!item) return <div className="max-w-4xl mx-auto p-8">Loading details...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl font-bold">{item.title}</h1>
        <p className="text-zinc-500 mt-2">{item.location}</p>
        <p className="mt-4">{item.description || "No description provided."}</p>
        <p className="text-xl font-bold mt-6">${item.price ?? 0}</p>
      </div>

      <form
        onSubmit={handleBooking}
        className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-4"
      >
        <h2 className="text-lg font-semibold">Book Slot</h2>
        <div>
          <label className="block text-sm mb-1">Date</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Start Time</label>
            <input
              type="time"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">End Time</label>
            <input
              type="time"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}