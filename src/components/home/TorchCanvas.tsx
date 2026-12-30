"use client";
import { useEffect, useRef } from "react";

const W = 960, H = 480, GW = 192, GH = 96;

/** Dibuja la señal; `body` es la placa y `lum` la parte luminiscente. */
function drawSign(body: string | null, lum: string) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  x.lineCap = x.lineJoin = "round";
  if (body) { x.fillStyle = body; x.fillRect(0, 0, W, H); }
  x.strokeStyle = x.fillStyle = lum;
  x.lineWidth = 7; x.strokeRect(14, 14, W - 28, H - 28);
  x.fillRect(74, 52, 356, 376);
  // Persona corriendo, recortada en la puerta
  x.save();
  x.translate(96, 78); x.scale(3.25, 3.25);
  if (body) x.strokeStyle = x.fillStyle = body; else x.globalCompositeOperation = "destination-out";
  const line = (d: string, w: number) => { x.lineWidth = w; x.stroke(new Path2D(d)); };
  x.beginPath(); x.arc(63, 15, 8.5, 0, 7); x.fill();
  line("M57 31 47 54", 14);
  line("M58 31 72 43 84 35M55 30 38 33 30 46", 7);
  line("M48 55 65 64 62 86M46 55 37 73 17 78", 9.5);
  x.restore();
  x.strokeStyle = lum; x.lineWidth = 56; x.lineCap = "butt"; x.lineJoin = "miter";
  x.stroke(new Path2D("M518 240H820M700 116 832 240 700 364"));
  return c;
}

/** Linterna sobre una señal: donde pasa la luz, el material se carga y luego la devuelve. */
export function TorchCanvas({ flash, className = "" }: { /** Cambia de valor para iluminar toda la placa. */ flash: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const flashRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const day = drawSign("#00704a", "#eaf2d0"), mask = drawSign(null, "#fff");
    const lit = document.createElement("canvas"); lit.width = W; lit.height = H;
    const lx = lit.getContext("2d")!;
    const low = document.createElement("canvas"); low.width = GW; low.height = GH;
    const gx = low.getContext("2d")!;
    const img = gx.createImageData(GW, GH);
    for (let i = 0; i < img.data.length; i += 4) img.data.set([125, 255, 166, 0], i);
    const charge = new Float32Array(GW * GH);
    const torch = { x: W / 2, y: H / 2, on: false };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = 0, visible = false, sweep = reduced ? -1 : 0, full = 0;
    if (reduced) charge.fill(0.85);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      let on = torch.on, tx = torch.x, ty = torch.y;
      if (sweep >= 0 && sweep < 1 && !on) {
        // Demostración: una pasada automática la primera vez que se ve
        sweep += dt / 2.8;
        on = true; tx = sweep * (W + 300) - 150; ty = H / 2 + Math.sin(sweep * 9) * 90;
      } else if (on) sweep = 1;
      if (full > 0) full -= dt;

      const R = 30, cx = (tx / W) * GW, cy = (ty / H) * GH;
      let energy = 0;
      for (let y = 0, i = 0; y < GH; y++) for (let x = 0; x < GW; x++, i++) {
        let c = charge[i];
        if (on) {
          const d2 = ((x - cx) ** 2 + (y - cy) ** 2) / (R * R);
          if (d2 < 1) c += (1 - c) * (1 - d2) * dt * 9;
        }
        if (full > 0) c += (1 - c) * dt * 7;
        // Cae deprisa al principio y despacio después
        c = Math.max(0, c - (c * c * 0.2 + 0.006) * dt);
        charge[i] = c; energy += c;
        img.data[i * 4 + 3] = c * 255;
      }
      gx.putImageData(img, 0, 0);

      ctx.globalCompositeOperation = "copy";
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
      ctx.drawImage(low, 0, 0, W, H);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = "destination-over";
      if (on || full > 0) {
        lx.globalCompositeOperation = "copy";
        if (full > 0) { lx.fillStyle = `rgb(0 0 0 / ${Math.min(1, full * 1.6)})`; lx.fillRect(0, 0, W, H); }
        else {
          const g = lx.createRadialGradient(tx, ty, 10, tx, ty, 170);
          g.addColorStop(0, "#000"); g.addColorStop(0.55, "rgb(0 0 0 / 0.75)"); g.addColorStop(1, "transparent");
          lx.fillStyle = g; lx.fillRect(0, 0, W, H);
        }
        lx.globalCompositeOperation = "source-in";
        lx.drawImage(day, 0, 0);
        // La luz de la linterna tapa el brillo mientras está encima
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(lit, 0, 0);
        ctx.globalCompositeOperation = "destination-over";
      }
      ctx.globalAlpha = 0.1; ctx.drawImage(day, 0, 0); ctx.globalAlpha = 1;

      const idle = !on && full <= 0 && (sweep < 0 || sweep >= 1) && (energy < 1 || reduced);
      raf = visible && !idle ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      torch.x = ((e.clientX - r.left) / r.width) * W; torch.y = ((e.clientY - r.top) / r.height) * H; torch.on = true; wake();
    };
    const off = () => { torch.on = false; };
    flashRef.current = () => { full = 0.9; sweep = 1; wake(); };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }, { threshold: 0.45 });
    io.observe(canvas);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointermove", move);
    for (const t of ["pointerleave", "pointercancel"] as const) canvas.addEventListener(t, off);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      canvas.removeEventListener("pointerdown", move); canvas.removeEventListener("pointermove", move);
      for (const t of ["pointerleave", "pointercancel"] as const) canvas.removeEventListener(t, off);
    };
  }, []);

  useEffect(() => { if (flash) flashRef.current(); }, [flash]);

  return <canvas ref={ref} width={W} height={H} role="img" aria-label="Señal de salida fotoluminiscente que brilla en las zonas por las que ha pasado la luz" className={`touch-pan-y ${className}`} />;
}
