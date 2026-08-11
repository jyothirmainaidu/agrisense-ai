
"use client";

import { useEffect, useState } from "react";

type CropProfile = {
  classificationByUse: string;
  classificationBySeason: string;
  bestGrowingSeason: string;
  suitableClimate: string;
  suitableSoil: string;
  waterRequirement: string;
  wateringFrequency: string;
  weedingRequired: string;
  weedingGuidance: string[];
  organicManure: string;
  fertilizerGuidance: string[];
  healthierGrowthTips: string[];
  cropPrevention: string[];
  harvestingGuidance: string;
};

type Analysis = {
  crop: string;
  cropProfile: CropProfile;
};

export default function CropProfilePage() {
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
      <main className="min-h-screen bg-green-50">
        <header className="border-b bg-white p-5">
          <a href="/" className="font-bold text-green-700">
            🌾 AgriSense AI
          </a>
        </header>

        <section className="mx-auto max-w-3xl px-6 py-20 text-center">
          <div className="text-5xl">🌱</div>

          <h1 className="mt-5 text-3xl font-bold">
            Crop Profile
          </h1>

          <p className="mt-3 text-gray-600">
            Analyze a crop image first to generate its crop-specific profile.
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

  const p = analysis.cropProfile;

  return (
    <main className="min-h-screen bg-green-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-xl font-bold text-green-700">
            🌾 AgriSense AI
          </a>

          <a
            href="/crop-analysis"
            className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700"
          >
            🔍 Crop Analysis
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <div>
          <p className="text-sm font-semibold text-green-700">
            🌾 CROP KNOWLEDGE
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            {analysis.crop} Profile
          </h1>

          <p className="mt-2 text-gray-600">
            Crop information generated from your analyzed image.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">

          <Info
            title="🌾 Classification by Use"
            value={p.classificationByUse}
          />

          <Info
            title="📅 Classification by Season"
            value={p.classificationBySeason}
          />

          <Info
            title="🌱 Best Growing Season"
            value={p.bestGrowingSeason}
          />

          <Info
            title="🌡️ Suitable Climate"
            value={p.suitableClimate}
          />

          <Info
            title="🪨 Suitable Soil"
            value={p.suitableSoil}
          />

          <Info
            title="💧 Water Requirement"
            value={p.waterRequirement}
          />

          <Info
            title="🚿 Watering Frequency"
            value={p.wateringFrequency}
          />

          <Info
            title="🌿 Weeding Required?"
            value={p.weedingRequired}
          />

        </div>

        <div className="mt-6 space-y-6">

          <ListCard
            title="🌿 Weeding Guidance"
            items={p.weedingGuidance}
          />

          <Info
            title="🪴 Organic Manure"
            value={p.organicManure}
          />

          <ListCard
            title="🧪 Fertilizer Guidance"
            items={p.fertilizerGuidance}
          />

          <ListCard
            title="🌱 Healthier Growth Tips"
            items={p.healthierGrowthTips}
          />

          <ListCard
            title="🛡️ Crop Prevention"
            items={p.cropPrevention}
          />

          <Info
            title="🌾 Harvesting Guidance"
            value={p.harvestingGuidance}
          />

        </div>

        <div className="mt-8 rounded-2xl border border-yellow-200 bg-yellow-50 p-5 text-xs text-yellow-800">
          💡 General crop guidance. Adjust irrigation, fertilizer, manure and
          crop-protection practices according to soil testing, local climate,
          variety and agricultural expert advice.
        </div>
      </section>

      <footer className="border-t bg-white py-6 text-center text-sm text-gray-500">
        © 2026 AgriSense AI
      </footer>
    </main>
  );
}

function Info({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-gray-500">
        {title}
      </p>

      <p className="mt-2 text-sm leading-6 font-medium">
        {value || "Not available"}
      </p>
    </div>
  );
}

function ListCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="font-bold">{title}</h2>

      <ul className="mt-4 space-y-3 text-sm">
        {(items || []).map((item, index) => (
          <li key={index} className="flex gap-3">
            <span className="text-green-700">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

