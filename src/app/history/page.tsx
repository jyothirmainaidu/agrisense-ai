"use client";

import { useEffect, useState } from "react";

type HistoryItem = {
  crop: string;
  healthStatus: string;
  problem: string;
  confidence: string;
  imageName?: string;
  analyzedAt?: string;
};

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const saved = localStorage.getItem(
      "agrisense-analysis-history"
    );

    if (!saved) {
      setHistory([]);
      return;
    }

    try {
      setHistory(JSON.parse(saved));
    } catch {
      setHistory([]);
    }
  };

  const clearHistory = () => {
    localStorage.removeItem(
      "agrisense-analysis-history"
    );

    setHistory([]);
  };

  return (
    <main className="min-h-screen bg-green-50 text-gray-900">

      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="/" className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-700 text-2xl">
              🌾
            </div>

            <div>
              <h1 className="text-xl font-bold text-green-700">
                AgriSense AI
              </h1>

              <p className="text-xs text-gray-500">
                Smart Agriculture Assistant
              </p>
            </div>

          </a>

          <a
            href="/"
            className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700"
          >
            🏠 Home
          </a>

        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-12">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>

            <div className="mb-4 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              📋 Farmer Records
            </div>

            <h2 className="text-4xl font-bold">
              Analysis History
            </h2>

            <p className="mt-3 text-gray-600">
              Previous crop health assessments.
            </p>

          </div>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              🗑️ Clear History
            </button>
          )}

        </div>

        {history.length === 0 ? (
          <div className="mt-10 rounded-3xl border bg-white p-10 text-center shadow-sm">

            <div className="text-6xl">
              📋
            </div>

            <h3 className="mt-5 text-xl font-bold">
              No Analysis Records
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Your crop analyses will appear here after you
              analyze images.
            </p>

            <a
              href="/crop-analysis"
              className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 font-semibold text-white"
            >
              Analyze a Crop →
            </a>

          </div>
        ) : (
          <div className="mt-10 space-y-5">

            {history.map((item, index) => (

              <div
                key={`${item.analyzedAt}-${index}`}
                className="rounded-3xl border bg-white p-6 shadow-sm"
              >

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
                      Crop Analysis
                    </p>

                    <h3 className="mt-1 text-2xl font-bold">
                      {item.crop}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.problem}
                    </p>

                  </div>

                  <div className="text-left sm:text-right">

                    <div className="inline-block rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-700">
                      {item.healthStatus}
                    </div>

                    <p className="mt-2 text-sm text-gray-500">
                      {item.analyzedAt
                        ? new Date(
                            item.analyzedAt
                          ).toLocaleString()
                        : "Date unavailable"}
                    </p>

                  </div>

                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">
                      Problem
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {item.problem}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">
                      Confidence
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {item.confidence}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">
                      Image
                    </p>

                    <p className="mt-1 truncate text-sm font-semibold">
                      {item.imageName || "Crop image"}
                    </p>
                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </section>

      <footer className="border-t bg-gray-50 py-6 text-center text-sm text-gray-500">
        © 2026 AgriSense AI — Smart Agriculture Assistant
      </footer>

    </main>
  );
}