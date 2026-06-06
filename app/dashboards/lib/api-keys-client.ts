import type { ApiKeyRecord, ApiKeyResponse, ApiKeysResponse } from "../types";

type ApiErrorResponse = {
  error?: string;
  details?: string;
};

async function parseApiResponse<T>(response: Response, fallbackMessage: string) {
  const data = (await response.json().catch(() => null)) as
    | (T & ApiErrorResponse)
    | null;

  if (!response.ok) {
    const message = data?.details
      ? `${data.error ?? fallbackMessage} ${data.details}`
      : data?.error ?? fallbackMessage;

    throw new Error(message);
  }

  return data as T;
}

export async function fetchApiKeys() {
  const response = await fetch("/api/api-keys", {
    cache: "no-store",
  });
  const data = await parseApiResponse<ApiKeysResponse>(
    response,
    "Failed to load API keys.",
  );

  return data.apiKeys;
}

export async function createApiKey(name: string) {
  const response = await fetch("/api/api-keys", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
  const data = await parseApiResponse<ApiKeyResponse>(
    response,
    "Failed to create API key.",
  );

  return data.apiKey;
}

export async function updateApiKey(
  id: string,
  updates: Partial<Pick<ApiKeyRecord, "name" | "status">>,
) {
  const response = await fetch(`/api/api-keys/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });
  const data = await parseApiResponse<ApiKeyResponse>(
    response,
    "Failed to update API key.",
  );

  return data.apiKey;
}

export async function deleteApiKey(id: string) {
  const response = await fetch(`/api/api-keys/${id}`, {
    method: "DELETE",
  });

  await parseApiResponse<Record<string, never>>(
    response,
    "Failed to delete API key.",
  );
}
