"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORIES = [
  "All",
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
];

function StudiosCatalogContent({ initialCategory }) {
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [studios, setStudios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (search.trim()) params.set("search", search.trim());

    fetch(`${API_URL}/api/studios?${params.toString()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setStudios(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!active) return;
        setStudios([]);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Explore Studios</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Filter creative spaces by production type or search by studio name and location.
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => {
            setLoading(true);
            setSearch(e.target.value);
          }}
          placeholder="Search studio or location..."
          className="w-full md:w-72 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const activeCat = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setLoading(true);
                setCategory(cat);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                activeCat
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "border-zinc-300 dark:border-zinc-700 hover:border-emerald-500"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Studios Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-80 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse"
            />
          ))}
        </div>
      ) : studios.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-12 text-center space-y-4">
          <h2 className="text-lg font-semibold">No matching studios found</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Try clearing your search filter or host your own creative workspace.
          </p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setCategory("All");
                setSearch("");
              }}
              className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm font-medium"
            >
              Reset Filters
            </button>
            <Link
              href="/add-studio"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium"
            >
              Add New Studio
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studios.map((studio) => (
            <div
              key={studio._id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition"
            >
              <div>
                <div className="h-48 w-full overflow-hidden bg-zinc-800">
                  <img
                    src={studio.image}
                    alt={studio.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                      {studio.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold">
                      ★ {studio.rating || "4.9"}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold line-clamp-1">{studio.title}</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                    {studio.location}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 line-clamp-2">
                    {studio.overview}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80">
                <div>
                  <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    ${studio.hourlyRate}
                  </span>
                  <span className="text-xs text-zinc-500"> / hr</span>
                </div>
                <Link
                  href={`/studios/${studio._id}`}
                  className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-emerald-600 hover:bg-zinc-800 dark:hover:bg-emerald-700 text-white text-xs font-semibold transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StudiosWrapper() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  return <StudiosCatalogContent key={initialCategory} initialCategory={initialCategory} />;
}

export default function StudiosPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-10">Loading studios...</div>}>
      <StudiosWrapper />
    </Suspense>
  );
}