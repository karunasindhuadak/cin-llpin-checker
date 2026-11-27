export default function EmptyState() {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-200 bg-white/80 px-5 py-12 text-center sm:py-16">
      {/* Icon */}
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
        <svg
          className="h-6 w-6 text-indigo-400"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Zm3.75 11.625a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
          />
        </svg>
      </div>

      <h3 className="text-sm font-semibold text-slate-700">
        No entries checked yet
      </h3>
      <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-slate-400">
        Paste CINs or LLPINs above (one per line) and click{' '}
        <span className="font-medium text-indigo-600">Check</span> to validate
        and decode them instantly.
      </p>

      <div className="mt-5 w-full max-w-xs rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-3 text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Supported formats
        </p>
        <div className="space-y-1.5 font-mono text-xs leading-relaxed text-slate-500">
          <div className="flex items-center gap-2">
            <span className="rounded bg-indigo-50 px-1 py-0.5 text-[10px] font-semibold text-indigo-600">
              CIN
            </span>
            <span>L17110MH1973PLC019786</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-indigo-50 px-1 py-0.5 text-[10px] font-semibold text-indigo-600">
              CIN
            </span>
            <span>U74999DL2000PTC123456</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-violet-50 px-1 py-0.5 text-[10px] font-semibold text-violet-600">
              LLP
            </span>
            <span>AAB-1234</span>
          </div>
        </div>
      </div>
    </div>
  );
}
