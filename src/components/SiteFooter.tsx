export default function SiteFooter() {
  return (
    <footer className="border-t border-char bg-ink px-6 py-10 sm:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <span className="font-display text-sm uppercase tracking-widest2 text-bone/70">
          Рибай как философия
        </span>
        <span className="font-mono text-[11px] uppercase tracking-widest2 text-bone/40">
          © {new Date().getFullYear()} — выбор, огонь, покой, срез
        </span>
      </div>
    </footer>
  );
}
