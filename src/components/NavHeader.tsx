export default function NavHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 sm:px-12">
      <a
        href="#top"
        className="pointer-events-auto font-display text-sm font-medium uppercase tracking-widest2 text-bone"
      >
        Рибай
      </a>
      <a
        href="#cta"
        className="pointer-events-auto font-mono text-[11px] uppercase tracking-widest2 text-bone/70 transition-colors hover:text-ember"
      >
        Стол
      </a>
    </header>
  );
}
