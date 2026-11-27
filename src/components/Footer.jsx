export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white/60">
      <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="text-[11px] text-slate-400 sm:text-xs">
            All validation runs locally in your browser — no data is sent to any
            server.
          </p>
          <p className="text-[11px] text-slate-300">
            Built for CAs, lawyers &amp; business owners
          </p>
        </div>
      </div>
    </footer>
  );
}
