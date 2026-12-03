"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORIES = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
];

const AMENITY_OPTIONS = [
  "Cyclorama Wall",
  "Strobe & LED Lighting",
  "Soundproofing / Acoustic Panels",
  "Broadcast Mics & Mixer",
  "High-Speed Wi-Fi",
  "Makeup & Dressing Room",
  "Parking Space",
  "Equipment Rental",
];

export default function AddStudioPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photo Studio");
  const [hourlyRate, setHourlyRate] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [maxCapacity, setMaxCapacity] = useState("6");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([
    "High-Speed Wi-Fi",
    "Strobe & LED Lighting",
  ]);
  const [overview, setOverview] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user?.email) {
      router.replace("/login");
    }
  }, [isPending, session?.user?.email, router]);

  function toggleAmenity(amenity) {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((item) => item !== amenity) : [...prev, amenity]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!session?.user?.email) return;

    try {
      setSubmitting(true);

      await fetch(`${API_URL}/api/jwt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: session.user.email,
          name: session.user.name,
        }),
      });

      const res = await fetch(`${API_URL}/api/studios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          title,
          category,
          hourlyRate: Number(hourlyRate),
          securityDeposit: Number(securityDeposit || 0),
          maxCapacity: Number(maxCapacity || 1),
          location,
          image,
          amenities: selectedAmenities,
          overview,
          ownerName: session.user.name || "Verified Host",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to add studio.");
        return;
      }

      toast.success("Studio listing published!");
      router.push("/my-listings");
    } catch {
      toast.error("Network error while creating studio.");
    } finally {
      setSubmitting(false);
    }
  }

  if (isPending || !session?.user?.email) {
    return <div className="max-w-4xl mx-auto px-4 py-12">Checking authentication...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Add New Studio</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            List your creative workspace with clear hourly rates, deposit terms, and amenities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Read-only Host Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Host Name (Read-only)</label>
              <input
                type="text"
                readOnly
                value={session.user.name || "Creator"}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800/70 px-3.5 py-2.5 text-sm text-zinc-600 dark:text-zinc-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Host Email (Read-only)</label>
              <input
                type="email"
                readOnly
                value={session.user.email}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800/70 px-3.5 py-2.5 text-sm text-zinc-600 dark:text-zinc-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Studio Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Daylight Cyclorama Photo Loft"
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Hourly Rate ($)</label>
              <input
                type="number"
                min="1"
                required
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
                placeholder="45"
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Security Deposit ($)</label>
              <input
                type="number"
                min="0"
                value={securityDeposit}
                onChange={(e) => setSecurityDeposit(e.target.value)}
                placeholder="100"
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Max Capacity</label>
              <input
                type="number"
                min="1"
                required
                value={maxCapacity}
                onChange={(e) => setMaxCapacity(e.target.value)}
                placeholder="6"
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Location / Address</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Banani, Dhaka"
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                Studio Image URL (ImgBB / PostImage / Unsplash)
              </label>
              <input
                type="url"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://i.ibb.co/..."
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          {/* Amenities Checkboxes */}
          <div>
            <label className="block text-xs font-medium mb-2">Amenities</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {AMENITY_OPTIONS.map((item) => {
                const checked = selectedAmenities.includes(item);
                return (
                  <label
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-sm cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAmenity(item)}
                      className="accent-emerald-600"
                    />
                    <span>{item}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Detailed Overview</label>
            <textarea
              rows={4}
              required
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              placeholder="Describe lighting setup, acoustics, floor space, power outlets, and ideal use cases..."
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-sm transition"
          >
            {submitting ? "Publishing Studio..." : "Publish Studio Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}