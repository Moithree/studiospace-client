"use client";

import { useParams, useRouter } from "next/navigation";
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

export default function EditStudioPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photo Studio");
  const [hourlyRate, setHourlyRate] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [maxCapacity, setMaxCapacity] = useState("6");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [overview, setOverview] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [loadingStudio, setLoadingStudio] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user?.email) {
      router.replace("/login");
    }
  }, [isPending, session?.user?.email, router]);

  useEffect(() => {
    if (!id) return;
    let active = true;

    fetch(`${API_URL}/api/studios/${id}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data && !data.message) {
          setTitle(data.title || "");
          setCategory(data.category || "Photo Studio");
          setHourlyRate(data.hourlyRate ?? "");
          setSecurityDeposit(data.securityDeposit ?? 0);
          setMaxCapacity(data.maxCapacity ?? 1);
          setLocation(data.location || "");
          setImage(data.image || "");
          setSelectedAmenities(Array.isArray(data.amenities) ? data.amenities : []);
          setOverview(data.overview || "");
          setOwnerName(data.ownerName || "");
          setOwnerEmail(data.ownerEmail || "");
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!active) return;
        setLoadingStudio(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  function toggleAmenity(amenity) {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((item) => item !== amenity) : [...prev, amenity]
    );
  }

  async function handleUpdate(e) {
    e.preventDefault();
    try {
      setSaving(true);

      if (session?.user?.email) {
        await fetch(`${API_URL}/api/jwt`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            email: session.user.email,
            name: session.user.name,
          }),
        });
      }

      const res = await fetch(`${API_URL}/api/studios/${id}`, {
        method: "PATCH",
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
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to update studio.");
        return;
      }

      toast.success("Studio updated successfully!");
      router.push("/my-listings");
    } catch {
      toast.error("Network error while updating studio.");
    } finally {
      setSaving(false);
    }
  }

  if (isPending || loadingStudio) {
    return <div className="max-w-4xl mx-auto px-4 py-12">Loading studio details...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Update Studio Listing</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Modify pricing, amenities, photos, or studio specifications.
          </p>
        </div>

        <form onSubmit={handleUpdate} className="space-y-5">
          {/* Read-only Host Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Host Name (Read-only)</label>
              <input
                type="text"
                readOnly
                value={ownerName || session?.user?.name || "Verified Host"}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800/70 px-3.5 py-2.5 text-sm text-zinc-600 dark:text-zinc-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Host Email (Read-only)</label>
              <input
                type="email"
                readOnly
                value={ownerEmail || session?.user?.email || ""}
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
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Studio Image URL</label>
              <input
                type="url"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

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
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => router.push("/my-listings")}
              className="px-5 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-sm transition"
            >
              {saving ? "Saving Changes..." : "Save Studio Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}