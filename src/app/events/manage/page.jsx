"use client";

import { useCallback, useEffect, useState } from "react";
import PrivateRoute from "@/components/PrivateRoute";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function ManageEventsContent() {
  const { data: session } = authClient.useSession();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    eventType: "Cleanup",
    date: "",
    location: "",
    thumbnail: "",
    description: "",
  });

 const userEmail = session?.user?.email;
  const userName = session?.user?.name;

  async function reloadMyEvents() {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/my-events`, {
        credentials: "include",
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to load your events.");
      }
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err.message || "Failed to load your events.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function initLoad() {
      try {
        if (userEmail) {
          await fetch(`${API_URL}/api/jwt`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email: userEmail, name: userName }),
          });
        }

        const res = await fetch(`${API_URL}/api/my-events`, {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load your events.");
        }

        if (active) {
          setEvents(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          toast.error(err.message || "Failed to load your events.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    initLoad();
    return () => {
      active = false;
    };
  }, [userEmail, userName]);
  function startEdit(ev) {
    setEditingEvent(ev._id);
    setEditForm({
      title: ev.title || "",
      eventType: ev.eventType || "Cleanup",
      date: ev.date || "",
      location: ev.location || "",
      thumbnail: ev.thumbnail || "",
      description: ev.description || "",
    });
  }

  async function handleUpdate(e, id) {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/events/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(editForm),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to update event.");
      }

      toast.success("Event updated successfully!");
      setEditingEvent(null);
      await fetchMyEvents();
    } catch (err) {
      toast.error(err.message || "Failed to update event.");
    }
  }

  async function handleDelete(id) {
    try {
      const res = await fetch(`${API_URL}/api/events/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete event.");
      }

      toast.success("Event deleted!");
      setEvents((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      toast.error(err.message || "Failed to delete event.");
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Manage My Events</h1>
        <p className="text-sm text-slate-400">
          Update event details or remove events you have organized.
        </p>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading your events...</p>
      ) : events.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
          You haven&apos;t created any events yet.
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((ev) => (
            <div
              key={ev._id}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4"
            >
              {editingEvent === ev._id ? (
                <form
                  onSubmit={(e) => handleUpdate(e, ev._id)}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3"
                >
                  <input
                    type="text"
                    required
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm({ ...editForm, title: e.target.value })
                    }
                    className="p-2.5 rounded bg-slate-950 border border-slate-700 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm({ ...editForm, location: e.target.value })
                    }
                    className="p-2.5 rounded bg-slate-950 border border-slate-700 text-sm"
                  />
                  <input
                    type="date"
                    required
                    value={editForm.date}
                    onChange={(e) =>
                      setEditForm({ ...editForm, date: e.target.value })
                    }
                    className="p-2.5 rounded bg-slate-950 border border-slate-700 text-sm"
                  />
                  <input
                    type="url"
                    required
                    value={editForm.thumbnail}
                    onChange={(e) =>
                      setEditForm({ ...editForm, thumbnail: e.target.value })
                    }
                    className="p-2.5 rounded bg-slate-950 border border-slate-700 text-sm"
                  />
                  <textarea
                    rows={3}
                    required
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm({ ...editForm, description: e.target.value })
                    }
                    className="md:col-span-2 p-2.5 rounded bg-slate-950 border border-slate-700 text-sm"
                  />
                  <div className="md:col-span-2 flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-sm font-medium"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingEvent(null)}
                      className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-lg font-semibold">{ev.title}</h2>
                    <p className="text-xs text-slate-400">
                      {ev.eventType} • {ev.location} • {ev.date}
                    </p>
                    <p className="text-sm text-slate-300">{ev.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEdit(ev)}
                      className="px-3.5 py-1.5 rounded bg-blue-600 hover:bg-blue-700 text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ev._id)}
                      className="px-3.5 py-1.5 rounded bg-red-600 hover:bg-red-700 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ManageEventsPage() {
  return (
    <PrivateRoute>
      <ManageEventsContent />
    </PrivateRoute>
  );
}