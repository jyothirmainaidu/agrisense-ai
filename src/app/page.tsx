
"use client";

import Link from "next/link";

const sectors = [
  {
    title: "Climate",
    icon: "🌦️",
    description: "Weather, rainfall, humidity, wind, soil moisture and water demand.",
    href: "/climate",
    color: "blue",
    action: "Open Climate",
  },
  {
    title: "Crop Profile",
    icon: "🌱",
    description: "Classification, season, soil, water, manure, fertilizer, weeding and growth.",
    href: "/crop-profile",
    color: "green",
    action: "View Crop Profile",
  },
  {
    title: "Crop Analysis",
    icon: "🔍",
    description: "Upload a crop image and identify possible health problems using AI.",
    href: "/crop-analysis",
    color: "emerald",
    action: "Analyze Crop",
  },
  {
    title: "Smart Advisory",
    icon: "🧠",
    description: "Convert crop and climate information into simple farming actions.",
    href: "/advisory",
    color: "yellow",
    action: "Open Advisory",
  },
  {
    title: "Farmer Records",
    icon: "📋",
    description: "Review previous crop health assessments and saved analysis results.",
    href: "/history",
    color: "purple",
    action: "View History",
  },
];

const colorStyles: Record<
  string,
  {
    border: string;
    bg: string;
    iconBg: string;
    text: string;
    hover: string;
  }
> = {
  blue: {
    border: "border-blue-100",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    text: "text-blue-700",
    hover: "hover:bg-blue-50",
  },
  green: {
    border: "border-green-100",
    bg: "bg-green-50",
    iconBg: "bg-green-100",
    text: "text-green-700",
    hover: "hover:bg-green-50",
  },
  emerald: {
    border: "border-emerald-100",
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    text: "text-emerald-700",
    hover: "hover:bg-emerald-50",
  },
  yellow: {
    border: "border-yellow-100",
    bg: "bg-yellow-50",
    iconBg: "bg-yellow-100",
    text: "text-yellow-700",
    hover: "hover:bg-yellow-50",
  },
  purple: {
    border: "border-purple-100",
    bg: "bg-purple-50",
    iconBg: "bg-purple-100",
    text: "text-purple-700",
    hover: "hover:bg-purple-50",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-white text-gray-900">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">

          <div className="flex min-h-20 items-center justify-between gap-4">

            {/* LOGO */}
            <Link
              href="/"
              className="flex shrink-0 items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-700 text-2xl shadow-sm">
                🌾
              </div>

              <div>
                <h1 className="text-xl font-bold text-green-700 sm:text-2xl">
                  AgriSense AI
                </h1>

                <p className="hidden text-xs text-gray-500 sm:block">
                  Smart Agriculture Assistant
                </p>
              </div>
            </Link>

            {/* DESKTOP MENU */}
            <nav className="hidden items-center gap-1 lg:flex">

              <Link
                href="/"
                className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700"
              >
                🏠 Home
              </Link>

              <Link
                href="/climate"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-700"
              >
                🌦️ Climate
              </Link>

              <Link
                href="/crop-profile"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-green-700"
              >
                🌱 Crop Profile
              </Link>

              <Link
                href="/crop-analysis"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                🔍 Crop Analysis
              </Link>

              <Link
                href="/advisory"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-yellow-50 hover:text-yellow-700"
              >
                🧠 Advisory
              </Link>

              <Link
                href="/history"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-purple-50 hover:text-purple-700"
              >
                📋 History
              </Link>

            </nav>

            {/* AI STATUS */}
            <div className="hidden rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700 sm:block">
              🤖 AI Powered
            </div>

          </div>

          {/* MOBILE MENU */}
          <nav className="flex gap-1 overflow-x-auto pb-3 lg:hidden">

            <Link
              href="/"
              className="whitespace-nowrap rounded-lg bg-green-100 px-3 py-2 text-xs font-semibold text-green-700"
            >
              🏠 Home
            </Link>

            <Link
              href="/climate"
              className="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-blue-50"
            >
              🌦️ Climate
            </Link>

            <Link
              href="/crop-profile"
              className="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-green-50"
            >
              🌱 Profile
            </Link>

            <Link
              href="/crop-analysis"
              className="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50"
            >
              🔍 Analysis
            </Link>

            <Link
              href="/advisory"
              className="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-yellow-50"
            >
              🧠 Advisory
            </Link>

            <Link
              href="/history"
              className="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-purple-50"
            >
              📋 History
            </Link>

          </nav>

        </div>
      </header>

      {/* HERO / DASHBOARD INTRO */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">

        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-green-700">
            🌱 Intelligent Agriculture
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Smart Farming
            <span className="block text-green-700">
              Made Simpler
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600">
            Choose a section below to understand your crop,
            check climate conditions, analyze crop health,
            or get practical farming guidance.
          </p>

        </div>

        {/* DASHBOARD */}
        <div className="mt-12">

          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
              🌾 Farm Dashboard
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              What would you like to do?
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {sectors.map((sector) => {
              const style = colorStyles[sector.color];

              return (
                <Link
                  key={sector.title}
                  href={sector.href}
                  className={`group rounded-3xl border ${style.border} bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg`}
                >

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${style.iconBg} text-3xl`}
                  >
                    {sector.icon}
                  </div>

                  <h3 className="mt-5 text-xl font-bold">
                    {sector.title}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                    {sector.description}
                  </p>

                  <div
                    className={`mt-5 font-semibold ${style.text}`}
                  >
                    {sector.action} →
                  </div>

                </Link>
              );
            })}

            {/* QUICK GUIDE */}
            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
                💡
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Quick Guide
              </h3>

              <div className="mt-4 space-y-3 text-sm text-gray-600">

                <div className="flex gap-3">
                  <span>1️⃣</span>
                  <span>Check local climate</span>
                </div>

                <div className="flex gap-3">
                  <span>2️⃣</span>
                  <span>Open your crop profile</span>
                </div>

                <div className="flex gap-3">
                  <span>3️⃣</span>
                  <span>Analyze crop health</span>
                </div>

                <div className="flex gap-3">
                  <span>4️⃣</span>
                  <span>Follow smart advisory</span>
                </div>

                <div className="flex gap-3">
                  <span>5️⃣</span>
                  <span>Review farmer records</span>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* HOW AGRISENSE WORKS */}
        <section className="mt-14 rounded-3xl border border-green-100 bg-white p-7 shadow-sm sm:p-9">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
              🌾 AgriSense AI
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              One Platform. Complete Farm Support.
            </h2>

            <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-500">
              Each section has a specific purpose, so information stays
              organized instead of appearing on one long page.
            </p>

          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">

            <div className="rounded-2xl bg-blue-50 p-5 text-center">
              <div className="text-3xl">🌦️</div>
              <h3 className="mt-3 font-bold">Climate</h3>
              <p className="mt-1 text-xs text-gray-600">
                Know your conditions
              </p>
            </div>

            <div className="rounded-2xl bg-green-50 p-5 text-center">
              <div className="text-3xl">🌱</div>
              <h3 className="mt-3 font-bold">Crop Profile</h3>
              <p className="mt-1 text-xs text-gray-600">
                Know your crop
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-5 text-center">
              <div className="text-3xl">🔍</div>
              <h3 className="mt-3 font-bold">Crop Analysis</h3>
              <p className="mt-1 text-xs text-gray-600">
                Check crop health
              </p>
            </div>

            <div className="rounded-2xl bg-yellow-50 p-5 text-center">
              <div className="text-3xl">🧠</div>
              <h3 className="mt-3 font-bold">Advisory</h3>
              <p className="mt-1 text-xs text-gray-600">
                Decide what to do
              </p>
            </div>

          </div>

        </section>

      </section>

      {/* FOOTER */}
      <footer className="border-t bg-gray-50 py-7 text-center">

        <p className="font-semibold text-green-700">
          🌾 AgriSense AI
        </p>

        <p className="mt-1 text-xs text-gray-500">
          Smart Agriculture Assistant • © 2026
        </p>

      </footer>

    </main>
  );
}

