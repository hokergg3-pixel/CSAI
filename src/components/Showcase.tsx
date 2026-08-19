import { sfx } from "../lib/sound";
import { IcChevL, IcChevR } from "./Icons";

const WEAPON_IMG =
  "https://image.qwenlm.ai/generated-images/9e082cf2-f11f-444c-8459-520d72e03d08/_result.png";

export type Skin = {
  gun: string;
  skin: string;
  rarity: string;
  color: string;
  hue: number;
  wear: string;
  floatv: number;
};

export const SKINS: Skin[] = [
  { gun: "AK-47", skin: "Redline", rarity: "Засекреченное", color: "#eb4b4b", hue: 0, wear: "После полевых испытаний", floatv: 0.21 },
  { gun: "AWP", skin: "Asiimov", rarity: "Засекреченное", color: "#d32ce6", hue: 165, wear: "Поношенное", floatv: 0.44 },
  { gun: "M4A4", skin: "Neo-Noir", rarity: "Засекреченное", color: "#8847ff", hue: 265, wear: "Прямо с завода", floatv: 0.04 },
];

type Props = { idx: number; onIdx: (i: number) => void };

export default function Showcase({ idx, onIdx }: Props) {
  const item = SKINS[idx];
  const prev = () => { sfx.click(); onIdx((idx + SKINS.length - 1) % SKINS.length); };
  const next = () => { sfx.click(); onIdx((idx + 1) % SKINS.length); };

  return (
    <section className="pointer-events-none absolute left-1/2 top-[53%] z-10 w-[min(84vw,700px)] -translate-x-1/2 -translate-y-1/2 select-none lg:w-[min(42vw,680px)]">
      {/* Свечение за оружием */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[46%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-org/20 blur-[90px]" style={{ animation: "kf-glow 5s ease-in-out infinite" }} />

      {/* Параллакс от мыши */}
      <div style={{ transform: "translate3d(calc(var(--mx, 0) * 18px), calc(var(--my, 0) * 12px), 0)" }}>
        {/* Парение */}
        <div style={{ animation: "kf-float 6.5s ease-in-out infinite alternate" }}>
          <img
            key={idx}
            src={WEAPON_IMG}
            alt={`${item.gun} | ${item.skin}`}
            className="anim-found w-full cursor-crosshair mix-blend-screen drop-shadow-[0_36px_60px_rgba(0,0,0,0.6)] transition-[filter] duration-700"
            style={{ filter: `hue-rotate(${item.hue}deg) saturate(1.15) brightness(1.05)` }}
            draggable={false}
          />
        </div>
      </div>

      {/* Карточка предмета */}
      <div className="pointer-events-auto relative mx-auto -mt-2 w-fit">
        <div className="panel flex flex-col items-center px-9 py-3">
          <span className="text-[9px] font-bold uppercase tracking-[0.34em]" style={{ color: item.color }}>
            {item.rarity}
          </span>
          <span className="mt-1 font-display text-[17px] tracking-wide text-white">
            {item.gun} <span className="text-mut">|</span>{" "}
            <span style={{ color: item.color, textShadow: `0 0 16px ${item.color}55` }}>{item.skin}</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-wider text-dim">
            {item.wear} · Float {item.floatv.toFixed(2)}
          </span>
          <div className="mt-2 flex items-center gap-1.5">
            {SKINS.map((s, i) => (
              <button
                key={s.gun}
                onClick={() => { sfx.click(); onIdx(i); }}
                onMouseEnter={() => sfx.hover()}
                aria-label={s.gun}
                className={`h-[5px] cursor-pointer rounded-full transition-all duration-300 ${
                  i === idx ? "w-5 bg-org" : "w-[5px] bg-line hover:bg-mut"
                }`}
              />
            ))}
          </div>
        </div>

        <button className="icon-btn absolute -left-11 top-1/2 -translate-y-1/2 border border-line/70 bg-panel/80" onClick={prev} onMouseEnter={() => sfx.hover()} aria-label="Предыдущий предмет">
          <IcChevL className="h-4 w-4" />
        </button>
        <button className="icon-btn absolute -right-11 top-1/2 -translate-y-1/2 border border-line/70 bg-panel/80" onClick={next} onMouseEnter={() => sfx.hover()} aria-label="Следующий предмет">
          <IcChevR className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
