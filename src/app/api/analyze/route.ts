
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const image = body?.image;
    const mimeType = body?.mimeType;

    if (!image || !mimeType) {
      return NextResponse.json(
        { error: "Crop image is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing from .env.local." },
        { status: 500 }
      );
    }

    const prompt = `
You are AgriSense AI, an agricultural crop-analysis assistant.

Analyze this crop image carefully.

Identify the crop ONLY from the uploaded image.

Do NOT assume the crop is rice.
Do NOT use a fixed crop dropdown.
Do NOT invent symptoms that are not visible.

Return ONLY valid JSON.

Keep every answer short and practical.

Classification by Use must be one of:
Food Crop
Cash Crop
Fiber Crop
Oilseed Crop
Plantation Crop
Horticulture/Vegetable Crop

Classification by Season must be one of:
Kharif
Rabi
Zaid

Return exactly this JSON structure:

{
  "crop": "",
  "healthStatus": "",
  "healthScore": 0,
  "problem": "",
  "confidence": "",
  "symptoms": [],
  "immediateAction": [],
  "organicManagement": [],
  "prevention": [],
  "notes": "",

  "cropProfile": {
    "classificationByUse": "",
    "classificationBySeason": "",
    "bestGrowingSeason": "",
    "suitableClimate": "",
    "suitableSoil": "",
    "waterRequirement": "",
    "wateringFrequency": "",
    "weedingRequired": "",
    "weedingGuidance": [],
    "organicManure": "",
    "fertilizerGuidance": [],
    "healthierGrowthTips": [],
    "cropPrevention": [],
    "harvestingGuidance": ""
  },

  "advisory": {
    "priority": "",
    "irrigation": "",
    "nutrition": "",
    "diseaseManagement": "",
    "fieldManagement": "",
    "weatherAdvice": "",
    "nextSteps": []
  }
}

Health score must be between 0 and 100.

If the image is unclear:
- identify the most likely crop if possible
- set confidence to Low
- clearly mention uncertainty in notes

The crop profile must be specifically for the crop identified from the image.

The advisory must be specifically based on the identified crop and the visible condition.
`;

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 60000);

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: image,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    clearTimeout(timeout);

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);

      return NextResponse.json(
        {
          error:
            data?.error?.message ||
            `Gemini API returned status ${response.status}.`,
        },
        { status: response.status }
      );
    }

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      console.error("Empty Gemini response:", data);

      return NextResponse.json(
        { error: "Gemini returned an empty response." },
        { status: 500 }
      );
    }

    let analysis;

    try {
      analysis = JSON.parse(text);
    } catch {
      console.error("Invalid Gemini JSON:", text);

      return NextResponse.json(
        { error: "Gemini returned invalid JSON." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Analyze route error:", error);

    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        {
          error:
            "AI analysis took too long. Please try again with a smaller image.",
        },
        { status: 504 }
      );
    }

    return NextResponse.json(
      {
        error: "Unable to analyze the crop image right now.",
      },
      { status: 500 }
    );
  }
}

