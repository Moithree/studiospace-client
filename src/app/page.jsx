"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const HERO_SLIDES = [
  {
    title: "Shoot, Record & Create in Verified Studios",
    subtitle:
      "Book photography cyc walls, cinema sound stages, podcast lounges, and music suites by the hour.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Turn Your Creative Space Into Steady Income",
    subtitle:
      "List your studio with transparent hourly rates, security deposits, and double-booking protection.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd3113ff6d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Acoustic-Ready Podcast & Music Rooms",
    subtitle:
      "Walk into treated rooms with reliable gear, clear time slots, and instant booking status tracking.",
    image:
      "https://images.unsplash.com/photo-1519892300165-2349e0e78993?auto=format&fit=crop&w=1400&q=80",
  },
];

const CATEGORIES = [
  {
    name: "Photo Studio",
    label: "Photo Studios",
    desc: "Cyc walls, strobes, backdrops & daylight control.",
    image:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Film Stage",
    label: "Sound Stages",
    desc: "Spacious production floors for film & commercial shoots.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Podcast Lounge",
    label: "Podcast Rooms",
    desc: "Broadcast mics, mixers & sound-treated seating.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Music Suite",
    label: "Music Suites",
    desc: "Vocal booths, studio monitors & mixing consoles.",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Workshop",
    label: "Art Workshops",
    desc: "Bright worktables & creative spaces for makers and teams.",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Discover Spaces",
    desc: "Browse verified photography, film, podcast, and music spaces by category or location.",
  },
  {
    step: "02",
    title: "Select Shoot Hours",
    desc: "Pick your preferred date, start/end time, and see transparent hourly pricing upfront.",
  },
  {
    step: "03",
    title: "Book Instantly",
    desc: "Reserve your slot with conflict protection and track status from Pending to Confirmed.",
  },
  {
    step: "04",
    title: "Create & Produce",
    desc: "Arrive on schedule, use the studio amenities, and bring your creative vision to life.",
  },
];

const GUARANTEES = [
  {
    title: "Double-Booking Protection",
    desc: "Time-overlap checks prevent conflicting confirmed reservations on the same studio slot.",
  },
  {
    title: "Verified Host Profiles",
    desc: "Clear studio specs, capacity limits, and security deposit terms before you book.",
  },
  {
    title: "Equipment & Space Clarity",
    desc: "Transparent amenity lists and studio rules so creators know what is included.",
  },
  {
    title: "24/7 Creator Support",
    desc: "Dedicated help for schedule questions, listing updates, and booking management.",
  },
];

export default function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [featuredStudios, setFeaturedStudios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/studios?limit=6`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setFeaturedStudios(Array.isArray(data) ? data.slice(0, 6) : []);
      })
      .catch(() => {
        if (!active) return;
        setFeaturedStudios([]);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <div className="space-y-20 pb-12">
      {/* 1. Hero Slider (3 Slides) */}
      <section className="relative h-[460px] md:h-[540px] w-full overflow-hidden bg-zinc-900">
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="w-full h-full object-cover opacity-65 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 flex flex-col justify-center">
          <div className="max-w-2xl space-y-5">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Peer-to-Peer Creative Marketplace
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
              {currentSlide.title}
            </h1>
            <p className="text-zinc-200 text-base sm:text-lg">{currentSlide.subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/studios"
                className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
              >
                Explore Studios
              </Link>
              <Link
                href="/add-studio"
                className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition"
              >
                Host Your Space
              </Link>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
            }
            className="px-3 py-1 rounded bg-zinc-950/70 text-white text-xs border border-zinc-700 hover:bg-zinc-900"
          >
            Prev
          </button>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  slideIndex === idx ? "w-7 bg-emerald-500" : "w-2.5 bg-zinc-400/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="px-3 py-1 rounded bg-zinc-950/70 text-white text-xs border border-zinc-700 hover:bg-zinc-900"
          >
            Next
          </button>
        </div>
      </section>

      {/* 2. Featured Studios (.limit(6)) */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Featured Studios</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Handpicked creative workspaces ready for your next shoot or session.
            </p>
          </div>
          <Link
            href="/studios"
            className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            View All Studios →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse"
              />
            ))}
          </div>
        ) : featuredStudios.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-10 text-center space-y-3">
            <p className="font-medium">No studio listings available yet.</p>
            <Link
              href="/add-studio"
              className="inline-block px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium"
            >
              Add First Studio
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredStudios.map((studio) => (
              <div
                key={studio._id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition"
              >
                <div>
                  <div className="h-48 w-full overflow-hidden bg-zinc-800">
                    <img
                      src={studio.image}
                      alt={studio.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                        {studio.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold">
                        ★ {studio.rating || "4.9"}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold line-clamp-1">{studio.title}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                      {studio.location}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80">
                  <div>
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      ${studio.hourlyRate}
                    </span>
                    <span className="text-xs text-zinc-500"> / hr</span>
                  </div>
                  <Link
                    href={`/studios/${studio._id}`}
                    className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-emerald-600 hover:bg-zinc-800 dark:hover:bg-emerald-700 text-white text-xs font-semibold transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Browse by Studio Categories */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Browse by Studio Categories</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Jump straight into spaces tailored to your production format.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/studios?category=${encodeURIComponent(cat.name)}`}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden hover:border-emerald-500 transition flex flex-col"
            >
              <div className="h-32 w-full overflow-hidden bg-zinc-800">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                <h3 className="font-bold text-sm">{cat.label}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Extra Section 1: How Booking Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">How Booking Works</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            From finding a studio to wrapping your session in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-2"
            >
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                STEP {item.step}
              </span>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Extra Section 2: Host Guarantee & Creator Support */}
      <section id="about-us" className="max-w-7xl mx-auto px-4 space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Host Guarantee & Creator Support</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Built for reliable scheduling, clear expectations, and peace of mind on every booking.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUARANTEES.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-2"
            >
              <h3 className="font-bold text-base text-emerald-600 dark:text-emerald-400">
                {g.title}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{g.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}