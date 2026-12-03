"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [myStudios, setMyStudios] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !session?.user?.email) {
      router.replace("/login");
    }
  }, [isPending, session?.user?.email, router]);

  useEffect(() => {
    if (!session?.user?.email) return;
    let active = true;

    async function loadDashboardData() {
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

        const [studiosRes, bookingsRes] = await Promise.all([
          fetch(`${API_URL}/api/studios/my-listings`, {
            credentials: "include",
            cache: "no-store",
          }),
          fetch(`${API_URL}/api/bookings`, {
            credentials: "include",
            cache: "no-store",
          }),
        ]);

        const studiosData = studiosRes.ok ? await studiosRes.json() : [];
        const bookingsData = bookingsRes.ok ? await bookingsRes.json() : [];

        if (!active) return;
        setMyStudios(Array.isArray(studiosData) ? studiosData : []);
        setMyBookings(Array.isArray(bookingsData) ? bookingsData : []);
      } catch {
        if (!active) return;
        toast.error("Could not load dashboard summary.");
      } finally {
        if (!active) return;
        setLoading(false);
      }
    }

    loadDashboardData();
    return () => {
      active = false;
    };
  }, [session?.user?.email, session?.user?.name]);

  if (isPending || !session?.user?.email) {
    return <div className="max-w-7xl mx-auto px-4 py-12">Loading dashboard...</div>;
  }

  const pendingBookings = myBookings.filter((b) => b.status === "Pending").length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">StudioSpace Dashboard</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Welcome back, {session.user.name || "Creator"} ({session.user.email})
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/add-studio"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
          >
            + Add New Studio
          </Link>
          <Link
            href="/my-listings"
            className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-semibold"
          >
            My Studio Listings
          </Link>
          <Link
            href="/my-bookings"
            className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-semibold"
          >
            My Bookings
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <p className="text-xs text-zinc-500">My Studio Listings</p>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            {loading ? "..." : myStudios.length}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <p className="text-xs text-zinc-500">Total Bookings</p>
          <p className="text-3xl font-bold mt-1">{loading ? "..." : myBookings.length}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <p className="text-xs text-zinc-500">Pending Bookings</p>
          <p className="text-3xl font-bold text-amber-500 mt-1">
            {loading ? "..." : pendingBookings}
          </p>
        </div>
      </div>

      {/* Recent Studios */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Your Listed Studios</h2>
          <Link
            href="/my-listings"
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Manage All →
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-zinc-500">Loading your studios...</p>
        ) : myStudios.length === 0 ? (
          <div className="py-6 text-sm text-zinc-500">
            No studios created yet. Click{" "}
            <Link href="/add-studio" className="text-emerald-500 underline">
              Add New Studio
            </Link>{" "}
            to publish your first space.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myStudios.slice(0, 3).map((studio) => (
              <div
                key={studio._id}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {studio.category}
                  </span>
                  <span className="font-bold">${studio.hourlyRate}/hr</span>
                </div>
                <h3 className="font-bold truncate">{studio.title}</h3>
                <p className="text-xs text-zinc-500 truncate">{studio.location}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}