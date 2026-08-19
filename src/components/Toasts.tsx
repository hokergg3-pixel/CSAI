import { IcCheck, IcChip, IcX } from "./Icons";

export type ToastKind = "ok" | "err" | "info";
export type Toast = { id: number; kind: ToastKind; title: string; msg?: string };

const STYLE: Record<ToastKind, { border: string; text: string }> = {
  ok: { border: "border-l-grn", text: "text-grn" },
  err: { border: "border-l-red", text: "text-red" },
  info: { border: "border-l-org", text: "text-org" },
};

export default function Toasts({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="pointer-events-none fixed right-4 top-20 z-[60] flex w-[330px] flex-col gap-2">
      {toasts.map((t) => {
        const s = STYLE[t.kind];
        const Icon = t.kind === "ok" ? IcCheck : t.kind === "err" ? IcX : IcChip;
        return (
          <div
            key={t.id}
            className={`anim-slide-r panel flex items-start gap-3 border-l-2 px-3.5 py-3 ${s.border}`}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${s.text}`} />
            <div className="min-w-0">
              <div className="text-[12.5px] font-bold leading-tight text-white">{t.title}</div>
              {t.msg && <div className="mt-0.5 text-[11px] leading-snug text-mut">{t.msg}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
