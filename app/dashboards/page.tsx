"use client";

import { useMemo, useState } from "react";
import { ApiKeysSection } from "./components/api-keys-section";
import { OverviewHeader } from "./components/overview-header";
import { PlanCard } from "./components/plan-card";
import { Sidebar } from "./components/sidebar";
import type { ApiKeyRecord } from "./types";

export default function ApiKeyDashboard() {
  const [apiKeys, setApiKeys] = useState<ApiKeyRecord[]>([]);
  const [newKeyName, setNewKeyName] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const activeKeyCount = useMemo(
    () => apiKeys.filter((apiKey) => apiKey.status === "active").length,
    [apiKeys],
  );
  const revokedKeyCount = apiKeys.length - activeKeyCount;
  const usageCredits = Math.min(activeKeyCount * 120, 1000);

  return (
    <main className="min-h-screen bg-[#f7f2ea] text-[#23211f]">
      <div className="grid min-h-screen lg:grid-cols-[250px_1fr]">
        <Sidebar />
        <div className="px-5 py-6">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
            <OverviewHeader />
            <PlanCard usageCredits={usageCredits} />
            <ApiKeysSection
              activeKeyCount={activeKeyCount}
              apiKeys={apiKeys}
              editingId={editingId}
              editingName={editingName}
              error={error}
              isCreateOpen={isCreateOpen}
              isLoading={isLoading}
              isSubmitting={isSubmitting}
              message={message}
              newKeyName={newKeyName}
              revokedKeyCount={revokedKeyCount}
              setApiKeys={setApiKeys}
              setEditingId={setEditingId}
              setEditingName={setEditingName}
              setError={setError}
              setIsCreateOpen={setIsCreateOpen}
              setIsLoading={setIsLoading}
              setIsSubmitting={setIsSubmitting}
              setMessage={setMessage}
              setNewKeyName={setNewKeyName}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

