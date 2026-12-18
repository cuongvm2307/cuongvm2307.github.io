import { useEffect, useRef } from 'react';

type P3 = { x: number; y: number; z: number; vx: number; vy: number; vz: number; hue: number };

// A rotating wireframe cube (the "engine") wrapped in a drifting 3D neural mesh (the "AI").
export default function NeuralCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let t = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const count = window.innerWidth < 768 ? 55 : 110;
    const nodes: P3[] = Array.from({ length: count }, () => {
      const r = 260 + Math.random() * 260;
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(Math.random() * 2 - 1);
      return {
        x: r * Math.sin(b) * Math.cos(a),
        y: r * Math.sin(b) * Math.sin(a) * 0.7,
        z: r * Math.cos(b),
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        vz: (Math.random() - 0.5) * 0.25,
        hue: Math.random() < 0.5 ? 190 : 265
      };
    });

    const s = 110;
    const cube = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => ({ x: x * s, y: y * s, z: z * s }))));
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++) {
        const a = cube[i];
        const b = cube[j];
        const diff = (a.x !== b.x ? 1 : 0) + (a.y !== b.y ? 1 : 0) + (a.z !== b.z ? 1 : 0);
        if (diff === 1) edges.push([i, j]);
      }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const rotate = (p: { x: number; y: number; z: number }, ay: number, ax: number) => {
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const x = p.x * cy - p.z * sy;
      let z = p.x * sy + p.z * cy;
      const y = p.y * cx - z * sx;
      z = p.y * sx + z * cx;
      return { x, y, z };
    };

    const project = (p: { x: number; y: number; z: number }) => {
      const f = 700 / (700 + p.z);
      const cx = w > 1024 ? w * 0.76 : w * 0.5;
      const cy = w > 1024 ? h * 0.5 : h * 0.68;
      const scale = Math.min(1, w / 900);
      return { x: cx + p.x * f * scale, y: cy + p.y * f * scale, f };
    };

    const frame = () => {
      t += reduce ? 0 : 1;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      ctx.clearRect(0, 0, w, h);

      const ay = t * 0.0025 + mouse.x * 0.4;
      const ax = -0.35 + mouse.y * 0.25;

      const pts = nodes.map((n) => {
        if (!reduce) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;
          const d = Math.hypot(n.x, n.y, n.z);
          if (d > 560 || d < 200) {
            n.vx *= -1;
            n.vy *= -1;
            n.vz *= -1;
          }
        }
        return { ...project(rotate(n, ay * 0.6, ax)), hue: n.hue };
      });

      // neural links
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            const alpha = (1 - d / 110) * 0.35 * Math.min(a.f, b.f);
            ctx.strokeStyle = `hsla(${a.hue}, 90%, 65%, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // traveling pulses along some links
      const pulse = (t % 120) / 120;
      for (let i = 0; i < pts.length; i += 7) {
        const a = pts[i];
        const b = pts[(i * 13 + 5) % pts.length];
        if (Math.hypot(a.x - b.x, a.y - b.y) > 160) continue;
        const px = a.x + (b.x - a.x) * pulse;
        const py = a.y + (b.y - a.y) * pulse;
        ctx.fillStyle = `hsla(${a.hue}, 100%, 75%, 0.9)`;
        ctx.beginPath();
        ctx.arc(px, py, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of pts) {
        ctx.fillStyle = `hsla(${p.hue}, 95%, 70%, ${0.35 + p.f * 0.4})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4 * p.f + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // engine cube
      const cp = cube.map((c) => project(rotate(c, ay * 1.4 + 0.6, ax + 0.4 + Math.sin(t * 0.004) * 0.2)));
      ctx.lineWidth = 1.4;
      for (const [i, j] of edges) {
        const g = ctx.createLinearGradient(cp[i].x, cp[i].y, cp[j].x, cp[j].y);
        g.addColorStop(0, 'rgba(255,255,255,0.85)');
        g.addColorStop(1, 'rgba(125,211,252,0.55)');
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(cp[i].x, cp[i].y);
        ctx.lineTo(cp[j].x, cp[j].y);
        ctx.stroke();
      }
      // cube corners feed the mesh
      ctx.lineWidth = 0.6;
      cp.forEach((c, k) => {
        const n = pts[(k * 11) % pts.length];
        ctx.strokeStyle = 'rgba(167,139,250,0.18)';
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(c.x, c.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(frame);
    };

    resize();
    frame();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-60 md:opacity-100" />;
}
