import { useState, type CSSProperties } from "react";
import { sfx } from "../lib/sound";
import { IcCrosshair, IcX } from "./Icons";

const CROSS_COLORS = ["#45d97e", "#e8a33d", "#5aa7e6", "#eb4b4b", "#ffffff"];

function Slider({
  label, value, min, max, step, onChange, fmt,
}: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; fmt: (v: number) => string;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className="py-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-txt">{label}</span>
        <span className="font-display text-[12px] tabular-nums text-org2">{fmt(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--fill": `${fill}%` } as CSSProperties}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}

function Toggle({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-[13px] font-semibold text-txt">{label}</span>
      <button
        className={`toggle ${on ? "on" : ""}`}
        onClick={() => { sfx.tab(); onToggle(); }}
        onMouseEnter={() => sfx.hover()}
        aria-label={label}
      />
    </div>
  );
}

type Props = {
  onClose: () => void;
  onSave: () => void;
  muted: boolean;
  onToggleMute: () => void;
};

export default function SettingsModal({ onClose, onSave, muted, onToggleMute }: Props) {
  const [shadows, setShadows] = useState("Высокие");
  const [blur, setBlur] = useState(true);
  const [fps, setFps] = useState(true);
  const [fx, setFx] = useState(70);
  const [music, setMusic] = useState(40);
  const [sens, setSens] = useState(1.4);
  const [xhair, setXhair] = useState(0);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center">
      <div className="absolute inset-0 bg-ink/85 backdrop-blur-[6px]" onClick={() => { sfx.close(); onClose(); }} />
      <div className="panel anim-found relative flex max-h-[88vh] w-[600px] max-w-[94vw] flex-col">
        <div className="flex items-center justify-between border-b border-line/70 px-5 py-3.5">
          <h2 className="font-display text-[16px] tracking-[0.06em] text-white">НАСТРОЙКИ</h2>
          <button className="icon-btn" onClick={() => { sfx.close(); onClose(); }} onMouseEnter={() => sfx.hover()} aria-label="Закрыть">
            <IcX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-2">
          <div className="panel-label pt-2">Графика</div>
          <div className="divide-y divide-line/50">
            <div className="flex items-center justify-between py-3">
              <span className="text-[13px] font-semibold text-txt">Качество теней</span>
              <select
                value={shadows}
                onChange={(e) => { sfx.tab(); setShadows(e.target.value); }}
                className="cursor-pointer rounded-[3px] border border-line bg-panel2 px-2.5 py-1.5 text-[12px] font-semibold text-txt outline-none transition-colors hover:border-mut focus:border-org"
              >
                {["Низкие", "Средние", "Высокие"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <Toggle label="Размытие в движении" on={blur} onToggle={() => setBlur(!blur)} />
            <Toggle label="Счётчик FPS" on={fps} onToggle={() => setFps(!fps)} />
          </div>

          <div className="panel-label pt-4">Звук</div>
          <div className="divide-y divide-line/50">
            <Slider label="Громкость эффектов" value={fx} min={0} max={100} step={1} onChange={setFx} fmt={(v) => `${v}%`} />
            <Slider label="Громкость музыки" value={music} min={0} max={100} step={1} onChange={setMusic} fmt={(v) => `${v}%`} />
            <Toggle label="Звуки интерфейса меню" on={!muted} onToggle={onToggleMute} />
          </div>

          <div className="panel-label pt-4">Игра</div>
          <div className="divide-y divide-line/50">
            <Slider label="Чувствительность мыши" value={sens} min={0.5} max={3} step={0.1} onChange={setSens} fmt={(v) => v.toFixed(1)} />
            <div className="flex items-center justify-between py-3">
              <span className="text-[13px] font-semibold text-txt">Цвет прицела</span>
              <div className="flex items-center gap-2">
                {CROSS_COLORS.map((c, i) => (
                  <button
                    key={c}
                    className={`h-6 w-6 cursor-pointer rounded-[3px] border-2 transition-transform hover:scale-110 ${i === xhair ? "border-white" : "border-line"}`}
                    style={{ background: `${c}26` }}
                    onClick={() => { sfx.tab(); setXhair(i); }}
                    onMouseEnter={() => sfx.hover()}
                    aria-label={`Цвет ${c}`}
                  />
                ))}
                <span
                  className="ml-1 grid h-7 w-7 place-items-center rounded-[3px] border border-line bg-ink transition-colors"
                  style={{ color: CROSS_COLORS[xhair] }}
                  title="Предпросмотр прицела"
                >
                  <IcCrosshair className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-line/70 px-5 py-3.5">
          <button className="btn-ghost px-5 py-2.5 text-[12px]" onClick={() => { sfx.close(); onClose(); }} onMouseEnter={() => sfx.hover()}>
            Отмена
          </button>
          <button className="btn-org px-7 py-2.5 text-[13px]" onClick={() => { sfx.click(); onSave(); }} onMouseEnter={() => sfx.hover()}>
            Применить
          </button>
        </div>
      </div>
    </div>
  );
}
