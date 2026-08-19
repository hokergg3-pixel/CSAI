import { sfx } from "../lib/sound";
import { IcCheck, IcShield, IcTrophy, IcX } from "./Icons";

const AVATAR =
  "https://image.qwenlm.ai/generated-images/e581ca67-a18d-4578-a407-cc8f5cd4707f/_result.png";

const RECENT: { w: boolean; score: string; map: string }[] = [
  { w: true, score: "13:7", map: "Dust II" },
  { w: true, score: "13:10", map: "Mirage" },
  { w: false, score: "9:13", map: "Inferno" },
  { w: true, score: "13:4", map: "Dust II" },
  { w: true, score: "16:14", map: "Mirage" },
  { w: false, score: "11:13", map: "Inferno" },
  { w: true, score: "13:8", map: "Dust II" },
  { w: false, score: "5:13", map: "Mirage" },
  { w: true, score: "13:11", map: "Inferno" },
  { w: true, score: "13:9", map: "Dust II" },
];

export default function PlayerCard() {
  return (
    <aside className="anim-rise panel fixed left-5 top-24 z-20 hidden w-[302px] select-none flex-col md:flex" style={{ animationDelay: "0.15s" }}>
      {/* Шапка */}
      <div className="flex items-center justify-between border-b border-line/70 px-4 py-3">
        <span className="panel-label">Профиль</span>
        <span className="rounded-[2px] border border-org/40 bg-org/10 px-2 py-0.5 font-display text-[11px] tracking-widest text-org2">
          УР. 40
        </span>
      </div>

      {/* Игрок */}
      <div className="flex items-center gap-3.5 px-4 pt-4">
        <div className="relative shrink-0">
          <img src={AVATAR} alt="Аватар" className="h-[62px] w-[62px] rounded-[3px] border border-line object-cover" />
          <span className="absolute -bottom-1.5 -right-1.5 rounded-[2px] bg-org px-1.5 py-px font-display text-[11px] leading-tight text-[#221503] shadow-[0_2px_8px_rgba(232,163,61,0.5)]">
            40
          </span>
          <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-grn shadow-[0_0_8px_rgba(69,217,126,0.9)]" />
        </div>
        <div className="min-w-0">
          <div className="truncate font-display text-[15px] tracking-wide text-white">NEURO_STRIKER</div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-[2px] border border-grn/35 bg-grn/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-grn">
              <IcShield className="h-3 w-3" /> Прайм
            </span>
            <span className="rounded-[2px] border border-org/35 bg-org/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-org2">
              Альфа
            </span>
          </div>
        </div>
      </div>

      {/* XP */}
      <div className="px-4 pb-4 pt-3.5">
        <div className="flex items-baseline justify-between text-[11px] font-semibold text-mut">
          <span className="uppercase tracking-[0.18em]">Опыт службы</span>
          <span className="tabular-nums text-txt">3 120 / 5 000</span>
        </div>
        <div className="mt-1.5 h-[6px] overflow-hidden rounded-[2px] bg-line/70">
          <div
            className="h-full rounded-[2px] bg-gradient-to-r from-[#cf8a22] via-org to-org2 shadow-[0_0_10px_rgba(232,163,61,0.6)]"
            style={{ width: "62%", animation: "kf-xp 1.4s 0.5s cubic-bezier(0.22,0.9,0.3,1) both" }}
          />
        </div>
      </div>

      {/* Рейтинг */}
      <div className="border-t border-line/70 px-4 py-3.5">
        <div className="flex items-center justify-between">
          <span className="panel-label flex items-center gap-1.5"><IcTrophy className="h-3.5 w-3.5" /> Премьер-рейтинг</span>
          <span className="rounded-[2px] bg-grn/10 px-1.5 py-0.5 text-[10px] font-bold text-grn">▲ 128</span>
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-[27px] leading-none text-pur [text-shadow:0_0_18px_rgba(177,109,255,0.45)]">15 420</span>
          <span className="text-[11px] font-medium text-dim">топ 7% региона</span>
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-3 divide-x divide-line/70 border-t border-line/70 text-center">
        {[
          ["54%", "Победы"],
          ["1.12", "K/D"],
          ["47%", "В голову"],
        ].map(([v, l]) => (
          <div key={l} className="px-2 py-2.5 transition-colors hover:bg-white/[0.03]">
            <div className="font-display text-[15px] text-white">{v}</div>
            <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-dim">{l}</div>
          </div>
        ))}
      </div>

      {/* Последние матчи */}
      <div className="border-t border-line/70 px-4 py-3">
        <div className="panel-label mb-2">Последние матчи</div>
        <div className="flex gap-[5px]">
          {RECENT.map((m, i) => (
            <div
              key={i}
              title={`${m.w ? "Победа" : "Поражение"} ${m.score} · ${m.map}`}
              onMouseEnter={() => sfx.hover()}
              className={`grid h-5 flex-1 cursor-default place-items-center rounded-[2px] border transition-transform hover:-translate-y-0.5 ${
                m.w ? "border-grn/45 bg-grn/15 text-grn" : "border-red/45 bg-red/15 text-red"
              }`}
            >
              {m.w ? <IcCheck className="h-3 w-3" /> : <IcX className="h-3 w-3" />}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
