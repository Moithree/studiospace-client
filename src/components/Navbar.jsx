"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const publicLinks = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#about-us", label: "About Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : true;
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    if (!session?.user?.email) return;
    fetch(`${API_URL}/api/jwt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        email: session.user.email,
        name: session.user.name,
      }),
    }).catch(() => {});
  }, [session?.user?.email, session?.user?.name]);

  function toggleTheme() {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  }

 async function handleLogout() {
    try {
      await fetch(`${API_URL}/api/logout`, {
        method: "POST",
        credentials: "include",
      }).catch(() => {}); // সার্ভার রেসপন্স না করলেও যেন নিচের signOut না আটকায়

      await authClient.signOut();
      toast.success("Logged out successfully");
      setMenuOpen(false);
      router.push("/login");
    } catch {
      toast.error("Failed to logout");
    }
  }
  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
          <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
              <line x1="9.69" y1="8" x2="21.17" y2="8" />
              <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
              <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
              <line x1="14.31" y1="16" x2="2.83" y2="16" />
              <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
            </svg>
          </span>
          <span>StudioSpace</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {publicLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                    : "text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="px-2.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition"
              >
                Register
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 p-1 pr-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <img
                  src={
                    user.image ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  }
                  alt={user.name || "User"}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm font-medium hidden sm:inline max-w-[110px] truncate">
                  {user.name || "Creator"}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-lg py-2 z-50 text-sm">
                  <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-800">
                    <p className="font-semibold truncate">{user.name}</p>
                    <p className="text-xs text-zinc-500 truncate">{user.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/add-studio"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    Add New Studio
                  </Link>
                  <Link
                    href="/my-listings"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    My Studio Listings
                  </Link>
                  <Link
                    href="/my-bookings"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    My Bookings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}