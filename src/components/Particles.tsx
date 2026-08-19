import { useEffect, useRef } from "react";

type P = {
  x: number; y: number; r: number;
  vx: number; vy: number;
  a: number; tw: number; ph: number;
};

/** Пылинки, медленно плывущие вверх — «воздух» меню. */
export default function Particles({ density = 70 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;

    let w = (cv.width = window.innerWidth);
    let h = (cv.height = window.innerHeight);

    const mk = (fromBottom = false): P => ({
      x: Math.random() * w,
      y: fromBottom ? h + 6 : Math.random() * h,
      r: 0.6 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(0.05 + Math.random() * 0.28),
      a: 0.08 + Math.random() * 0.38,
      tw: 0.5 + Math.random() * 2.2,
      ph: Math.random() * Math.PI * 2,
    });

    const ps: P[] = Array.from({ length: density }, () => mk());
    let raf = 0;
    let t = 0;
    let running = true;

    const onResize = () => {
      w = cv.width = window.innerWidth;
      h = cv.height = window.innerHeight;
    };
    const onVis = () => {
      running = document.visibilityState === "visible";
      if (running) loop();
    };

    const loop = () => {
      if (!running) return;
      t += 0.016;
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) ps[i] = mk(true);
        if (p.x < -8) p.x = w + 8;
        if (p.x > w + 8) p.x = -8;
        const al = p.a * (0.55 + 0.45 * Math.sin(t * p.tw + p.ph));
        g.beginPath();
        g.fillStyle = `rgba(235, 197, 140, ${al.toFixed(3)})`;
        g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        g.fill();
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    loop();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[2]" aria-hidden />;
}
