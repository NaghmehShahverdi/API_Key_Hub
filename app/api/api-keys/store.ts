import { randomBytes } from "crypto";
import { createClient } from "@supabase/supabase-js";

export type ApiKeyStatus = "active" | "revoked";

export type ApiKeyRecord = {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsedAt: string | null;
  status: ApiKeyStatus;
};

type ApiKeyRow = {
  id: string;
  name: string;
  key: string;
  created_at: string;
  last_used_at: string | null;
  status: ApiKeyStatus;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function getSupabase() {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.",
    );
  }

  const normalizedSupabaseUrl = supabaseUrl
    .replace(/\/rest\/v1\/?$/, "")
    .replace(/\/$/, "");

  return createClient(normalizedSupabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
    },
  });
}

function createSecretKey() {
  return `sk_demo_${randomBytes(24).toString("hex")}`;
}

function toApiKeyRecord(row: ApiKeyRow): ApiKeyRecord {
  return {
    id: row.id,
    name: row.name,
    key: row.key,
    createdAt: row.created_at,
    lastUsedAt: row.last_used_at,
    status: row.status,
  };
}

export async function listApiKeys() {
  const { data, error } = await getSupabase()
    .from("api_keys")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data.map((row) => toApiKeyRecord(row as ApiKeyRow));
}

export async function createApiKey(name: string) {
  const { data, error } = await getSupabase()
    .from("api_keys")
    .insert({
      name,
      key: createSecretKey(),
      status: "active",
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return toApiKeyRecord(data as ApiKeyRow);
}

export async function updateApiKey(
  id: string,
  updates: Partial<Pick<ApiKeyRecord, "name" | "status">>,
) {
  const { data, error } = await getSupabase()
    .from("api_keys")
    .update(updates)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data ? toApiKeyRecord(data as ApiKeyRow) : null;
}

export async function deleteApiKey(id: string) {
  const { data, error } = await getSupabase()
    .from("api_keys")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw error;
  }

  return Boolean(data);
}

export async function validateApiKey(key: string) {
  const { data, error } = await getSupabase()
    .from("api_keys")
    .select("id")
    .eq("key", key)
    .eq("status", "active")
    .maybeSingle();

  if (error) {
    throw error;
  }

  return Boolean(data);
}
