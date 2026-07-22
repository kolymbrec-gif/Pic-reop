export default function Marbling() {
  return (
    <section className="border-t border-char bg-ink px-6 py-28 sm:px-12 lg:py-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-2">
          <span className="kicker">Мраморность</span>
          <h2 className="mt-4 font-display text-3xl font-medium text-bone sm:text-4xl">
            Не украшение — карта
          </h2>
          <p className="mt-6 text-base leading-relaxed text-bone/75">
            Прожилки жира — это не эстетика, а прогноз. Они показывают, как
            мясо поведёт себя в тепле: где сохранит сок, а где потеряет
            структуру. Один и тот же отруб у разных животных читается
            по-разному — мраморность делает это различие видимым до огня.
          </p>
          <div className="mt-8 flex gap-8">
            <div>
              <p className="font-mono text-2xl text-ember">BMS 9</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-bone/50">
                Оценка мраморности
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl text-ember">≈28%</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-bone/50">
                Внутримышечный жир
              </p>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-3">
          <div className="aspect-[4/5] w-full overflow-hidden bg-char sm:aspect-[16/10]">
            <img
              src="/media/Imagee.png"
              alt="Крупный план мраморности сырого рибая"
              className="h-full w-full object-cover object-[45%_60%] grayscale-0"
              style={{ transform: "scale(1.6)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
