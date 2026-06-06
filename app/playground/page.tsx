"use client";

import { FormEvent, useState } from "react";
import { Sidebar } from "../dashboards/components/sidebar";
import { Notification } from "./components/Notification";

type NotificationState = {
  message: string;
  type: "success" | "error";
} | null;

type ValidationResponse = {
  valid?: boolean;
  error?: string;
};

export default function PlaygroundPage() {
  const [apiKey, setApiKey] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<NotificationState>(null);

  async function validateApiKey(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!apiKey.trim()) {
      setNotification({ message: "Invalid API Key", type: "error" });
      return;
    }

    setIsSubmitting(true);
    setNotification(null);

    try {
      const response = await fetch("/protected", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ apiKey }),
      });
      const data = (await response.json().catch(() => null)) as
        | ValidationResponse
        | null;

      if (response.ok && data?.valid) {
        setNotification({ message: "valid api key", type: "success" });
      } else {
        setNotification({ message: "Invalid API Key", type: "error" });
      }
    } catch {
      setNotification({ message: "Invalid API Key", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f2ea] text-[#23211f]">
      <Notification message={notification?.message} type={notification?.type} />
      <div className="grid min-h-screen lg:grid-cols-[250px_1fr]">
        <Sidebar />
        <div className="px-5 py-6">
          <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 rounded-[2rem] bg-[#fbf7f1] p-8 shadow-sm ring-1 ring-black/5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#70695f]">
                API Playground
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                Validate an API key
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#70695f]">
                Paste an active API key from your dashboard to check whether it
                can access the protected endpoint.
              </p>
            </div>

            <form
              className="grid gap-4 rounded-3xl border border-black/10 bg-white/60 p-5"
              onSubmit={validateApiKey}
            >
              <label
                className="text-sm font-bold text-[#5d574f]"
                htmlFor="api-key"
              >
                API key
              </label>
              <input
                className="rounded-2xl border border-black/10 bg-white px-4 py-3 font-mono text-sm font-medium outline-none transition placeholder:text-[#9a9288] focus:border-[#2d2b28]"
                id="api-key"
                onChange={(event) => setApiKey(event.target.value)}
                placeholder="sk_demo_..."
                type="text"
                value={apiKey}
              />
              <button
                className="w-fit rounded-2xl bg-[#2d2b28] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Validating..." : "Submit API Key"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
