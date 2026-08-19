import { sfx } from "../lib/sound";
import { IcArrowR, IcBot } from "./Icons";

const IMG_OP =
  "https://image.qwenlm.ai/generated-images/66e37159-2f17-49c4-94e0-960d4bbcc383/_result.png";
const IMG_CASE =
  "https://image.qwenlm.ai/generated-images/8c272094-a1c9-4420-a6ac-f52be9642b89/_result.png";

type Props = { onOpen: (title: string) => void };

export default function NewsPanel({ onOpen }: Props) {
  const card =
    "group relative cursor-pointer overflow-hidden rounded-[3px] border border-line/80 bg-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-org/50 hover:shadow-[0_14px_40px_-14px_rgba(232,163,61,0.35)]";

  return (
    <aside className="anim-rise fixed right-5 top-24 z-20 hidden w-[300px] select-none flex-col gap-3 lg:flex" style={{ animationDelay: "0.28s" }}>
      <div className="flex items-center justify-between px-0.5">
        <span className="panel-label">Новости</span>
        <button
          className="flex cursor-pointer items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mut transition-colors hover:text-org2"
          onClick={() => { sfx.click(); onOpen("Все новости"); }}
          onMouseEnter={() => sfx.hover()}
        >
          Все <IcArrowR className="h-3.5 w-3.5" />
        </button>
      </div>

      <article className={card} onClick={() => { sfx.click(); onOpen("Операция «Нейросеть»"); }} onMouseEnter={() => sfx.hover()}>
        <div className="relative h-[118px] overflow-hidden">
          <img src={IMG_OP} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1016] via-transparent to-transparent" />
          <span className="absolute left-2 top-2 rounded-[2px] bg-org px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#221503]">Обновление</span>
        </div>
        <div className="p-3 pt-2">
          <h3 className="font-display text-[13px] leading-snug text-white transition-colors group-hover:text-org2">
            Операция «Нейросеть» уже здесь
          </h3>
          <p className="mt-1 text-[11px] leading-snug text-mut">
            4 миссии, боты-наставники с ИИ и эксклюзивные жетоны службы.
          </p>
          <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-wider text-dim">Сегодня · 14:02</span>
        </div>
      </article>

      <article className={card} onClick={() => { sfx.click(); onOpen("Кейс «Сингулярность»"); }} onMouseEnter={() => sfx.hover()}>
        <div className="relative h-[118px] overflow-hidden">
          <img src={IMG_CASE} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1016] via-transparent to-transparent" />
          <span className="absolute left-2 top-2 rounded-[2px] bg-blu px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#04121f]">Магазин</span>
        </div>
        <div className="p-3 pt-2">
          <h3 className="font-display text-[13px] leading-snug text-white transition-colors group-hover:text-org2">
            Кейс «Сингулярность» в магазине
          </h3>
          <p className="mt-1 text-[11px] leading-snug text-mut">
            17 скинов, выкованных нейросетью. Редчайший — AWP «Горизонт событий».
          </p>
          <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-wider text-dim">Вчера · 19:40</span>
        </div>
      </article>

      <article className={card} onClick={() => { sfx.click(); onOpen("Боты CSAI учатся на демках"); }} onMouseEnter={() => sfx.hover()}>
        <div className="flex items-start gap-2.5 p-3">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[3px] border border-org/35 bg-org/10 text-org">
            <IcBot className="h-4.5 w-4.5" />
          </span>
          <div>
            <h3 className="font-display text-[12.5px] leading-snug text-white transition-colors group-hover:text-org2">
              Боты CSAI теперь учатся на ваших демках
            </h3>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wider text-dim">Блог разработчиков · 3 дня назад</span>
          </div>
        </div>
      </article>
    </aside>
  );
}
