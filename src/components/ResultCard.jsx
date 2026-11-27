import { memo } from 'react';

function ResultCard({ result, index }) {
  const { valid, type, input, normalised, errors, lineNumber } = result;

  // Stagger class for entrance animation (caps at 10 for performance)
  const staggerClass = index < 10 ? `stagger-${index + 1}` : '';

  return (
    <div
      className={`animate-fade-in-up ${staggerClass} rounded-xl border transition-all duration-150 hover:shadow-md ${
        valid
          ? 'border-l-[3px] border-l-emerald-500 border-t-slate-100 border-r-slate-100 border-b-slate-100 bg-white hover:border-l-emerald-600'
          : 'border-l-[3px] border-l-red-400 border-t-red-100 border-r-red-100 border-b-red-100 bg-red-50/40 hover:border-l-red-500'
      }`}
    >
      {/* Card header */}
      <div className="flex items-start justify-between gap-2 px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="flex items-center gap-2 min-w-0">
          {valid ? (
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </span>
          ) : (
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-500">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </span>
          )}
          <code className="break-all text-[13px] font-semibold leading-snug text-slate-800 sm:text-sm">
            {normalised || input}
          </code>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
              type === 'CIN'
                ? 'bg-indigo-50 text-indigo-600'
                : type === 'LLPIN'
                ? 'bg-violet-50 text-violet-600'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {type}
          </span>
          <span className="text-[11px] tabular-nums text-slate-400">#{lineNumber}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="border-t border-slate-100 px-4 py-3 sm:px-5 sm:py-3.5">
        {valid && type === 'CIN' && <CINDetails result={result} />}
        {valid && type === 'LLPIN' && <LLPINDetails result={result} />}
        {!valid && <ErrorDetails errors={errors} />}
      </div>
    </div>
  );
}

function CINDetails({ result }) {
  const fields = [
    {
      label: 'Listing Status',
      value: result.listingStatusName,
      badge:
        result.listingStatus === 'L'
          ? 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200'
          : 'bg-slate-50 text-slate-600 ring-1 ring-inset ring-slate-200',
    },
    { label: 'State', value: `${result.stateName}`, sub: result.stateCode },
    { label: 'Year of Incorporation', value: result.year },
    { label: 'Company Type', value: result.companyTypeFull, sub: result.companyType },
    {
      label: 'Industry',
      value: result.industryName || 'Industry code',
      sub: result.industryCode,
    },
    { label: 'Registration No.', value: result.registrationNumber, mono: true },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-3">
      {fields.map((f) => (
        <div key={f.label}>
          <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {f.label}
          </dt>
          <dd className="mt-0.5 text-[13px] leading-snug text-slate-700 sm:text-sm">
            {f.badge ? (
              <span
                className={`inline-block rounded-md px-1.5 py-0.5 text-xs font-medium ${f.badge}`}
              >
                {f.value}
              </span>
            ) : f.mono ? (
              <span className="font-mono font-semibold tracking-wide">{f.value}</span>
            ) : (
              <>
                {f.value}
                {f.sub && (
                  <span className="ml-1 text-[11px] text-slate-400">
                    ({f.sub})
                  </span>
                )}
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function LLPINDetails({ result }) {
  return (
    <div className="space-y-2.5">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
        <div>
          <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Prefix
          </dt>
          <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-700">
            {result.prefix}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Number
          </dt>
          <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-700">
            {result.number}
          </dd>
        </div>
      </dl>
      <p className="text-[11px] leading-relaxed text-slate-400">
        Format valid. LLPIN is a sequential identifier assigned by MCA — no
        state, year, or type information is encoded.
      </p>
    </div>
  );
}

function ErrorDetails({ errors }) {
  return (
    <ul className="space-y-1">
      {errors.map((err, i) => (
        <li
          key={i}
          className="flex items-start gap-2 text-[13px] leading-snug text-red-600 sm:text-sm"
        >
          <svg
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
            />
          </svg>
          {err}
        </li>
      ))}
    </ul>
  );
}

export default memo(ResultCard);
