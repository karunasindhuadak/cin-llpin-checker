import { useState, useMemo } from 'react';

export default function SummaryBar({ results }) {
  const [copied, setCopied] = useState(false);

  const { total, valid, invalid, cinCount, llpinCount } = useMemo(() => {
    const t = results.length;
    const v = results.filter((r) => r.valid).length;
    return {
      total: t,
      valid: v,
      invalid: t - v,
      cinCount: results.filter((r) => r.type === 'CIN').length,
      llpinCount: results.filter((r) => r.type === 'LLPIN').length,
    };
  }, [results]);

  function buildCopyText() {
    const header = `CIN & LLPIN Checker Results — ${total} entries (${valid} valid, ${invalid} invalid)\n${'─'.repeat(60)}\n`;

    const body = results
      .map((r, i) => {
        const prefix = r.valid ? '✅' : '❌';
        const id = r.normalised || r.input;

        if (r.valid && r.type === 'CIN') {
          return [
            `${i + 1}. ${prefix} ${id}`,
            `   Type:         CIN — ${r.companyTypeFull}`,
            `   Status:       ${r.listingStatusName}`,
            `   State:        ${r.stateName} (${r.stateCode})`,
            `   Incorporated: ${r.year}`,
            `   Industry:     ${r.industryCode}${r.industryName ? ' — ' + r.industryName : ''}`,
            `   Reg. No:      ${r.registrationNumber}`,
          ].join('\n');
        }

        if (r.valid && r.type === 'LLPIN') {
          return [
            `${i + 1}. ${prefix} ${id}`,
            `   Type:   LLPIN — LLP Identification Number`,
            `   Prefix: ${r.prefix}`,
            `   Number: ${r.number}`,
          ].join('\n');
        }

        return [
          `${i + 1}. ${prefix} ${r.input}`,
          ...r.errors.map((e) => `   • ${e}`),
        ].join('\n');
      })
      .join('\n\n');

    return header + '\n' + body;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildCopyText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers or non-HTTPS contexts
      const textarea = document.createElement('textarea');
      textarea.value = buildCopyText();
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch { /* silent */ }
      document.body.removeChild(textarea);
    }
  }

  return (
    <div
      className="animate-slide-down flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4"
      role="status"
      aria-live="polite"
    >
      {/* Counts */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="font-semibold text-slate-700">
          {total} {total === 1 ? 'entry' : 'entries'}
        </span>
        <span className="text-slate-300" aria-hidden="true">|</span>
        <span className="inline-flex items-center gap-1 font-medium text-emerald-600">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
          {valid} valid
        </span>
        {invalid > 0 && (
          <span className="inline-flex items-center gap-1 font-medium text-red-500">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
            {invalid} invalid
          </span>
        )}
        {/* Type breakdown */}
        {(cinCount > 0 || llpinCount > 0) && (
          <>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="text-xs text-slate-400">
              {cinCount > 0 && `${cinCount} CIN`}
              {cinCount > 0 && llpinCount > 0 && ', '}
              {llpinCount > 0 && `${llpinCount} LLPIN`}
            </span>
          </>
        )}
      </div>

      {/* Copy button */}
      <button
        type="button"
        onClick={handleCopy}
        className="btn-press inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700 sm:self-auto"
      >
        {copied ? (
          <>
            <svg className="h-3.5 w-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            <span className="text-emerald-600">Copied!</span>
          </>
        ) : (
          <>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3a2.25 2.25 0 0 0-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9.75a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
            </svg>
            Copy Results
          </>
        )}
      </button>
    </div>
  );
}
