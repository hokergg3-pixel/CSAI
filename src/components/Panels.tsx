import type { ReactNode } from "react";
import { sfx } from "../lib/sound";
import { IcCube, IcEye, IcX } from "./Icons";
import { IMG_DUST, IMG_INFERNO, IMG_MIRAGE } from "./PlayPanel";

const IMG_OP =
  "https://image.qwenlm.ai/generated-images/66e37159-2f17-49c4-94e0-960d4bbcc383/_result.png";
const IMG_CASE =
  "https://image.qwenlm.ai/generated-images/8c272094-a1c9-4420-a6ac-f52be9642b89/_result.png";
const IMG_AVATAR =
  "https://image.qwenlm.ai/generated-images/e581ca67-a18d-4578-a407-cc8f5cd4707f/_result.png";

function SlideOver({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <aside className="anim-slide-r fixed bottom-10 right-0 top-16 z-20 flex w-[400px] max-w-[92vw] flex-col border-l border-line/80 bg-gradient-to-b from-[#121822]/97 to-[#0b0f15]/98 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-line/70 px-4 py-3">
        <h2 className="font-display text-[15px] tracking-[0.08em] text-white">{title}</h2>
        <button className="icon-btn" onClick={() => { sfx.close(); onClose(); }} onMouseEnter={() => sfx.hover()} aria-label="Закрыть">
          <IcX className="h-4 w-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">{children}</div>
    </aside>
  );
}

/* ---------- СМОТРЕТЬ ---------- */

const MATCHES = [
  { map: "Dust II", mode: "Премьер", score: "13 : 7", win: true, when: "Сегодня, 13:41", img: IMG_DUST },
  { map: "Mirage", mode: "Премьер", score: "13 : 10", win: true, when: "Вчера, 22:15", img: IMG_MIRAGE },
  { map: "Inferno", mode: "Соревновательный", score: "9 : 13", win: false, when: "2 дня назад", img: IMG_INFERNO },
];

export function WatchPanel({ onClose, onReplay }: { onClose: () => void; onReplay: (m: string) => void }) {
  return (
    <SlideOver title="СМОТРЕТЬ" onClose={onClose}>
      <div className="panel-label mb-2.5">Недавние матчи</div>
      <div className="flex flex-col gap-2.5">
        {MATCHES.map((m) => (
          <button
            key={m.map + m.when}
            className="group flex cursor-pointer items-center gap-3 rounded-[3px] border border-line/70 bg-panel/60 p-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-org/50"
            onClick={() => { sfx.click(); onReplay(`${m.mode} · ${m.map}`); }}
            onMouseEnter={() => sfx.hover()}
          >
            <span className="relative block h-[46px] w-[74px] shrink-0 overflow-hidden rounded-[2px]">
              <img src={m.img} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" draggable={false} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-bold text-txt group-hover:text-white">{m.mode} · {m.map}</span>
              <span className="mt-0.5 block text-[10.5px] font-medium text-dim">{m.when}</span>
            </span>
            <span className="text-right">
              <span className="block font-display text-[14px] tabular-nums text-white">{m.score}</span>
              <span className={`mt-0.5 inline-block rounded-[2px] px-1.5 py-px text-[9px] font-extrabold uppercase tracking-wider ${m.win ? "bg-grn/15 text-grn" : "bg-red/15 text-red"}`}>
                {m.win ? "Победа" : "Поражение"}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-[3px] border border-line/60 bg-ink2/70 p-3">
        <IcEye className="mt-0.5 h-4 w-4 shrink-0 text-org" />
        <p className="text-[11px] leading-relaxed text-mut">
          GOTV-трансляции, повторы матчей и «Калейдоскоп» убийств появятся в сборке <span className="font-bold text-org2">0.2</span>.
        </p>
      </div>
    </SlideOver>
  );
}

/* ---------- МАГАЗИН ---------- */

const GOODS = [
  { name: "Кейс «Сингулярность»", type: "Кейс · 17 предметов", price: "289", img: IMG_CASE },
  { name: "Кейс операции «Нейросеть»", type: "Кейс · 19 предметов", price: "349", img: IMG_OP },
  { name: "Капсула наклеек CSAI", type: "Капсула · 5 наклеек", price: "99", img: null, icon: true },
  { name: "Набор агента «Нейро»", type: "Агент · CT", price: "199", img: IMG_AVATAR },
];

export function StorePanel({ onClose, onBuy }: { onClose: () => void; onBuy: (n: string) => void }) {
  return (
    <SlideOver title="МАГАЗИН" onClose={onClose}>
      <div className="mb-3 flex items-center justify-between rounded-[3px] border border-org/30 bg-org/[0.07] px-3.5 py-2.5">
        <span className="text-[12px] font-semibold text-mut">Баланс</span>
        <span className="font-display text-[15px] text-org2">◈ 1 250</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {GOODS.map((g) => (
          <div
            key={g.name}
            className="group cursor-pointer overflow-hidden rounded-[3px] border border-line/80 bg-panel transition-all hover:-translate-y-1 hover:border-org/55 hover:shadow-[0_16px_44px_-16px_rgba(232,163,61,0.4)]"
            onClick={() => { sfx.click(); onBuy(g.name); }}
            onMouseEnter={() => sfx.hover()}
          >
            <div className="relative h-[92px] overflow-hidden">
              {g.img ? (
                <img src={g.img} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]" draggable={false} />
              ) : (
                <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_120%,rgba(232,163,61,0.35),#10151c_70%)]">
                  <IcCube className="h-9 w-9 text-org transition-transform duration-500 group-hover:rotate-[18deg] group-hover:scale-110" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f15] to-transparent" />
            </div>
            <div className="p-2.5">
              <div className="truncate text-[12px] font-bold text-txt group-hover:text-white">{g.name}</div>
              <div className="mt-0.5 text-[10px] font-medium text-dim">{g.type}</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-display text-[13px] text-org2">◈ {g.price}</span>
                <span className="rounded-[2px] border border-line bg-white/[0.04] px-2 py-1 text-[9.5px] font-extrabold uppercase tracking-wider text-mut transition-colors group-hover:border-org/50 group-hover:text-org2">
                  Купить
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-[10.5px] font-medium text-dim">
        Покупки отключены в альфа-сборке · валюта тестовая
      </p>
    </SlideOver>
  );
}
