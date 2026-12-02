"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

export default function JoinButton({ eventId }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [loading, setLoading] = useState(false);

  async function handleJoin() {
    if (!session) {
      toast.error("Please login to join this event");
      router.push("/login");
      return;
    }
    setLoading(true);
    try {
      await apiFetch(`/api/events/${eventId}/join`, { method: "POST" });
      toast.success("You joined this event!");
      router.push("/events/joined");
    } catch (err) {
      toast.error(err.message); // "You already joined" ekhane dekhabe
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleJoin}
      disabled={loading || isPending}
      className="mt-8 w-full rounded-lg bg-blue-600 py-3 font-medium text-white disabled:opacity-60"
    >
      {loading ? "Joining..." : "Join Event"}
    </button>
  );
}