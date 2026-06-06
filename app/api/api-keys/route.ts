import { NextResponse } from "next/server";
import { createApiKey, listApiKeys } from "./store";

function getErrorDetails(error: unknown) {
  return error instanceof Error ? error.message : "Unknown server error.";
}

function serverError(message: string, error: unknown) {
  const details = getErrorDetails(error);

  console.error(message, error);

  return NextResponse.json(
    {
      error: message,
      details: process.env.NODE_ENV === "development" ? details : undefined,
    },
    { status: 500 },
  );
}

export async function GET() {
  try {
    const apiKeys = await listApiKeys();

    return NextResponse.json({ apiKeys });
  } catch (error) {
    return serverError("Failed to load API keys from Supabase.", error);
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    name?: unknown;
  } | null;
  const name = typeof body?.name === "string" ? body.name.trim() : "";

  if (!name) {
    return NextResponse.json(
      { error: "API key name is required." },
      { status: 400 },
    );
  }

  try {
    const apiKey = await createApiKey(name);

    return NextResponse.json({ apiKey }, { status: 201 });
  } catch (error) {
    return serverError("Failed to create API key in Supabase.", error);
  }
}
