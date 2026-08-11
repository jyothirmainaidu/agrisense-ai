
"use client";

import { useEffect, useState } from "react";

type Advisory = {
  priority: string;
  irrigation: string;
  nutrition: string;
  diseaseManagement: string;
  fieldManagement: string;
  weatherAdvice: string;
  nextSteps: string[];
};

type Analysis = {
  crop: string;
  healthStatus: string;
  healthScore: number;
  advisory: Advisory;
};

export default function AdvisoryPage() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("agrisense-analysis");

    if (saved) {
      try {
        setAnalysis(JSON.parse(saved));
      } catch {
        setAnalysis(null);
      }
    }
  }, []);

  if (!analysis) {
    return (
      <main className="min-h-screen bg-yellow-50">
        <header className="border-b bg-white p-5">
          <a href="/" className="font-bold text-green-700">
            🌾 AgriSense AI
          </a>
        </header>

        <section className="mx-auto max-w-3xl px-6 py-20 text-center">
          <div className="text-5xl">🧠</div>

          <h1 className="mt-5 text-3xl font-bold">
            Smart Advisory
          </h1>

          <p className="mt-3 text-gray-600">
            Analyze a crop image first to receive crop-specific advice.
          </p>

          <a
            href="/crop-analysis"
            className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 font-semibold text-white"
          >
            🔍 Analyze Crop
          </a>
        </section>
      </main>
    );
  }

  const a = analysis.advisory;

  return (
    <main className="min-h-screen bg-yellow-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-xl font-bold text-green-700">
            🌾 AgriSense AI
          </a>

          <a
            href="/"
            className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700"
          >
            🏠 Home
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <p className="text-sm font-semibold text-yellow-700">
          🧠 SMART ADVISORY
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          {analysis.crop} Advisory
        </h1>

        <p className="mt-2 text-gray-600">
          Guidance based on the crop identified from your uploaded image.
        </p>

        <div className="mt-8 rounded-3xl border border-yellow-200 bg-white p-7 shadow-sm">
          <p className="text-sm text-gray-500">
            Current Health
          </p>

          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              {analysis.healthStatus}
            </h2>

            <div className="text-right">
              <div className="text-3xl font-bold text-green-700">
                {analysis.healthScore}
              </div>

              <p className="text-xs text-gray-500">
                / 100
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-yellow-50 p-4">
            <p className="text-sm font-semibold text-yellow-800">
              Priority
            </p>

            <p className="mt-1 text-sm">
              {a.priority}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">

          <Advice
            title="💧 Irrigation"
            text={a.irrigation}
          />

          <Advice
            title="🧪 Nutrition"
            text={a.nutrition}
          />

          <Advice
            title="🦠 Disease Management"
            text={a.diseaseManagement}
          />

          <Advice
            title="🌱 Field Management"
            text={a.fieldManagement}
          />

          <Advice
            title="🌦️ Weather Advice"
            text={a.weatherAdvice}
          />

        </div>

        <div className="mt-6 rounded-3xl border bg-white p-7 shadow-sm">
          <h2 className="text-xl font-bold">
            📋 Next Steps
          </h2>

          <ol className="mt-5 space-y-3">
            {(a.nextSteps || []).map((step, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-xl bg-gray-50 p-4 text-sm"
              >
                <span className="font-bold text-green-700">
                  {index + 1}.
                </span>

                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 rounded-2xl border border-yellow-200 bg-yellow-100 p-4 text-xs text-yellow-900">
          ⚠️ AI-generated decision support. Confirm serious disease,
          pesticide and fertilizer decisions with a qualified agricultural
          expert.
        </div>
      </section>

      <footer className="border-t bg-white py-6 text-center text-sm text-gray-500">
        © 2026 AgriSense AI
      </footer>
    </main>
  );
}

function Advice({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="font-bold">{title}</h2>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {text || "Not available"}
      </p>
    </div>
  );
}

