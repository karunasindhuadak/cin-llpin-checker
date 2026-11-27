export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="flex items-center gap-3">
          {/* Logo mark */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 shadow-sm shadow-indigo-200 sm:h-10 sm:w-10 sm:rounded-xl">
            <svg
              className="h-5 w-5 text-white sm:h-6 sm:w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              CIN &amp; LLPIN Checker
            </h1>
            <p className="hidden text-[13px] leading-tight text-slate-500 sm:block">
              Validate and decode Corporate Identity Numbers &amp; LLP
              Identification Numbers
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
