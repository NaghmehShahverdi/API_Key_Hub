export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 font-sans dark:bg-black">
      <main className="flex w-full max-w-4xl flex-col items-center gap-10 rounded-3xl bg-white px-8 py-20 text-center shadow-sm ring-1 ring-black/5 dark:bg-zinc-950 dark:ring-white/10 sm:px-16">
        <div className="flex flex-col items-center gap-6">
          <span className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            API key management
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-6xl">
            Manage API keys from one focused dashboard.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Create, review, update, revoke, and delete API keys from a simple
            control panel built for fast local iteration.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            href="/dashboards"
          >
            Open dashboard
          </a>
          <a
            className="flex h-12 items-center justify-center rounded-full border border-solid border-black/[.08] px-6 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
            href="#features"
          >
            View features
          </a>
        </div>
        <section
          id="features"
          className="grid w-full gap-4 pt-4 text-left sm:grid-cols-3"
        >
          {["Create keys", "Track status", "Revoke access"].map((feature) => (
            <div
              className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"
              key={feature}
            >
              <h2 className="font-semibold text-zinc-950 dark:text-zinc-50">
                {feature}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Use the dashboard CRUD controls to manage API access for your
                application.
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
