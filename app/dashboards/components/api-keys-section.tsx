"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  EditIcon,
  EyeIcon,
  EyeOffIcon,
  PowerIcon,
  TrashIcon,
} from "./icons";
import {
  createApiKey,
  deleteApiKey,
  fetchApiKeys,
  updateApiKey,
} from "../lib/api-keys-client";
import type { ApiKeyRecord } from "../types";

type ApiKeysSectionProps = {
  apiKeys: ApiKeyRecord[];
  activeKeyCount: number;
  error: string | null;
  editingId: string | null;
  editingName: string;
  isCreateOpen: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  message: string | null;
  newKeyName: string;
  revokedKeyCount: number;
  setApiKeys: React.Dispatch<React.SetStateAction<ApiKeyRecord[]>>;
  setEditingId: React.Dispatch<React.SetStateAction<string | null>>;
  setEditingName: React.Dispatch<React.SetStateAction<string>>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  setIsCreateOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>;
  setMessage: React.Dispatch<React.SetStateAction<string | null>>;
  setNewKeyName: React.Dispatch<React.SetStateAction<string>>;
};

export function ApiKeysSection(props: ApiKeysSectionProps) {
  const {
    apiKeys,
    activeKeyCount,
    error,
    editingId,
    editingName,
    isCreateOpen,
    isLoading,
    isSubmitting,
    message,
    newKeyName,
    revokedKeyCount,
    setApiKeys,
    setEditingId,
    setEditingName,
    setError,
    setIsCreateOpen,
    setIsLoading,
    setIsSubmitting,
    setMessage,
    setNewKeyName,
  } = props;
  const [visibleKeyIds, setVisibleKeyIds] = useState<Set<string>>(new Set());

  const loadApiKeys = useCallback(async () => {
    try {
      const loadedApiKeys = await fetchApiKeys();
      setApiKeys(loadedApiKeys);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Something went wrong while loading API keys.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [setApiKeys, setError, setIsLoading]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadApiKeys();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadApiKeys]);

  async function createKey(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!newKeyName.trim()) {
      setError("Enter a name for the API key.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      const apiKey = await createApiKey(newKeyName);
      setApiKeys((currentApiKeys) => [apiKey, ...currentApiKeys]);
      setNewKeyName("");
      setIsCreateOpen(false);
      setMessage("API key created.");
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "Something went wrong while creating the API key.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function updateKey(
    id: string,
    updates: Partial<Pick<ApiKeyRecord, "name" | "status">>,
    successMessage: string,
  ) {
    setError(null);
    setMessage(null);

    try {
      const apiKey = await updateApiKey(id, updates);
      setApiKeys((currentApiKeys) =>
        currentApiKeys.map((currentApiKey) =>
          currentApiKey.id === id ? apiKey : currentApiKey,
        ),
      );
      setMessage(successMessage);
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Something went wrong while updating the API key.",
      );
    }
  }

  async function deleteKey(id: string) {
    if (!window.confirm("Delete this API key? This cannot be undone.")) {
      return;
    }

    setError(null);
    setMessage(null);

    try {
      await deleteApiKey(id);
      setApiKeys((currentApiKeys) =>
        currentApiKeys.filter((apiKey) => apiKey.id !== id),
      );
      setMessage("API key deleted.");
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Something went wrong while deleting the API key.",
      );
    }
  }

  function startEditing(apiKey: ApiKeyRecord) {
    setEditingId(apiKey.id);
    setEditingName(apiKey.name);
    setError(null);
    setMessage(null);
  }

  async function saveEditing(id: string) {
    if (!editingName.trim()) {
      setError("Enter a name before saving.");
      return;
    }

    await updateKey(id, { name: editingName }, "API key renamed.");
    setEditingId(null);
    setEditingName("");
  }

  async function copyKey(secret: string) {
    await navigator.clipboard.writeText(secret);
    setMessage("API key copied to clipboard.");
    setError(null);
  }

  function toggleKeyVisibility(id: string) {
    setVisibleKeyIds((currentVisibleKeyIds) => {
      const nextVisibleKeyIds = new Set(currentVisibleKeyIds);

      if (nextVisibleKeyIds.has(id)) {
        nextVisibleKeyIds.delete(id);
      } else {
        nextVisibleKeyIds.add(id);
      }

      return nextVisibleKeyIds;
    });
  }

  return (
    <section className="rounded-[2rem] bg-[#fbf7f1] p-6 shadow-sm ring-1 ring-black/5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-semibold">API Keys</h2>
          <button
            aria-label="Create API key"
            className="flex h-11 w-14 items-center justify-center rounded-full border border-black/10 bg-[#fbf7f1] text-2xl leading-none shadow-sm transition hover:bg-white"
            onClick={() => setIsCreateOpen((isOpen) => !isOpen)}
            type="button"
          >
            +
          </button>
        </div>
        <button
          className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-[#5d574f] transition hover:bg-white"
          onClick={() => void loadApiKeys()}
          type="button"
        >
          Refresh
        </button>
      </div>

      {isCreateOpen && (
        <form
          className="mt-5 grid gap-3 rounded-3xl border border-black/10 bg-white/60 p-4 sm:grid-cols-[1fr_auto]"
          onSubmit={createKey}
        >
          <input
            className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-medium outline-none transition placeholder:text-[#9a9288] focus:border-[#2d2b28]"
            onChange={(event) => setNewKeyName(event.target.value)}
            placeholder="New key name"
            type="text"
            value={newKeyName}
          />
          <button
            className="rounded-2xl bg-[#2d2b28] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Creating..." : "Create"}
          </button>
        </form>
      )}

      {(message || error) && (
        <div
          className={`mt-5 rounded-2xl px-4 py-3 text-sm font-semibold ${
            error ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {error ?? message}
        </div>
      )}

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-black/10 text-xs font-bold uppercase tracking-[0.18em] text-[#70695f]">
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Usage</th>
              <th className="px-5 py-4">Key</th>
              <th className="px-5 py-4 text-right">Options</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td className="px-5 py-8 text-sm text-[#77716a]" colSpan={5}>
                  Loading keys...
                </td>
              </tr>
            ) : apiKeys.length === 0 ? (
              <tr>
                <td className="px-5 py-8 text-sm text-[#77716a]" colSpan={5}>
                  No API keys yet. Press + to create your first key.
                </td>
              </tr>
            ) : (
              apiKeys.map((apiKey) => (
                <tr
                  className="border-b border-black/5 last:border-b-0"
                  key={apiKey.id}
                >
                  <td className="px-5 py-5 align-middle">
                    {editingId === apiKey.id ? (
                      <input
                        className="w-full rounded-2xl border border-black/10 bg-white px-3 py-2 text-sm font-semibold outline-none transition focus:border-[#2d2b28]"
                        onChange={(event) =>
                          setEditingName(event.target.value)
                        }
                        value={editingName}
                      />
                    ) : (
                      <span className="font-semibold">{apiKey.name}</span>
                    )}
                  </td>
                  <td className="px-5 py-5 align-middle">
                    <StatusBadge status={apiKey.status} />
                  </td>
                  <td className="px-5 py-5 align-middle font-mono text-sm">
                    {apiKey.status === "active" ? 0 : "-"}
                  </td>
                  <td className="px-5 py-5 align-middle">
                    <code className="block max-w-[360px] rounded-2xl border border-black/5 bg-white/70 px-4 py-3 font-mono text-sm font-semibold text-[#5d574f]">
                      {visibleKeyIds.has(apiKey.id)
                        ? apiKey.key
                        : maskKey(apiKey.key)}
                    </code>
                  </td>
                  <td className="px-5 py-5 align-middle">
                    <div className="flex justify-end gap-2">
                      <ActionButton
                        label="Copy key"
                        onClick={() => void copyKey(apiKey.key)}
                      >
                        <CopyIcon />
                      </ActionButton>
                      {editingId === apiKey.id ? (
                        <>
                          <ActionButton
                            label="Save name"
                            onClick={() => void saveEditing(apiKey.id)}
                          >
                            <CheckIcon />
                          </ActionButton>
                          <ActionButton
                            label="Cancel edit"
                            onClick={() => {
                              setEditingId(null);
                              setEditingName("");
                            }}
                          >
                            <CloseIcon />
                          </ActionButton>
                        </>
                      ) : (
                        <ActionButton
                          label="Edit key name"
                          onClick={() => startEditing(apiKey)}
                        >
                          <EditIcon />
                        </ActionButton>
                      )}
                      <ActionButton
                        label={
                          visibleKeyIds.has(apiKey.id)
                            ? "Hide API key"
                            : "Show API key"
                        }
                        onClick={() => toggleKeyVisibility(apiKey.id)}
                      >
                        {visibleKeyIds.has(apiKey.id) ? (
                          <EyeOffIcon />
                        ) : (
                          <EyeIcon />
                        )}
                      </ActionButton>
                      <ActionButton
                        label={
                          apiKey.status === "active"
                            ? "Revoke key"
                            : "Activate key"
                        }
                        onClick={() =>
                          void updateKey(
                            apiKey.id,
                            {
                              status:
                                apiKey.status === "active"
                                  ? "revoked"
                                  : "active",
                            },
                            apiKey.status === "active"
                              ? "API key revoked."
                              : "API key activated.",
                          )
                        }
                      >
                        <PowerIcon />
                      </ActionButton>
                      <ActionButton
                        label="Delete key"
                        onClick={() => void deleteKey(apiKey.id)}
                        tone="danger"
                      >
                        <TrashIcon />
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-wrap gap-4 text-sm text-[#77716a]">
        <span>Total: {apiKeys.length}</span>
        <span>Active: {activeKeyCount}</span>
        <span>Revoked: {revokedKeyCount}</span>
      </div>
    </section>
  );
}

function StatusBadge({ status }: { status: ApiKeyRecord["status"] }) {
  return (
    <span
      className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
        status === "active"
          ? "bg-[#e7eee8] text-[#2d5f3d]"
          : "bg-[#eee9e1] text-[#77716a]"
      }`}
    >
      {status === "active" ? "dev" : "revoked"}
    </span>
  );
}

function ActionButton({
  children,
  label,
  onClick,
  tone = "default",
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  tone?: "default" | "danger";
}) {
  return (
    <button
      aria-label={label}
      className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
        tone === "danger"
          ? "text-red-500 hover:bg-red-50"
          : "text-[#6f6860] hover:bg-black/5"
      }`}
      onClick={onClick}
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}

function maskKey(key: string) {
  return `${key.slice(0, 12)}${"*".repeat(24)}`;
}
