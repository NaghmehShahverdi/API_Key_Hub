import { NextResponse } from "next/server";
import { deleteApiKey, updateApiKey, type ApiKeyStatus } from "../store";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function isApiKeyStatus(status: unknown): status is ApiKeyStatus {
  return status === "active" || status === "revoked";
}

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

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body = (await request.json().catch(() => null)) as {
    name?: unknown;
    status?: unknown;
  } | null;
  const updates: {
    name?: string;
    status?: ApiKeyStatus;
  } = {};

  if (body?.name !== undefined) {
    if (typeof body.name !== "string" || !body.name.trim()) {
      return NextResponse.json(
        { error: "API key name must be a non-empty string." },
        { status: 400 },
      );
    }

    updates.name = body.name.trim();
  }

  if (body?.status !== undefined) {
    if (!isApiKeyStatus(body.status)) {
      return NextResponse.json(
        { error: "Status must be active or revoked." },
        { status: 400 },
      );
    }

    updates.status = body.status;
  }

  let apiKey;

  try {
    apiKey = await updateApiKey(id, updates);
  } catch (error) {
    return serverError("Failed to update API key in Supabase.", error);
  }

  if (!apiKey) {
    return NextResponse.json({ error: "API key not found." }, { status: 404 });
  }

  return NextResponse.json({ apiKey });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  let deleted;

  try {
    deleted = await deleteApiKey(id);
  } catch (error) {
    return serverError("Failed to delete API key from Supabase.", error);
  }

  if (!deleted) {
    return NextResponse.json({ error: "API key not found." }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}
