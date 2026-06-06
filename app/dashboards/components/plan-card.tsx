export function PlanCard({ usageCredits }: { usageCredits: number }) {
  return (
    <section className="overflow-hidden rounded-[2rem] bg-[#ebe7dc] shadow-sm ring-1 ring-black/5">
      <div className="bg-[radial-gradient(circle_at_72%_42%,rgba(247,171,162,0.35),transparent_20%),radial-gradient(circle_at_56%_80%,rgba(83,225,197,0.38),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.72),rgba(229,222,205,0.78))] p-8 sm:p-11">
        <div className="flex justify-between gap-4">
          <span className="rounded-xl bg-black/5 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#70695f]">
            Current plan
          </span>
          <button
            className="rounded-full bg-[#2d2b28] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-black"
            type="button"
          >
            Manage Plan
          </button>
        </div>

        <h2 className="mt-8 text-5xl font-semibold tracking-tight">
          Researcher
        </h2>

        <div className="mt-12">
          <div className="flex items-center gap-2 text-sm font-semibold">
            API Usage
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#77716a] text-[10px] text-[#77716a]">
              i
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-[#5d574f]">
            <span>Monthly plan</span>
            <span>{usageCredits.toLocaleString()} / 1,000 Credits</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full rounded-full bg-[#9fc9bd]"
              style={{ width: `${usageCredits / 10}%` }}
            />
          </div>
          <label className="mt-5 flex items-center gap-3 text-sm text-[#5d574f]">
            <span className="relative inline-flex h-5 w-9 items-center rounded-full bg-black/10 p-0.5">
              <span className="h-4 w-4 rounded-full bg-white shadow-sm" />
            </span>
            Pay as you go
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#77716a] text-[10px] text-[#77716a]">
              i
            </span>
          </label>
        </div>
      </div>
    </section>
  );
}
