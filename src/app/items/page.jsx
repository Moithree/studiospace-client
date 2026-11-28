"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      const res = await fetch(`${API_URL}/products?search=${encodeURIComponent(search)}`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
      setLoading(false);
    };
    fetchItems();
  }, [search]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">All Listings</h1>
        <input
          type="text"
          placeholder="Search by title or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent w-full sm:w-72"
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-zinc-500">No items found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {item.category || "General"}
                </span>
                <h2 className="text-lg font-semibold mt-1">{item.title}</h2>
                <p className="text-sm text-zinc-500 mt-1">{item.location}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <span className="font-bold">${item.price ?? 0}</span>
                <Link
                  href={`/items/${item._id}`}
                  className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}