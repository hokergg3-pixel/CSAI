import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import TopBar, { type Tab } from "./components/TopBar";
import PlayerCard from "./components/PlayerCard";
import Showcase from "./components/Showcase";
import NewsPanel from "./components/NewsPanel";
import BottomBar from "./components/BottomBar";
import Toasts, { type Toast, type ToastKind } from "./components/Toasts";
import SettingsModal from "./components/SettingsModal";
import { PlayPanel, QueueOverlay } from "./components/PlayPanel";
import { StorePanel, WatchPanel } from "./components/Panels";
import Particles from "./components/Particles";
import { IcPlay } from "./components/Icons";
import { setMuted as setSndMuted, sfx } from "./lib/sound";

const BG_IMG =
  "https://image.qwenlm.ai/generated-images/9fd4bb97-b6e4-4684-9bf7-10060e5895cb/_result.png";

type QueueState = "idle" | "search" | "found";

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const toastId = useRef(0);

  const [tab, setTab] = useState<Tab>("home");
  const [playOpen, setPlayOpen] = useState(false);
  const [skinIdx, setSkinIdx] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [muted, setMutedState] = useState(false);

  const [queue, setQueue] = useState<QueueState>("idle");
  const [qMode, setQMode] = useState("Премьер");
  const [qMap, setQMap] = useState("Премьер-пул");
  const [qSlots, setQSlots] = useState(10);
  const [qSeconds, setQSeconds] = useState(0);
  const [qPlayers, setQPlayers] = useState(1);
  const [acceptIn, setAcceptIn] = useState(10);

  const [ping, setPing] = useState(24);
  const [online, setOnline] = useState(1_204_887);
  const [toasts, setToasts] = useState<Toast[]>([]);

  /* ---------- тосты ---------- */
  const pushToast = useCallback((kind: ToastKind, title: string, msg?: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-3), { id, kind, title, msg }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);

  /* ---------- матчмейкинг ---------- */
  const startSearch = (modeName: string, mapName: string) => {
    setQMode(modeName);
    setQMap(mapName);
    setQSlots(modeName === "Напарники" ? 4 : 10);
    setQSeconds(0);
    setQPlayers(1);
    setAcceptIn(10);
    setPlayOpen(false);
    setQueue("search");
  };

  const cancelQueue = useCallback(
    (msg?: string) => {
      setQueue("idle");
      sfx.close();
      pushToast("info", "Поиск отменён", msg);
    },
    [pushToast]
  );

  const acceptMatch = () => {
    setQueue("idle");
    sfx.error();
    pushToast(
      "err",
      "Сервер не отвечает",
      "Альфа-сборка 0.1: матчи ещё не подключены. Игра — следующая milestone."
    );
  };

  useEffect(() => {
    if (queue !== "search") return;
    const id = window.setInterval(() => {
      setQSeconds((s) => s + 1);
      setQPlayers((p) => (p < qSlots - 1 && Math.random() < 0.5 ? p + 1 : p));
    }, 1000);
    return () => window.clearInterval(id);
  }, [queue, qSlots]);

  useEffect(() => {
    if (queue === "search" && qSeconds >= 6 && qPlayers >= qSlots - 2) {
      setQueue("found");
      setQPlayers(Math.max(1, qSlots - 3));
      setAcceptIn(10);
      sfx.found();
    }
  }, [queue, qSeconds, qPlayers, qSlots]);

  useEffect(() => {
    if (queue !== "found") return;
    if (acceptIn <= 0) {
      setQueue("idle");
      sfx.error();
      pushToast("err", "Матч пропущен", "Вы не подтвердили готовность вовремя.");
      return;
    }
    const id = window.setTimeout(() => setAcceptIn((a) => a - 1), 1000);
    return () => window.clearTimeout(id);
  }, [queue, acceptIn, pushToast]);

  /* ---------- живые счётчики ---------- */
  useEffect(() => {
    const p = window.setInterval(() => setPing(18 + Math.floor(Math.random() * 18)), 3000);
    const o = window.setInterval(() => setOnline((v) => v + Math.floor(Math.random() * 900 - 350)), 2400);
    return () => { window.clearInterval(p); window.clearInterval(o); };
  }, []);

  /* ---------- Esc ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (settingsOpen) { sfx.close(); setSettingsOpen(false); return; }
      if (queue === "search") { cancelQueue(); return; }
      if (queue === "found") { setQueue("idle"); sfx.close(); pushToast("info", "Готовность отклонена", "Матч возвращён в поиск."); return; }
      if (playOpen) { sfx.close(); setPlayOpen(false); return; }
      if (tab !== "home") setTab("home");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [settingsOpen, queue, playOpen, tab, cancelQueue]);

  /* ---------- параллакс ---------- */
  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const mx = (e.clientX / window.innerWidth) * 2 - 1;
    const my = (e.clientY / window.innerHeight) * 2 - 1;
    el.style.setProperty("--mx", mx.toFixed(3));
    el.style.setProperty("--my", my.toFixed(3));
  };

  const toggleMute = () => {
    setMutedState((m) => {
      setSndMuted(!m);
      return !m;
    });
  };

  const onTab = (t: Tab) => {
    setTab(t);
    setPlayOpen(false);
    if (queue === "search") setQueue("idle");
  };

  return (
    <div ref={rootRef} onMouseMove={onMove} className="relative h-full w-full select-none overflow-hidden bg-ink font-body text-txt">
      {/* Фоновая диорама */}
      <div
        className="absolute -inset-3"
        style={{ transform: "translate3d(calc(var(--mx, 0) * -12px), calc(var(--my, 0) * -8px), 0)" }}
      >
        <img src={BG_IMG} alt="" className="h-full w-full object-cover opacity-60" draggable={false} />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,14,19,0.55)_62%,rgba(11,14,19,0.94)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e13]/80 via-transparent to-[#0b0e13]" />

      <Particles />

      {/* Световые лучи */}
      <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-[36%] bg-gradient-to-r from-transparent via-org/[0.05] to-transparent" style={{ animation: "kf-beam 16s linear infinite" }} />
        <div className="absolute left-0 top-0 h-full w-[28%] bg-gradient-to-r from-transparent via-blu/[0.045] to-transparent" style={{ animation: "kf-beam 22s 8s linear infinite" }} />
      </div>

      {/* Плёнка */}
      <div className="noise pointer-events-none absolute inset-0 z-[4]" />
      <div className="scanlines pointer-events-none absolute inset-0 z-[4] opacity-70" />

      <TopBar
        tab={tab}
        onTab={onTab}
        onSettings={() => setSettingsOpen(true)}
        onExit={() => {
          sfx.close();
          pushToast("info", "Выход из CSAI", "В релизе здесь закроется окно. Спасибо за тест!");
        }}
        muted={muted}
        onToggleMute={toggleMute}
      />

      {/* ГЛАВНАЯ */}
      {tab === "home" && (
        <>
          <PlayerCard />
          {!playOpen && <Showcase idx={skinIdx} onIdx={setSkinIdx} />}
          <NewsPanel onOpen={(t) => pushToast("info", t, "Статьи откроются в полной версии клиента.")} />
        </>
      )}

      {/* Кнопка ИГРАТЬ */}
      <div className="fixed left-1/2 top-[4.45rem] z-30 -translate-x-1/2">
        <button
          className={`btn-org flex items-center gap-3 px-12 py-3 text-[16px] ${playOpen ? "brightness-110" : ""}`}
          onClick={() => {
            sfx.open();
            setTab("home");
            setPlayOpen((o) => !o);
          }}
          onMouseEnter={() => sfx.hover()}
        >
          <IcPlay className="h-4.5 w-4.5" />
          Играть
        </button>
      </div>

      {playOpen && queue === "idle" && (
        <PlayPanel onStart={startSearch} onClose={() => setPlayOpen(false)} />
      )}

      {queue !== "idle" && (
        <QueueOverlay
          found={queue === "found"}
          modeName={qMode}
          mapName={qMap}
          seconds={qSeconds}
          players={qPlayers}
          slots={qSlots}
          acceptIn={acceptIn}
          onCancel={() => cancelQueue("Рейтинг не изменился.")}
          onAccept={acceptMatch}
        />
      )}

      {tab === "watch" && (
        <WatchPanel
          onClose={() => setTab("home")}
          onReplay={(m) => pushToast("info", "Повтор матча", `${m} — повторы появятся в сборке 0.2.`)}
        />
      )}
      {tab === "store" && (
        <StorePanel
          onClose={() => setTab("home")}
          onBuy={(n) => {
            sfx.error();
            pushToast("err", "Покупка отклонена", `${n}: магазин закрыт на время альфа-теста.`);
          }}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          onClose={() => setSettingsOpen(false)}
          onSave={() => {
            setSettingsOpen(false);
            pushToast("ok", "Настройки сохранены", "Применены к текущей сессии.");
          }}
          muted={muted}
          onToggleMute={toggleMute}
        />
      )}

      <BottomBar ping={ping} online={online} />
      <Toasts toasts={toasts} />
    </div>
  );
}
