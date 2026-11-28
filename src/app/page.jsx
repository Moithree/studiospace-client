"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, CalendarCheck } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function HomePage() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    let active = true;

    fetch(`${API_URL}/products`)
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data)) {
          setFeatured(data.slice(0, 3));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
      {/* Hero Section */}
      <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-8 sm:p-14 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          <Sparkles className="w-3.5 h-3.5" />
          Peer-to-Peer Studio Marketplace
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl mx-auto">
          Find and Book Creative Studios Without Double-Booking Hassles
        </h1>

        <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg">
          Browse photography, podcast, and rehearsal spaces, manage your own listings, and book time slots with instant conflict protection.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/items"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            Explore Listings
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2">
          <CalendarCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="font-semibold text-lg">Conflict-Free Booking</h2>
          <p className="text-sm text-zinc-500">
            Overlapping time slots on confirmed bookings are automatically blocked with clear feedback.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2">
          <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="font-semibold text-lg">Session & JWT Cookie Sync</h2>
          <p className="text-sm text-zinc-500">
            Secured authentication flow syncing session state with HTTP-only backend cookies.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2">
          <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="font-semibold text-lg">Full CRUD Management</h2>
          <p className="text-sm text-zinc-500">
            Create, search, update prices, and remove studio listings seamlessly from your dashboard.
          </p>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured Spaces</h2>
          <Link href="/items" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
            View all →
          </Link>
        </div>

        {featured.length === 0 ? (
          <p className="text-sm text-zinc-500">
            No items yet. Head over to{" "}
            <Link href="/dashboard" className="underline text-blue-600 dark:text-blue-400">
              Manage Items
            </Link>{" "}
            to add your first studio.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((item) => (
              <div
                key={item._id}
                className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-zinc-500 mt-1">{item.location || "Flexible Location"}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                  <span className="font-bold">${item.price ?? 0}</span>
                  <Link
                    href={`/items/${item._id}`}
                    className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}