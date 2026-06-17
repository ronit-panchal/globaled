import { NextResponse } from "next/server";

type LeadPayload = {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
  destination?: string;
  desiredCourse?: string;
  intake?: string;
  qualification?: string;
  budget?: string;
  message?: string;
  formType?: string;
  sourcePage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

function sanitize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  return /^[0-9+\-\s()]{8,16}$/.test(value);
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as LeadPayload;

    const normalized = {
      fullName: sanitize(payload.fullName),
      phone: sanitize(payload.phone),
      email: sanitize(payload.email),
      city: sanitize(payload.city),
      destination: sanitize(payload.destination),
      desiredCourse: sanitize(payload.desiredCourse),
      intake: sanitize(payload.intake),
      qualification: sanitize(payload.qualification),
      budget: sanitize(payload.budget),
      message: sanitize(payload.message),
      formType: sanitize(payload.formType),
      sourcePage: sanitize(payload.sourcePage),
      utmSource: sanitize(payload.utmSource),
      utmMedium: sanitize(payload.utmMedium),
      utmCampaign: sanitize(payload.utmCampaign),
    };

    if (
      !normalized.fullName ||
      !normalized.phone ||
      !normalized.email ||
      !normalized.destination ||
      !normalized.desiredCourse
    ) {
      return NextResponse.json(
        { ok: false, message: "Please fill the required student details first." },
        { status: 400 },
      );
    }

    if (!isValidEmail(normalized.email)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!isValidPhone(normalized.phone)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid phone number." },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
    const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET;

    const row = {
      timestamp: new Date().toISOString(),
      ...normalized,
      ...(secret ? { secret } : {}),
    };

    if (!webhookUrl) {
      console.log("Lead debug payload", row);

      return NextResponse.json({
        ok: true,
        message: "Lead captured in debug mode.",
      });
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(row),
      cache: "no-store",
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Lead submission failed");
    }

    return NextResponse.json({
      ok: true,
      message: "Lead submitted successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Unexpected issue while submitting the lead.",
      },
      { status: 500 },
    );
  }
}
