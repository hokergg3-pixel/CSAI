import { sfx } from "../lib/sound";
import { IcCrosshair, IcEye, IcHome, IcMute, IcPower, IcSound, IcGear, IcStore } from "./Icons";

export type Tab = "home" | "watch" | "store";

const TABS: { id: Tab; label: string; icon: (p: { className?: string }) => JSX.Element }[] = [
  { id: "home", label: "Главная", icon: IcHome },
  { id: "watch", label: "Смотреть", icon: IcEye },
  { id: "store", label: "Магазин", icon: IcStore },
];

type Props = {
  tab: Tab;
  onTab: (t: Tab) => void;
  onSettings: () => void;
  onExit: () => void;
  muted: boolean;
  onToggleMute: () => void;
};

export default function TopBar({ tab, onTab, onSettings, onExit, muted, onToggleMute }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="relative flex h-16 items-center border-b border-line/70 bg-gradient-to-b from-[#12161d]/95 to-[#0c1016]/80 px-5 backdrop-blur-md">
        {/* Логотип */}
        <button
          className="group flex cursor-pointer items-center gap-3"
          onClick={() => { sfx.click(); onTab("home"); }}
          onMouseEnter={() => sfx.hover()}
          title="CSAI — на главную"
        >
          <span className="relative grid h-10 w-10 place-items-center">
            <IcCrosshair className="h-9 w-9 text-org transition-transform duration-500 group-hover:rotate-90" />
            <span className="absolute inset-0 -z-10 rounded-full bg-org/20 blur-md transition-opacity opacity-0 group-hover:opacity-100" />
          </span>
          <span className="text-left leading-none">
            <span className="font-display text-[22px] tracking-[0.08em]">
              CS<span className="text-org">AI</span>
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.34em] text-dim">
              Alpha 0.1 · Neural Build
            </span>
          </span>
        </button>

        {/* Вкладки */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                className={`nav-tab flex items-center gap-2 ${tab === t.id ? "active" : ""}`}
                onClick={() => { sfx.tab(); onTab(t.id); }}
                onMouseEnter={() => sfx.hover()}
              >
                <Icon className="h-4 w-4 opacity-80" />
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* Правый блок */}
        <div className="ml-auto flex items-center gap-1.5">
          <button className="icon-btn" onClick={() => { sfx.click(); onToggleMute(); }} onMouseEnter={() => sfx.hover()} title={muted ? "Включить звук" : "Выключить звук"}>
            {muted ? <IcMute className="h-[18px] w-[18px]" /> : <IcSound className="h-[18px] w-[18px]" />}
          </button>
          <button className="icon-btn" onClick={() => { sfx.open(); onSettings(); }} onMouseEnter={() => sfx.hover()} title="Настройки">
            <IcGear className="h-[18px] w-[18px]" />
          </button>
          <span className="mx-1 h-6 w-px bg-line" />
          <button
            className="icon-btn hover:!text-red"
            onClick={() => { sfx.click(); onExit(); }}
            onMouseEnter={() => sfx.hover()}
            title="Выйти из игры"
          >
            <IcPower className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
