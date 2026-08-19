import { useState } from "react";
import { sfx } from "../lib/sound";
import {
  IcBomb, IcCheck, IcCrown, IcSearch, IcShield, IcSkull, IcUsers, IcMap,
} from "./Icons";

export const IMG_DUST =
  "https://image.qwenlm.ai/generated-images/c559da2b-7680-478c-a0c9-8999767e1718/_result.png";
export const IMG_MIRAGE =
  "https://image.qwenlm.ai/generated-images/4f67183e-a08d-41be-8071-0eb7417c281a/_result.png";
export const IMG_INFERNO =
  "https://image.qwenlm.ai/generated-images/efb0548a-da34-4a5f-8bb1-5f3e338aab5c/_result.png";

export type ModeId = "premier" | "comp" | "wingman" | "casual" | "dm";

const MODES: { id: ModeId; name: string; desc: string; icon: (p: { className?: string }) => JSX.Element }[] = [
  { id: "premier", name: "Премьер", desc: "Рейтинг · MR12 · 5×5", icon: IcCrown },
  { id: "comp", name: "Соревновательный", desc: "MR12 · 5×5", icon: IcBomb },
  { id: "wingman", name: "Напарники", desc: "MR12 · 2×2", icon: IcUsers },
  { id: "casual", name: "Казуальный", desc: "MR12 · 10×10", icon: IcShield },
  { id: "dm", name: "Бой насмерть", desc: "10 мин · FFA", icon: IcSkull },
];

const MAPS = [
  { id: "dust", name: "Dust II", img: IMG_DUST },
  { id: "mirage", name: "Mirage", img: IMG_MIRAGE },
  { id: "inferno", name: "Inferno", img: IMG_INFERNO },
];

type PanelProps = {
  onStart: (modeName: string, mapName: string) => void;
  onClose: () => void;
};

export function PlayPanel({ onStart, onClose }: PanelProps) {
  const [mode, setMode] = useState<ModeId>("premier");
  const [map, setMap] = useState("mirage");

  const modeName = MODES.find((m) => m.id === mode)!.name;
  const mapName = mode === "premier" ? "Премьер-пул" : MAPS.find((m) => m.id === map)!.name;

  return (
    <div className="anim-drop panel fixed left-1/2 top-[7.9rem] z-30 max-h-[calc(100vh-9rem)] w-[860px] max-w-[94vw] -translate-x-1/2 overflow-y-auto select-none">
      <div className="grid md:grid-cols-[252px_1fr]">
        {/* Режимы */}
        <div className="border-b border-line/70 md:border-b-0 md:border-r">
          <div className="panel-label px-4 pb-1 pt-3.5">Режим игры</div>
          <div className="pb-2">
            {MODES.map((m) => {
              const Icon = m.icon;
              const sel = m.id === mode;
              return (
                <button
                  key={m.id}
                  onClick={() => { sfx.tab(); setMode(m.id); }}
                  onMouseEnter={() => sfx.hover()}
                  className={`flex w-full cursor-pointer items-center gap-3 border-l-2 px-4 py-[11px] text-left transition-all duration-150 ${
                    sel ? "border-org bg-org/[0.09] text-white" : "border-transparent text-mut hover:bg-white/[0.04] hover:text-txt"
                  }`}
                >
                  <Icon className={`h-[18px] w-[18px] shrink-0 ${sel ? "text-org" : ""}`} />
                  <span>
                    <span className="block text-[13px] font-bold leading-tight">{m.name}</span>
                    <span className={`block text-[10.5px] font-medium tracking-wide ${sel ? "text-org2/80" : "text-dim"}`}>{m.desc}</span>
                  </span>
                  {sel && <IcCheck className="ml-auto h-3.5 w-3.5 shrink-0 text-org" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Карты */}
        <div className="flex flex-col">
          <div className="panel-label flex items-center gap-1.5 px-4 pb-1 pt-3.5">
            <IcMap className="h-3.5 w-3.5" /> Карта
          </div>
          <div className={`grid gap-3 p-4 pb-3 ${mode === "premier" ? "grid-cols-1" : "grid-cols-3"}`}>
            {mode === "premier" ? (
              <div className="relative h-[124px] cursor-pointer overflow-hidden rounded-[3px] border-2 border-org">
                <img src={IMG_DUST} alt="" className="h-full w-full object-cover opacity-80" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c1016]/95 via-[#0c1016]/55 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-center px-4">
                  <span className="flex items-center gap-2 font-display text-[15px] text-white"><IcCrown className="h-4 w-4 text-org" /> Премьер-пул</span>
                  <span className="mt-1 text-[11px] text-mut">Одна случайная карта из активного пула. Запреты карт — как в CS2.</span>
                </div>
                <span className="absolute right-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-[2px] bg-org text-[#221503]"><IcCheck className="h-3.5 w-3.5" /></span>
              </div>
            ) : (
              MAPS.map((mp) => {
                const sel = mp.id === map;
                return (
                  <button
                    key={mp.id}
                    onClick={() => { sfx.tab(); setMap(mp.id); }}
                    onMouseEnter={() => sfx.hover()}
                    className={`group relative h-[104px] cursor-pointer overflow-hidden rounded-[3px] border-2 transition-all duration-150 ${
                      sel ? "border-org shadow-[0_0_24px_-6px_rgba(232,163,61,0.55)]" : "border-transparent opacity-80 hover:opacity-100 hover:border-line"
                    }`}
                  >
                    <img src={mp.img} alt={mp.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.07]" draggable={false} />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0d12] to-transparent px-2.5 pb-1.5 pt-6 text-left font-display text-[13px] text-white">
                      {mp.name}
                    </span>
                    {sel && (
                      <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-[2px] bg-org text-[#221503] shadow-[0_2px_10px_rgba(232,163,61,0.6)]">
                        <IcCheck className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Футер */}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/70 px-4 py-3">
            <span className="hidden text-[11px] font-medium tracking-wide text-mut sm:block">
              {modeName} <span className="text-dim">·</span> {mapName} <span className="text-dim">·</span>{" "}
              <span className="text-grn">онлайн: 1 204 887</span>
            </span>
            <div className="ml-auto flex items-center gap-2.5">
              <button className="btn-ghost px-4 py-2.5 text-[12px]" onClick={() => { sfx.close(); onClose(); }} onMouseEnter={() => sfx.hover()}>
                Закрыть
              </button>
              <button
                className="btn-org flex items-center gap-2.5 px-8 py-2.5 text-[14px]"
                onClick={() => { sfx.open(); onStart(modeName, mapName); }}
                onMouseEnter={() => sfx.hover()}
              >
                <IcSearch className="h-4 w-4" /> Начать поиск
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Очередь матчмейкинга ---------- */

export function fmtTime(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

type QueueProps = {
  found: boolean;
  modeName: string;
  mapName: string;
  seconds: number;
  players: number;
  slots: number;
  acceptIn: number;
  onCancel: () => void;
  onAccept: () => void;
};

export function QueueOverlay({ found, modeName, mapName, seconds, players, slots, acceptIn, onCancel, onAccept }: QueueProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/85 backdrop-blur-[7px]">
      <div className={`panel flex w-[500px] max-w-[92vw] flex-col items-center px-10 py-9 ${found ? "anim-found" : "anim-rise"}`}>
        {!found ? (
          <>
            <div className="relative h-28 w-28">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-line" style={{ animation: "kf-spin-rev 9s linear infinite" }}>
                <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 10" />
              </svg>
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-org" style={{ animation: "kf-spin 1.5s linear infinite" }}>
                <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="70 160" />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display text-[22px] tabular-nums text-white">
                {fmtTime(seconds)}
              </span>
            </div>

            <h2 className="mt-5 font-display text-[20px] tracking-[0.06em] text-white">Поиск матча</h2>
            <p className="mt-1 text-[12.5px] font-medium tracking-wide text-mut">
              {modeName} <span className="text-dim">·</span> {mapName}
            </p>

            <div className="mt-5 flex items-center gap-[7px]">
              {Array.from({ length: slots }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3.5 w-3.5 rounded-[2px] transition-all duration-300 ${
                    i < players ? "scale-110 bg-org shadow-[0_0_10px_rgba(232,163,61,0.7)]" : "bg-line"
                  }`}
                />
              ))}
              <span className="ml-2 text-[12px] font-bold tabular-nums text-txt">
                Игроки {players}/{slots}
              </span>
            </div>

            <p className="mt-6 text-center text-[11px] leading-relaxed text-dim">
              Подбираем соперников вашего рейтинга.<br />Отмена в любой момент — рейтинг не пострадает.
            </p>

            <button className="btn-ghost mt-6 px-8 py-2.5 text-[12px]" onClick={() => { sfx.close(); onCancel(); }} onMouseEnter={() => sfx.hover()}>
              Отменить поиск
            </button>
          </>
        ) : (
          <>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.4em] text-grn/80">Готовность</span>
            <h2 className="mt-2 font-display text-[30px] tracking-[0.04em] text-grn [text-shadow:0_0_30px_rgba(69,217,126,0.5)]">
              МАТЧ НАЙДЕН
            </h2>
            <p className="mt-1.5 text-[12.5px] font-medium tracking-wide text-mut">
              {modeName} <span className="text-dim">·</span> {mapName} <span className="text-dim">·</span> поиск занял {fmtTime(seconds)}
            </p>

            <div className="mt-6 h-[6px] w-full overflow-hidden rounded-[2px] bg-line/70">
              <div className="h-full rounded-[2px] bg-grn transition-[width] duration-1000 ease-linear" style={{ width: `${(acceptIn / 10) * 100}%` }} />
            </div>
            <div className="mt-2 flex w-full items-center justify-between text-[11px] font-semibold text-mut">
              <span className="tabular-nums">Приняли: {players}/{slots}</span>
              <span className="tabular-nums" style={{ animation: "kf-blink 1s infinite" }}>автоотклонение через {acceptIn} c</span>
            </div>

            <button
              className="mt-6 w-full cursor-pointer rounded-[3px] border border-grn/60 bg-gradient-to-b from-[#5ce895] to-[#2ea860] px-8 py-3.5 font-display text-[17px] uppercase tracking-[0.16em] text-[#04160b] shadow-[0_10px_34px_-8px_rgba(69,217,126,0.65)] transition-all hover:brightness-110 active:scale-[0.99]"
              style={{ animation: "kf-pulse-grn 1.6s ease-out infinite" }}
              onClick={() => { sfx.click(); onAccept(); }}
              onMouseEnter={() => sfx.hover()}
            >
              Принять
            </button>
          </>
        )}
      </div>
    </div>
  );
}
