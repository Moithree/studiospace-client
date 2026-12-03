"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function MyListingsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user?.email) {
      router.replace("/login");
    }
  }, [isPending, session?.user?.email, router]);

  useEffect(() => {
    if (!session?.user?.email) return;
    let active = true;

    async function loadMyStudios() {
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

        const res = await fetch(`${API_URL}/api/studios/my-listings`, {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json();
        if (!active) return;
        setListings(Array.isArray(data) ? data : []);
      } catch {
        if (!active) return;
        setListings([]);
      } finally {
        if (!active) return;
        setLoading(false);
      }
    }

    loadMyStudios();
    return () => {
      active = false;
    };
  }, [session?.user?.email, session?.user?.name]);

  async function confirmDelete() {
    if (!deleteTarget?._id) return;
    try {
      setDeleting(true);
      const res = await fetch(`${API_URL}/api/studios/${deleteTarget._id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to delete studio.");
        return;
      }
      setListings((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      toast.success("Studio deleted from database.");
      setDeleteTarget(null);
    } catch {
      toast.error("Error deleting studio.");
    } finally {
      setDeleting(false);
    }
  }

  if (isPending || !session?.user?.email) {
    return <div className="max-w-6xl mx-auto px-4 py-12">Loading your account...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Studio Listings</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage, update, or remove creative spaces owned by {session.user.email}.
          </p>
        </div>
        <Link
          href="/add-studio"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold w-fit"
        >
          + Add New Studio
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-zinc-200 dark:bg-zinc-900 animate-pulse"
            />
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-12 text-center space-y-4">
          <h2 className="text-lg font-semibold">You haven&apos;t listed any studios yet</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Create your first studio listing to start receiving booking requests.
          </p>
          <Link
            href="/add-studio"
            className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
          >
            Add New Studio
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((studio) => (
            <div
              key={studio._id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={studio.image}
                  alt={studio.title}
                  className="w-24 h-20 rounded-xl object-cover shrink-0 bg-zinc-800"
                />
                <div className="space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    {studio.category}
                  </span>
                  <h2 className="font-bold text-lg">{studio.title}</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {studio.location} • ${studio.hourlyRate}/hr • Capacity: {studio.maxCapacity || 1}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-end sm:self-center">
                <Link
                  href={`/studios/edit/${studio._id}`}
                  className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold"
                >
                  Update
                </Link>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(studio)}
                  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h2 className="text-lg font-bold">Delete Studio Listing?</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Are you sure you want to permanently remove{" "}
              <span className="font-semibold text-zinc-900 dark:text-white">
                {deleteTarget.title}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}