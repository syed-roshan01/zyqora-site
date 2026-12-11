import { useEffect, useRef } from 'react';

type Node = { x: number; y: number; vx: number; vy: number; r: number; h: number };
type Packet = { a: number; b: number; t: number; s: number; h: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; h: number };
type Comet = { x: number; y: number; vx: number; vy: number; life: number; h: number };

const HUES = [186, 200, 217, 240, 262]; // logo: cyan → blue → violet

/**
 * Full-bleed hero canvas: drifting node network, glowing "message packets" travelling along the links,
 * cursor attraction, comets, and a particle burst on click.
 */
export default function HeroFX({ host }: { host: React.RefObject<HTMLElement> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = host.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    let nodes: Node[] = [];
    const packets: Packet[] = [];
    const sparks: Spark[] = [];
    const comets: Comet[] = [];
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let visible = true;
    let lastPacket = 0;
    let lastComet = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = section.clientWidth;
      h = section.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(28, Math.min(85, Math.floor((w * h) / 17000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.8,
        h: HUES[Math.floor(Math.random() * HUES.length)],
      }));
    };

    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const onClick = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      for (let i = 0; i < 46; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = Math.random() * 5 + 1.5;
        sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, h: HUES[i % HUES.length] });
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);

      // nodes
      for (const n of nodes) {
        const dx = mouse.x - n.x, dy = mouse.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 190 && d > 1) { n.vx += (dx / d) * 0.012; n.vy += (dy / d) * 0.012; }
        n.vx *= 0.985; n.vy *= 0.985;
        n.x += n.vx; n.y += n.vy;
        if (n.x < -10) n.x = w + 10; if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10; if (n.y > h + 10) n.y = -10;
      }

      // links
      const LINK = 150;
      const links: [number, number][] = [];
      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < LINK) {
            const a = (1 - d / LINK) * 0.32;
            ctx.strokeStyle = `hsla(${(nodes[i].h + nodes[j].h) / 2},90%,65%,${a})`;
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
            if (d < LINK * 0.8) links.push([i, j]);
          }
        }
        // cursor links
        const dm = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
        if (dm < 190) {
          ctx.strokeStyle = `hsla(${nodes[i].h},95%,70%,${(1 - dm / 190) * 0.7})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          ctx.lineWidth = 0.7;
        }
      }

      // dots
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${n.h},95%,70%,0.85)`;
        ctx.shadowColor = `hsla(${n.h},95%,60%,0.9)`;
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // message packets travel along links
      if (now - lastPacket > 110 && links.length) {
        lastPacket = now;
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        packets.push({ a, b, t: 0, s: 0.012 + Math.random() * 0.016, h: HUES[Math.floor(Math.random() * HUES.length)] });
      }
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.t += p.s;
        if (p.t >= 1) { packets.splice(i, 1); continue; }
        const A = nodes[p.a], B = nodes[p.b];
        const x = A.x + (B.x - A.x) * p.t, y = A.y + (B.y - A.y) * p.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 12);
        g.addColorStop(0, `hsla(${p.h},100%,80%,0.95)`);
        g.addColorStop(1, `hsla(${p.h},100%,60%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
      }

      // comets
      if (now - lastComet > 2600) {
        lastComet = now;
        comets.push({ x: Math.random() * w * 0.7, y: -20, vx: 6 + Math.random() * 4, vy: 4 + Math.random() * 3, life: 1, h: HUES[Math.floor(Math.random() * HUES.length)] });
      }
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx; c.y += c.vy; c.life -= 0.006;
        if (c.life <= 0 || c.x > w + 50 || c.y > h + 50) { comets.splice(i, 1); continue; }
        const g = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * 14, c.y - c.vy * 14);
        g.addColorStop(0, `hsla(${c.h},100%,75%,${c.life})`);
        g.addColorStop(1, `hsla(${c.h},100%,70%,0)`);
        ctx.strokeStyle = g; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x - c.vx * 14, c.y - c.vy * 14); ctx.stroke();
      }

      // click sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vx *= 0.96; s.vy *= 0.96; s.vy += 0.04; s.life -= 0.02;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `hsla(${s.h},100%,70%,${s.life})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, 2.2 * s.life + 0.5, 0, Math.PI * 2); ctx.fill();
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(section);

    if (reduce) {
      frame(0);
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(frame);
      section.addEventListener('mousemove', onMove);
      section.addEventListener('mouseleave', onLeave);
      section.addEventListener('click', onClick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
      section.removeEventListener('click', onClick);
    };
  }, [host]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 -z-10" />;
}
