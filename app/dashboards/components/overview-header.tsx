export function OverviewHeader() {
  return (
    <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div>
        <div className="text-sm font-medium text-[#77716a]">
          Pages <span className="px-1">/</span> Overview
        </div>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight">
          Overview
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-3 text-sm font-semibold shadow-sm ring-1 ring-black/5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
          Operational
        </span>
        <div className="flex items-center gap-3 rounded-full bg-white/90 px-5 py-3 text-[#6f6860] shadow-sm ring-1 ring-black/5">
          <span aria-hidden="true">GH</span>
          <span aria-hidden="true">TW</span>
          <span aria-hidden="true">ML</span>
        </div>
        <button
          aria-label="Toggle appearance"
          className="rounded-full bg-white/90 px-4 py-3 shadow-sm ring-1 ring-black/5"
          type="button"
        >
          Moon
        </button>
      </div>
    </header>
  );
}
