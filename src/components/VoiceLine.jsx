import { useEffect, useRef } from "react";

export default function VoiceLine({ progress }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;

    const draw = (t) => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const d = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
        canvas.width = Math.round(w * d);
        canvas.height = Math.round(h * d);
      }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const p = still ? 0.5 : progress.get();
      const voices = 1 + Math.floor(p * 6);

      for (let v = 0; v < voices; v++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const envelope = Math.sin((Math.PI * x) / w);
          const y = h / 2 + Math.sin(x * 0.012 * (1 + v * 0.2) + t * 0.002 + v)
            * (4 + p * h * 0.35) * envelope;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${20 + v * 38}, 95%, 65%, ${v === 0 ? 1 : 0.5})`;
        ctx.lineWidth = v === 0 ? 3 : 1.5;
        ctx.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [progress]);

  return <canvas ref={ref} aria-hidden="true" className="voice" />;
}