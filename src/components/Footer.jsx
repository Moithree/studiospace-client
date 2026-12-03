"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email) return;
    toast.success("Subscribed to StudioSpace creator updates!");
    setEmail("");
  }

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <Link href="/" className="font-bold text-xl text-emerald-500">
            StudioSpace
          </Link>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Peer-to-peer creative workspace and production studio marketplace connecting filmmakers, photographers, podcasters, and musicians with verified studios.
          </p>
          {/* Social Icons including New X Logo */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="p-2 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-emerald-500 transition"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-zinc-900 dark:text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-emerald-500">Home</Link></li>
            <li><Link href="/studios" className="hover:text-emerald-500">Explore Studios</Link></li>
            <li><Link href="/add-studio" className="hover:text-emerald-500">Host Your Space</Link></li>
            <li><Link href="/my-bookings" className="hover:text-emerald-500">My Bookings</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-zinc-900 dark:text-white">Studio Categories</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/studios?category=Photo+Studio" className="hover:text-emerald-500">Photo Studios</Link></li>
            <li><Link href="/studios?category=Film+Stage" className="hover:text-emerald-500">Sound Stages</Link></li>
            <li><Link href="/studios?category=Podcast+Lounge" className="hover:text-emerald-500">Podcast Rooms</Link></li>
            <li><Link href="/studios?category=Music+Suite" className="hover:text-emerald-500">Music Suites</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-zinc-900 dark:text-white">Creator Newsletter</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
            Get notified about new production spaces and seasonal studio discounts.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@studio.com"
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shrink-0"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-zinc-200 dark:border-zinc-800 py-4 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} StudioSpace Inc. All rights reserved. • Terms & Privacy Policy
      </div>
    </footer>
  );
}