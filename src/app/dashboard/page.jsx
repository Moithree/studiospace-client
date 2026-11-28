"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function DashboardPage() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");

  const fetchAllItems = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load items");
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetch(`${API_URL}/products`)
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setItems(Array.isArray(data) ? data : []);
        }
      })
      .catch(() => {
        if (active) {
          toast.error("Failed to load items");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/product`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price: Number(price), location }),
    });
    if (res.ok) {
      toast.success("Item added!");
      setTitle("");
      setPrice("");
      setLocation("");
      fetchAllItems();
    } else {
      toast.error("Failed to add item");
    }
  };

  const handlePriceUpdate = async (id, currentPrice) => {
    const nextPrice = currentPrice + 10;
    const res = await fetch(`${API_URL}/product/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: nextPrice }),
    });
    if (res.ok) {
      toast.success("Price updated!");
      fetchAllItems();
    }
  };

  const handleDelete = async (id) => {
    const res = await fetch(`${API_URL}/product/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Item deleted!");
      fetchAllItems();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      <form
        onSubmit={handleAdd}
        className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-4 gap-4"
      >
        <input
          type="text"
          placeholder="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent"
        />
        <input
          type="number"
          placeholder="Price"
          required
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent"
        />
        <input
          type="text"
          placeholder="Location"
          required
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
        >
          + Add Item
        </button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item._id}
            className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-zinc-500">
                {item.location} • ${item.price ?? 0}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePriceUpdate(item._id, Number(item.price || 0))}
                className="px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm"
              >
                +$10 Price
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}