import { useEffect, useState } from "react";
import { IcSignal } from "./Icons";

const TIPS = [
  "Совет: с ножом в руках передвижение на 4% быстрее",
  "Зажимайте Shift — шаги становятся бесшумными",
  "Боты CSAI анализируют ваши демки и подстраиваются под стиль игры",
  "Дымовая граната скрывает обзор 18 секунд",
  "Флешка ослепляет и союзников — проверено на себе",
  "В Премьере действует система запретов карт, как в CS2",
];

export default function BottomBar({ ping, online }: { ping: number; online: number }) {
  const [tip, setTip] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTip((t) => (t + 1) % TIPS.length), 6500);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="fixed inset-x-0 bottom-0 z-20 flex h-10 items-center gap-5 border-t border-line/70 bg-[#0a0d12]/92 px-5 text-[11px] font-medium tracking-wide backdrop-blur-md">
      <span className="flex items-center gap-2 text-dim">
        <span className="h-1.5 w-1.5 rounded-full bg-grn shadow-[0_0_8px_rgba(69,217,126,0.9)]" />
        СБОРКА 0.1.0 · 1437-CSAI · АЛЬФА
      </span>

      <span className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 text-mut md:flex">
        <span className="text-org">▸</span>
        <span key={tip} className="anim-rise">{TIPS[tip]}</span>
      </span>

      <span className="ml-auto flex items-center gap-4">
        <span className="flex items-center gap-1.5 text-txt" title="Задержка до сервера">
          <IcSignal className={`h-3.5 w-3.5 ${ping < 40 ? "text-grn" : "text-org"}`} />
          <span className="tabular-nums">{ping} мс</span>
        </span>
        <span className="hidden text-dim sm:block">СТОКГОЛЬМ</span>
        <span className="hidden h-3.5 w-px bg-line sm:block" />
        <span className="tabular-nums text-mut">
          <span className="font-bold text-grn">{online.toLocaleString("ru-RU")}</span> в сети
        </span>
      </span>
    </footer>
  );
}
