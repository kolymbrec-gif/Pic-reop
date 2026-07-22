export default function Manifesto() {
  return (
    <section className="border-t border-char bg-ink px-6 py-28 sm:px-12 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <span className="kicker">Манифест</span>
        <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2">
          <p className="drop-cap font-body text-lg leading-relaxed text-bone/90 sm:text-xl">
            Рибай не готовят — с ним считаются. Порядок важнее рецепта:
            сначала выбор отруба и его выдержка, затем контакт с открытым
            огнём, затем тишина, в которой мясо возвращает себе сок, и только
            потом — срез. Пропущенный шаг нельзя компенсировать специями:
            приправа маскирует вкус, но не восстанавливает структуру.
          </p>
          <p className="font-body text-lg leading-relaxed text-bone/90 sm:text-xl">
            Мы не продаём вкус — мы охраняем последовательность, которая к
            нему приводит. Температура, время и покой не относятся к
            сервису, это условия. Без них рибай остаётся куском мяса на
            решётке. С ними — становится тем, ради чего стоит сидеть за
            столом до конца.
          </p>
        </div>
      </div>
    </section>
  );
}
