export default function CallToAction() {
  return (
    <section
      id="cta"
      className="border-t border-char bg-ink px-6 py-28 text-center sm:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-2xl">
        <span className="kicker">Бронирование</span>
        <span
          className="mx-auto mt-5 block h-px w-10 bg-herb/70"
          aria-hidden="true"
        />
        <h2 className="mt-5 font-display text-3xl font-medium text-bone sm:text-4xl">
          Стол ждёт своей очереди — как и мясо до огня.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-bone/70">
          Мы готовим ограниченное число порций каждый вечер. Не потому что
          романтизируем дефицит, а потому что выдержка не терпит спешки.
        </p>
        <a
          href="mailto:reservations@ribeye-philosophy.example"
          className="mt-10 inline-flex items-center justify-center border border-ember bg-ember/10 px-8 py-4 font-mono text-xs uppercase tracking-widest2 text-bone transition-colors hover:bg-ember hover:text-ink"
        >
          Забронировать стол
        </a>
        <p className="data-tag mt-6">пн–вс · 18:00–00:00</p>
      </div>
    </section>
  );
}
