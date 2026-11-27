import { useState, useRef } from 'react';

const PLACEHOLDER = `Paste CINs or LLPINs here, one per line…

Examples:
L17110MH1973PLC019786
U74999DL2000PTC123456
AAB-1234`;

export default function InputSection({ onCheck, onClear, isProcessing }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const lineCount =
    text.trim() === ''
      ? 0
      : text
          .trim()
          .split(/\r?\n/)
          .filter((l) => l.trim()).length;

  function handleCheck() {
    if (text.trim() && onCheck) {
      onCheck(text);
    }
  }

  function handleClear() {
    setText('');
    if (onClear) onClear();
    // Re-focus textarea after clearing
    textareaRef.current?.focus();
  }

  function handleKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleCheck();
    }
  }

  return (
    <section
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
      aria-label="Input section"
    >
      <label
        htmlFor="cin-input"
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        Enter CINs / LLPINs
      </label>

      <textarea
        ref={textareaRef}
        id="cin-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={PLACEHOLDER}
        rows={6}
        className="w-full resize-y rounded-lg border border-slate-300 bg-slate-50/80 px-3.5 py-3 font-mono text-[13px] leading-relaxed text-slate-800 placeholder-slate-400 transition-all duration-150 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:px-4 sm:text-sm"
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="characters"
      />

      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-xs text-slate-400 sm:text-[13px]">
          {lineCount === 0
            ? 'One entry per line · Ctrl+Enter to check'
            : `${lineCount} ${lineCount === 1 ? 'entry' : 'entries'} · Ctrl+Enter to check`}
        </p>

        <div className="flex shrink-0 gap-2">
          {text.trim() && (
            <button
              type="button"
              onClick={handleClear}
              className="btn-press rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-500 transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700 active:bg-slate-100 sm:px-4"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={handleCheck}
            disabled={!text.trim() || isProcessing}
            className="btn-press inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition-all duration-150 hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none sm:px-5"
          >
            {isProcessing ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Checking…
              </>
            ) : (
              <>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Check
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
