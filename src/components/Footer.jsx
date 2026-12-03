import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-base font-bold text-emerald-600 dark:text-emerald-400 mb-2">
            SocialEvents
          </h3>
          <p className="leading-relaxed">
            A community-driven social development platform connecting volunteers
            with local cleanup, plantation, donation, and educational initiatives.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            Quick Links
          </h4>
          <ul className="space-y-1.5">
            <li>
              <Link href="/" className="hover:text-emerald-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/events/upcoming"
                className="hover:text-emerald-600 transition"
              >
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link
                href="/events/create"
                className="hover:text-emerald-600 transition"
              >
                Create Event
              </Link>
            </li>
            <li>
              <Link
                href="/events/joined"
                className="hover:text-emerald-600 transition"
              >
                Joined Events
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            Community Impact
          </h4>
          <p className="leading-relaxed">
            Organize verified future events, collaborate with neighbors, and
            track your volunteer participation transparently.
          </p>
        </div>
      </div>

      <div className="border-t border-zinc-200 dark:border-zinc-800 py-4 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} SocialEvents Platform. All rights reserved.
      </div>
    </footer>
  );
}