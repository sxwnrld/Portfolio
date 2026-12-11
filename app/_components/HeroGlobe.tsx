"use client";

import { useEffect, useRef } from "react";

type Vec = [number, number, number];
type Mat = number[]; // matrice 3x3, ligne par ligne

const DEG = Math.PI / 180;
const SEGMENTS = 72; // points par cercle
const DEPTHS = 5; // niveaux de luminosité selon la profondeur
const PERSPECTIVE = 1200;
const ORBIT = 1.32; // rayon de l'orbite par rapport à la sphère (le canvas déborde de 16 % de chaque côté)
const SPIN_MS = 36000; // un tour de sphère
const ORBIT_MS = 14000; // un tour de satellite

const circle = (fn: (t: number) => Vec): Vec[] =>
  Array.from({ length: SEGMENTS + 1 }, (_, i) => fn((i / SEGMENTS) * Math.PI * 2));

// Méridiens tous les 20° et parallèles, calculés une seule fois (sphère de rayon 1)
const rings = [
  ...Array.from({ length: 9 }, (_, i) => {
    const a = i * 20 * DEG;
    return { strong: i === 0, pts: circle((t) => [Math.cos(t) * Math.cos(a), Math.sin(t), -Math.cos(t) * Math.sin(a)]) };
  }),
  ...[-60, -30, 0, 30, 60].map((lat) => {
    const r = Math.cos(lat * DEG);
    const y = -Math.sin(lat * DEG);
    return { strong: lat === 0, pts: circle((t) => [Math.cos(t) * r, y, Math.sin(t) * r]) };
  }),
];
const orbitRing = circle((t) => [Math.cos(t) * ORBIT, Math.sin(t) * ORBIT, 0]);

// Rotations avec les mêmes conventions que CSS (y vers le bas, z vers l'écran)
const rotX = (a: number): Mat => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)];
const rotY = (a: number): Mat => [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)];
const rotZ = (a: number): Mat => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0, 0, 0, 1];
const mul = (...ms: Mat[]) =>
  ms.reduce((A, B) => {
    const C = new Array(9).fill(0);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) for (let k = 0; k < 3; k++) C[r * 3 + c] += A[r * 3 + k] * B[k * 3 + c];
    return C;
  });
const apply = (m: Mat, [x, y, z]: Vec): Vec => [
  m[0] * x + m[1] * y + m[2] * z,
  m[3] * x + m[4] * y + m[5] * z,
  m[6] * x + m[7] * y + m[8] * z,
];

export default function HeroGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const followMouse = !reduced && window.matchMedia("(pointer: fine)").matches;
    const hero = canvas.closest("section");

    let size = 0;
    let spin = 0;
    let orbit = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const R = size / 2 / ORBIT;
      const c = size / 2;
      const ox = cur.x * 24;
      const oy = cur.y * 16;
      const tilt = mul(rotX(-cur.y * 16 * DEG), rotY(cur.x * 22 * DEG));
      const globe = mul(tilt, rotX(-16 * DEG), rotZ(14 * DEG), rotY(spin));
      const orb = mul(tilt, rotX(74 * DEG), rotY(-12 * DEG), rotZ(orbit));

      const project = (p: Vec) => {
        const s = PERSPECTIVE / (PERSPECTIVE - p[2] * R);
        return [c + ox + p[0] * R * s, c + oy + p[1] * R * s];
      };

      ctx.clearRect(0, 0, size, size);
      ctx.lineWidth = 1;

      // Chaque segment va dans un « seau » selon sa profondeur : l'arrière est plus sombre
      const paths = Array.from({ length: DEPTHS * 2 }, () => new Path2D());
      for (const ring of rings) {
        const pts = ring.pts.map((p) => apply(globe, p));
        for (let i = 0; i < SEGMENTS; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const depth = Math.min(DEPTHS - 1, Math.floor(((a[2] + b[2]) / 2 + 1) / 2 * DEPTHS));
          const path = paths[depth + (ring.strong ? DEPTHS : 0)];
          const [ax, ay] = project(a);
          const [bx, by] = project(b);
          path.moveTo(ax, ay);
          path.lineTo(bx, by);
        }
      }
      for (let d = 0; d < DEPTHS; d++) {
        const light = 0.2 + 0.8 * ((d + 1) / DEPTHS);
        ctx.strokeStyle = `rgba(157, 107, 255, ${0.4 * light})`;
        ctx.stroke(paths[d]);
        ctx.strokeStyle = `rgba(190, 160, 255, ${0.7 * light})`;
        ctx.stroke(paths[d + DEPTHS]);
      }

      // Orbite en pointillés
      const orbitPath = new Path2D();
      orbitRing.forEach((p, i) => {
        const [x, y] = project(apply(orb, p));
        if (i === 0) orbitPath.moveTo(x, y);
        else orbitPath.lineTo(x, y);
      });
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = "rgba(242, 241, 236, 0.16)";
      ctx.stroke(orbitPath);
      ctx.setLineDash([]);

      // Satellite : un halo en dégradé (moins coûteux qu'une ombre floue), atténué quand il passe derrière
      const sat = apply(orb, [0, -ORBIT, 0]);
      const [sx, sy] = project(sat);
      ctx.globalAlpha = sat[2] < 0 ? 0.45 : 1;
      const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, 16);
      halo.addColorStop(0, "rgba(157, 107, 255, 0.7)");
      halo.addColorStop(1, "rgba(157, 107, 255, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(sx - 16, sy - 16, 32, 32);
      ctx.fillStyle = "#9d6bff";
      ctx.beginPath();
      ctx.arc(sx, sy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      spin += (dt / SPIN_MS) * Math.PI * 2;
      orbit += (dt / ORBIT_MS) * Math.PI * 2;
      const ease = 1 - Math.pow(0.94, dt / 16.7);
      cur.x += (target.x - cur.x) * ease;
      cur.y += (target.y - cur.y) * ease;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || reduced) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    // Plus rien ne tourne (sphère et sol) quand le haut de page n'est plus visible
    const visibility = new IntersectionObserver(([entry]) => {
      hero?.classList.toggle("hero-paused", !entry.isIntersecting);
      if (entry.isIntersecting) start();
      else stop();
    });
    const resizer = new ResizeObserver(() => {
      resize();
      draw();
    });

    resize();
    draw();
    resizer.observe(canvas);
    visibility.observe(hero ?? canvas);
    if (followMouse) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stop();
      visibility.disconnect();
      resizer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="globe">
      <div className="globe-core" />
      <canvas ref={ref} className="globe-canvas" />
    </div>
  );
}
