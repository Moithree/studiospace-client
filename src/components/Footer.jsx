import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} StudioSpace. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-200">
            Home
          </Link>
          <Link href="/items" className="hover:text-zinc-900 dark:hover:text-zinc-200">
            Listings
          </Link>
          <Link href="/dashboard" className="hover:text-zinc-900 dark:hover:text-zinc-200">
            Manage Items
          </Link>
        </div>
      </div>
    </footer>
  );
}