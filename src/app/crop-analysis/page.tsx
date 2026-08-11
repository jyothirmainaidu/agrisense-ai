
"use client";

import { useState } from "react";

type Analysis = {
  crop: string;
  healthStatus: string;
  healthScore: number;
  problem: string;
  confidence: string;
  symptoms: string[];
  immediateAction: string[];
  organicManagement: string[];
  prevention: string[];
  notes: string;

  cropProfile: {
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

  advisory: {
    priority: string;
    irrigation: string;
    nutrition: string;
    diseaseManagement: string;
    fieldManagement: string;
    weatherAdvice: string;
    nextSteps: string[];
  };
};

export default function CropAnalysisPage() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setAnalysis(null);
    setError("");
  };

  const analyzeCrop = async () => {
    if (!image) return;

    setLoading(true);
    setError("");

    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          const result = reader.result;

          if (typeof result !== "string") {
            reject(new Error("Could not read image."));
            return;
          }

          const encoded = result.split(",")[1];

          if (!encoded) {
            reject(new Error("Could not convert image."));
            return;
          }

          resolve(encoded);
        };

        reader.onerror = () => {
          reject(new Error("Could not read image."));
        };

        reader.readAsDataURL(image);
      });

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: base64,
          mimeType: image.type,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      if (!data.analysis) {
        throw new Error("No analysis was returned.");
      }

      const result: Analysis = data.analysis;

      const score = Number(result.healthScore);

      result.healthScore = Number.isFinite(score)
        ? Math.max(0, Math.min(100, score))
        : 0;

      setAnalysis(result);

      localStorage.setItem(
        "agrisense-analysis",
        JSON.stringify(result)
      );

      localStorage.setItem(
        "agrisense-crop",
        result.crop || ""
      );
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to analyze the crop image."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-green-50 text-gray-900">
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
        <div className="text-center">
          <p className="text-sm font-semibold text-green-700">
            🔍 AI CROP HEALTH
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Crop Analysis
          </h1>

          <p className="mt-3 text-gray-600">
            Upload a crop image. AI identifies the crop and analyzes its health.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
          <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-green-300 bg-green-50 p-6 text-center">
            {preview ? (
              <img
                src={preview}
                alt="Uploaded crop"
                className="max-h-64 rounded-xl object-contain"
              />
            ) : (
              <>
                <div className="text-5xl">🌿</div>

                <p className="mt-4 font-semibold">
                  Choose Crop Image
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Leaf, stem, fruit or complete crop
                </p>
              </>
            )}

            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleImage}
              className="hidden"
            />
          </label>

          {image && (
            <div className="mt-4 rounded-xl bg-gray-50 p-4 text-sm">
              <strong>Selected:</strong> {image.name}
            </div>
          )}

          <button
            onClick={analyzeCrop}
            disabled={!image || loading}
            className="mt-6 w-full rounded-xl bg-green-700 px-6 py-4 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {loading ? "🔄 Analyzing..." : "🔍 Analyze Crop"}
          </button>

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              ⚠️ {error}
            </div>
          )}
        </div>

        {analysis && (
          <div className="mx-auto mt-10 max-w-4xl space-y-6">

            {/* SCORE */}
            <div className="rounded-3xl border border-green-200 bg-white p-8 shadow-sm">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-green-600">
                    🌱 AI CROP ANALYSIS
                  </p>

                  <h2 className="mt-1 text-3xl font-bold">
                    {analysis.crop}
                  </h2>

                  <p className="mt-2 text-gray-600">
                    {analysis.problem}
                  </p>
                </div>

                <div className="text-center">
                  <div className="text-5xl font-bold text-green-700">
                    {analysis.healthScore}
                  </div>

                  <div className="text-sm text-gray-500">
                    / 100 Health Score
                  </div>

                  <div className="mt-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                    {analysis.healthStatus}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">
                    Possible Problem
                  </p>

                  <p className="mt-1 font-semibold">
                    {analysis.problem}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">
                    AI Confidence
                  </p>

                  <p className="mt-1 font-semibold">
                    {analysis.confidence}
                  </p>
                </div>
              </div>
            </div>

            {/* SYMPTOMS */}
            <ResultList
              title="🔍 Visible Symptoms"
              items={analysis.symptoms}
            />

            {/* ACTION */}
            <ResultList
              title="🚨 Immediate Action"
              items={analysis.immediateAction}
              orange
            />

            {/* ORGANIC */}
            <ResultList
              title="🌿 Organic & Natural Management"
              items={analysis.organicManagement}
              green
            />

            {/* PREVENTION */}
            <ResultList
              title="🛡️ Prevention"
              items={analysis.prevention}
              blue
            />

            {analysis.notes && (
              <div className="rounded-2xl bg-gray-50 p-6">
                <h3 className="font-bold">ℹ️ AI Notes</h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {analysis.notes}
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-4 text-xs text-yellow-800">
              ⚠️ AI-generated decision support. Confirm serious crop problems
              and treatment decisions with a qualified agricultural expert.
            </div>
          </div>
        )}
      </section>

      <footer className="border-t bg-white py-6 text-center text-sm text-gray-500">
        © 2026 AgriSense AI — Smart Agriculture Assistant
      </footer>
    </main>
  );
}

function ResultList({
  title,
  items,
  orange,
  green,
  blue,
}: {
  title: string;
  items: string[];
  orange?: boolean;
  green?: boolean;
  blue?: boolean;
}) {
  const background = orange
    ? "bg-orange-50 border-orange-200"
    : green
      ? "bg-green-50 border-green-200"
      : blue
        ? "bg-blue-50 border-blue-200"
        : "bg-white border-gray-200";

  return (
    <div className={`rounded-3xl border p-6 ${background}`}>
      <h3 className="text-lg font-bold">{title}</h3>

      <ul className="mt-4 space-y-3">
        {(items || []).map((item, index) => (
          <li key={index} className="flex gap-3 text-sm">
            <span>✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

