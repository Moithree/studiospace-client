"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

function validatePassword(pwd) {
  if (pwd.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  if (!/[A-Z]/.test(pwd)) {
    return "Password must include at least one uppercase letter.";
  }
  if (!/[a-z]/.test(pwd)) {
    return "Password must include at least one lowercase letter.";
  }
  return "";
}

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();
    setErrorMsg("");

    const pwdError = validatePassword(password);
    if (pwdError) {
      setErrorMsg(pwdError);
      toast.error(pwdError);
      return;
    }

    try {
      setLoading(true);
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image: photoUrl || undefined,
      });

      if (error) {
        const msg = error.message || "Registration failed. Please try again.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      toast.success("Account created successfully! Please log in.");
      router.push("/login");
    } catch {
      setErrorMsg("Unable to complete registration right now.");
      toast.error("Unable to complete registration right now.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleRegister() {
    setErrorMsg("");
    try {
      setLoading(true);
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      setErrorMsg("Google authentication failed.");
      toast.error("Google authentication failed.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold">Create StudioSpace Account</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Join as a creator or studio host with verified workspace access.
          </p>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-500 font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-medium mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Photo URL</label>
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://i.ibb.co/your-photo.jpg"
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 chars, 1 uppercase & 1 lowercase"
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm"
            />
            <p className="text-[11px] text-zinc-500 mt-1">
              Must contain 1 uppercase letter, 1 lowercase letter, and at least 6 characters.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-sm transition"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="relative flex items-center justify-center text-xs text-zinc-400">
          <span className="border-t border-zinc-200 dark:border-zinc-800 w-full" />
          <span className="px-3 shrink-0">OR</span>
          <span className="border-t border-zinc-200 dark:border-zinc-800 w-full" />
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleRegister}
          className="w-full py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium text-sm transition"
        >
          Continue with Google
        </button>

        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}