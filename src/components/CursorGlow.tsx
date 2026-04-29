import { useEffect, useRef, useState } from 'react';

export default function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const lerped = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // hide on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };
    window.addEventListener('mousemove', onMove);

    const loop = () => {
      lerped.current.x += (pos.current.x - lerped.current.x) * 0.1;
      lerped.current.y += (pos.current.y - lerped.current.y) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${lerped.current.x - 220}px, ${lerped.current.y - 220}px)`;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []); // eslint-disable-line

  if (!visible) return null;

  return (
    <>
      {/* Precise dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-cyan-400 pointer-events-none z-[9999] mix-blend-screen opacity-80"
        style={{ willChange: 'transform' }}
      />
      {/* Soft ambient glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[440px] h-[440px] rounded-full pointer-events-none z-[9998]"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.07) 0%, rgba(139,92,246,0.045) 45%, transparent 70%)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
