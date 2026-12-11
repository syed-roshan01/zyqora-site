import { useEffect, useRef, useState } from 'react';
import { Megaphone, Smartphone, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function Counter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * (1 - Math.pow(1 - progress, 3))));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, seen]);

  return (
    <span ref={ref} className="text-3xl sm:text-4xl md:text-5xl font-black tabular-nums bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const STATS: { end: number; label: string; icon: LucideIcon; tint: string }[] = [
  { end: 500000, label: 'Campaigns Sent', icon: Megaphone, tint: 'from-cyan-400 to-blue-500' },
  { end: 10000, label: 'Connected Devices', icon: Smartphone, tint: 'from-blue-500 to-violet-500' },
  { end: 50000000, label: 'Messages Delivered', icon: Send, tint: 'from-violet-500 to-fuchsia-500' },
];

export default function TrustSection() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-violet-950/10 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-3">By the numbers</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted by Thousands of Businesses
          </h2>
          <p className="text-base sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto px-4">
            Built for marketers, agencies, and businesses who rely on WhatsApp.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {STATS.map(({ end, label, icon: Icon, tint }) => (
            <div key={label} className="group relative">
              <div className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${tint} opacity-30 blur-sm transition-opacity duration-500 group-hover:opacity-70`} />
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07080c] p-6 text-center sm:p-8">
                <div className={`pointer-events-none absolute -top-16 left-1/2 h-32 w-48 -translate-x-1/2 rounded-full bg-gradient-to-b ${tint} opacity-20 blur-2xl`} />
                <div className={`relative mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tint} shadow-lg`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="relative"><Counter end={end} suffix="+" /></div>
                <p className="relative mt-2 text-sm text-gray-400 sm:text-base">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
