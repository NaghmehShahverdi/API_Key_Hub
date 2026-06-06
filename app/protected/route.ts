import { NextResponse } from "next/server";
import { validateApiKey } from "../api/api-keys/store";

function getErrorDetails(error: unknown) {
  return error instanceof Error ? error.message : "Unknown server error.";
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    apiKey?: unknown;
  } | null;
  const apiKey = typeof body?.apiKey === "string" ? body.apiKey.trim() : "";

  if (!apiKey) {
    return NextResponse.json(
      { error: "API key is required.", valid: false },
      { status: 400 },
    );
  }

  try {
    const valid = await validateApiKey(apiKey);

    return NextResponse.json({ valid });
  } catch (error) {
    const details = getErrorDetails(error);

    console.error("Failed to validate API key.", error);

    return NextResponse.json(
      {
        error: "Failed to validate API key.",
        details: process.env.NODE_ENV === "development" ? details : undefined,
        valid: false,
      },
      { status: 500 },
    );
  }
}
