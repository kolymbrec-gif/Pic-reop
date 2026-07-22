type Level = {
  label: string;
  range: string;
  gradient: string;
};

const LEVELS: Level[] = [
  {
    label: "Rare",
    range: "49–52°C",
    gradient: "linear-gradient(135deg, #8a2a12 0%, #C1440E 55%, #7a2c18 100%)",
  },
  {
    label: "Medium Rare",
    range: "54–57°C",
    gradient: "linear-gradient(135deg, #a8471f 0%, #c1743a 55%, #8a4a26 100%)",
  },
  {
    label: "Medium",
    range: "60–63°C",
    gradient: "linear-gradient(135deg, #a9713b 0%, #B08944 55%, #8c6a35 100%)",
  },
  {
    label: "Medium Well",
    range: "65–68°C",
    gradient: "linear-gradient(135deg, #b89a63 0%, #cdb488 55%, #a68e63 100%)",
  },
];

export default function Doneness() {
  return (
    <section className="border-t border-char bg-ink px-6 py-28 sm:px-12 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <span className="kicker">Шкала прожарки</span>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium text-bone sm:text-4xl">
          Степень — это температура, а не мнение
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((level) => (
            <div key={level.label} className="flex flex-col">
              <div
                className="h-40 w-full sm:h-52"
                style={{ background: level.gradient }}
                aria-hidden="true"
              />
              <div className="mt-4 border-t border-char pt-3">
                <p className="font-display text-lg text-bone">
                  {level.label}
                </p>
                <p className="data-tag mt-1">{level.range}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
