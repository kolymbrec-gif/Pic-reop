type Stage = {
  index: string;
  title: string;
  text: string;
  data: string[];
};

const STAGES: Stage[] = [
  {
    index: "01",
    title: "Выбор мяса",
    text: "Отруб определяет всё, что случится дальше. Мраморность, толщина, направление волокна — решения принимаются здесь, до огня, и их нельзя отменить позже.",
    data: ["выдержка 21–35 суток", "мраморность bms 7+"],
  },
  {
    index: "02",
    title: "Огонь",
    text: "Прямой жар, короткий контакт, никакой суеты. Корка формируется за счёт температуры и времени — двух переменных, которые не терпят приближений.",
    data: ["решётка 260°C", "90 сек / сторона"],
  },
  {
    index: "03",
    title: "Покой",
    text: "Мясо снимают с огня раньше, чем кажется нужным. Внутренняя температура продолжает расти, сок перераспределяется по волокну — это ещё часть готовки, не пауза в ней.",
    data: ["покой 6 мин", "Δt° −8°C равномерно"],
  },
  {
    index: "04",
    title: "Срез",
    text: "Нож идёт поперёк волокна, одним движением. Срез — это момент, когда становится видно, соблюдён ли порядок трёх предыдущих шагов.",
    data: ["угол против волокна", "толщина среза 12 мм"],
  },
];

export default function Stages() {
  return (
    <section className="border-t border-char bg-ink px-6 py-28 sm:px-12 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <span className="kicker">Порядок, а не рецепт</span>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium text-bone sm:text-4xl">
          Четыре стадии ритуала
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-y-14 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-4 lg:gap-x-8">
          {STAGES.map((stage) => (
            <article key={stage.index} className="border-t border-char pt-6">
              <span className="font-mono text-sm text-ember">
                {stage.index}
              </span>
              <h3 className="mt-3 font-display text-2xl font-medium text-bone">
                {stage.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-bone/75">
                {stage.text}
              </p>
              <div className="mt-5 flex flex-col gap-1">
                {stage.data.map((d, i) => (
                  <span
                    key={d}
                    className={
                      stage.index === "03" && i === 1
                        ? "data-tag text-herb/90"
                        : "data-tag"
                    }
                  >
                    {d}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
