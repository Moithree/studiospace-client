import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-4xl font-bold mb-4">
        404
      </div>
      <h1 className="text-3xl font-bold mb-2">Studio Stage Not Found</h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mb-6">
        The creative space or production page you are looking for has wrapped up or moved to a new location.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
      >
        Return to Home
      </Link>
    </div>
  );
}