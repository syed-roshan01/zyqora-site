import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as RMouseEvent, ReactNode } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCheck,
  DollarSign,
  FileCheck2,
  Inbox,
  Layers,
  MessageCircle,
  Monitor,
  Send,
  ShoppingBag,
  Store,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import HeroFX from './api/HeroFX';
import InteractivePhone from './api/InteractivePhone';
import type { Mode } from './api/InteractivePhone';
import { WA_LINK, scrollToId } from './api/apiConfig';
import './api/api.css';

const MODES: { id: Mode; label: string; sub: string; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Zyqora Desktop', sub: 'No API · No per-message fees', icon: Monitor },
  { id: 'api', label: 'Official API', sub: 'Approved Meta Tech Provider', icon: BadgeCheck },
];

const audiences = [
  { icon: TrendingUp, title: 'Digital Marketers', desc: 'Scale outreach & boost conversions', gradient: 'from-cyan-500 to-blue-500', borderHover: 'hover:border-cyan-400/60', shadowHover: 'hover:shadow-[0_0_40px_rgba(6,182,212,0.25)]' },
  { icon: Users, title: 'Agencies', desc: 'Manage clients at scale', gradient: 'from-blue-500 to-sky-500', borderHover: 'hover:border-blue-400/60', shadowHover: 'hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]' },
  { icon: ShoppingBag, title: 'Ecommerce Stores', desc: 'Recover carts & drive repeat sales', gradient: 'from-teal-500 to-cyan-500', borderHover: 'hover:border-teal-400/60', shadowHover: 'hover:shadow-[0_0_40px_rgba(20,184,166,0.25)]' },
  { icon: Store, title: 'Local Businesses', desc: 'Fill appointments & grow loyalty', gradient: 'from-emerald-500 to-green-500', borderHover: 'hover:border-emerald-400/60', shadowHover: 'hover:shadow-[0_0_40px_rgba(52,211,153,0.25)]' },
  { icon: Target, title: 'Lead Gen Teams', desc: 'Qualify & nurture leads faster', gradient: 'from-sky-500 to-blue-500', borderHover: 'hover:border-sky-400/60', shadowHover: 'hover:shadow-[0_0_40px_rgba(56,189,248,0.25)]' },
];

const TAGS = [
  'No per-message fees',
  'Message unsaved numbers',
  'Multi-device automation',
  'Approved Meta Tech Provider',
  'Official Cloud API',
  'Template approval tracking',
  'Delivery & read reports',
  'Shared inbox',
  'Chatbot flows',
  'Opt-out management',
];

/* ───────── small helpers ───────── */

function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: RMouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.14}px, ${(e.clientY - (r.top + r.height / 2)) * 0.25}px)`;
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => { if (ref.current) ref.current.style.transform = ''; }} className={`transition-transform duration-200 ease-out ${className}`}>
      {children}
    </div>
  );
}

function Pills({ items }: { items: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
      {items.map((t) => (
        <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-[13px] font-medium text-gray-200 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
          {t}
        </span>
      ))}
    </div>
  );
}

const primaryBtn =
  'zq-btn-shine group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 whitespace-nowrap px-6 py-4 text-base font-semibold text-white sm:px-8 shadow-[0_0_50px_-6px_rgba(59,130,246,0.8)] transition-shadow hover:shadow-[0_0_70px_-4px_rgba(139,92,246,0.9)] sm:w-auto sm:min-w-[260px]';
const ghostBtn =
  'inline-flex w-full items-center justify-center rounded-xl border border-white/25 bg-white/[0.03] whitespace-nowrap px-6 py-4 text-base font-semibold text-white sm:px-8 backdrop-blur transition-all hover:border-cyan-400/60 hover:bg-cyan-400/10 sm:w-auto sm:min-w-[180px]';

/* ───────── Hero ───────── */

export default function Hero() {
  const host = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('desktop');
  const touched = useRef(false);

  // The scripted demo alternates between the two offers each time a run finishes, until the visitor takes over
  const nextOffer = () => {
    if (!touched.current) setMode((m) => (m === 'desktop' ? 'api' : 'desktop'));
  };

  const choose = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };

  // cursor-driven 3D tilt + parallax + spotlight
  useEffect(() => {
    const el = host.current;
    const st = stage.current;
    if (!el || !st || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      const overPhone = e.target instanceof Node && st.contains(e.target);
      st.style.setProperty('--ry', String(overPhone ? 0 : nx * 12));
      st.style.setProperty('--rx', String(overPhone ? 0 : -ny * 9));
      st.style.setProperty('--px', String(nx));
      st.style.setProperty('--py', String(ny));
      el.style.setProperty('--sx', `${e.clientX - r.left}px`);
      el.style.setProperty('--sy', `${e.clientY - r.top}px`);
    };
    el.addEventListener('mousemove', move);
    return () => el.removeEventListener('mousemove', move);
  }, []);

  const par = (k: number) => ({ transform: `translate3d(calc(var(--px, 0) * ${k}px), calc(var(--py, 0) * ${k * 0.7}px), 0)` });

  const layer = (m: Mode) => {
    const on = mode === m;
    return {
      className: `col-start-1 row-start-1 transition-all duration-700 ease-out ${on ? 'translate-y-0 opacity-100 blur-0' : 'pointer-events-none translate-y-4 opacity-0 blur-md'}`,
      'aria-hidden': !on,
      ...(on ? {} : ({ inert: '' } as Record<string, string>)),
    };
  };

  const chips =
    mode === 'desktop'
      ? [
          { icon: DollarSign, t: '₹0 per message', c: 'text-cyan-300', b: 'border-cyan-400/25' },
          { icon: Send, t: 'Unsaved numbers OK', c: 'text-sky-400', b: 'border-blue-400/25' },
          { icon: Layers, t: 'Multi-device', c: 'text-violet-300', b: 'border-violet-400/25' },
        ]
      : [
          { icon: FileCheck2, t: 'Template approved', c: 'text-cyan-300', b: 'border-cyan-400/25' },
          { icon: CheckCheck, t: 'Delivered & read', c: 'text-sky-400', b: 'border-blue-400/25' },
          { icon: Inbox, t: 'Reply lands in inbox', c: 'text-violet-300', b: 'border-violet-400/25' },
        ];

  return (
    <section ref={host} id="home" className="relative isolate overflow-hidden pt-28 sm:pt-32" style={{ ['--sx' as string]: '50%', ['--sy' as string]: '30%' }}>
      {/* layered background */}
      <div className="zq-grid absolute inset-0 -z-20" />
      <div className="zq-aurora absolute -left-24 -top-24 -z-20 h-[520px] w-[520px] rounded-full bg-cyan-500/25 blur-[120px]" />
      <div className="zq-aurora-b absolute right-[-6%] top-24 -z-20 h-[520px] w-[520px] rounded-full bg-violet-600/30 blur-[130px]" />
      <div className="zq-aurora absolute bottom-0 left-1/3 -z-20 h-[380px] w-[560px] rounded-full bg-blue-600/25 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'radial-gradient(520px circle at var(--sx) var(--sy), rgba(34,211,238,0.13), rgba(139,92,246,0.07) 45%, transparent 70%)' }} />
      <HeroFX host={host} />
      <div className="zq-scan pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-transparent via-cyan-400/[0.07] to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 sm:px-6 sm:pb-20 lg:grid-cols-[1.08fr_0.92fr]">
        {/* copy */}
        <div className="text-center lg:text-left">
          {/* mode switch */}
          <div role="tablist" aria-label="Choose your WhatsApp setup" className="relative mx-auto grid w-full max-w-md grid-cols-2 rounded-2xl border border-white/15 bg-black/50 p-1 backdrop-blur-md lg:mx-0">
            <span
              className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-xl bg-gradient-to-r from-cyan-400/90 via-blue-500/90 to-violet-500/90 shadow-[0_0_30px_-4px_rgba(59,130,246,0.9)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: mode === 'api' ? 'translateX(100%)' : 'translateX(0)' }}
            />
            {MODES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  role="tab"
                  aria-selected={mode === m.id}
                  onClick={() => choose(m.id)}
                  className={`relative z-10 flex flex-col items-center gap-0.5 rounded-xl px-3 py-2.5 transition-colors ${mode === m.id ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-sm font-bold"><Icon className="hidden h-4 w-4 min-[400px]:block" />{m.label}</span>
                  <span className={`hidden text-[10.5px] leading-tight min-[400px]:block ${mode === m.id ? 'text-white/85' : 'text-gray-500'}`}>{m.sub}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 grid">
            {/* DESKTOP offer (original zero-fee hero) */}
            <div {...layer('desktop')}>
              <h1 className="text-balance text-[2.2rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[2.5rem] xl:text-[2.95rem]">
                <span className="zq-word block" style={{ animationDelay: '0.1s' }}>Reach Thousands on WhatsApp —</span>
                <span className="zq-word block" style={{ animationDelay: '0.3s' }}><span className="zq-glitch inline-block"><span className="zq-text-gradient">No API. No Per-Message Fees.</span></span></span>
              </h1>
              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-gray-400 sm:text-lg lg:mx-0">
                Message unsaved numbers, automate replies and run chatbots, right from WhatsApp Web.
              </p>
              <Pills items={['No WhatsApp API', 'Unsaved numbers', 'Multi-device']} />
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
                <Magnetic className="w-full sm:w-auto"><a href="#download" className={primaryBtn}>Download Software<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href="#pricing" className={ghostBtn}>View Pricing</a></Magnetic>
              </div>
            </div>

            {/* OFFICIAL API offer */}
            <div {...layer('api')}>
              <h1 className="text-balance text-[2.2rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[2.5rem] xl:text-[2.95rem]">
                <span className="zq-word block" style={{ animationDelay: '0.25s' }}><span className="zq-glitch inline-block"><span className="zq-text-gradient">Official WhatsApp API</span></span></span>
                <span className="zq-word block" style={{ animationDelay: '0.4s' }}>made simple.</span>
              </h1>
              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-gray-400 sm:text-lg lg:mx-0">
                Sign in with Facebook, send Meta-approved templates and track every delivery and reply.
              </p>
              <Pills items={['Approved Meta Tech Provider', 'Official Cloud API']} />
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
                <Magnetic className="w-full sm:w-auto">
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                    <MessageCircle className="h-5 w-5" />Talk to us on WhatsApp<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <Magnetic className="w-full sm:w-auto"><button onClick={() => scrollToId('official-api')} className={ghostBtn}>See how it works</button></Magnetic>
              </div>
              <p className="mt-4 text-sm text-gray-500">Meta bills its fees directly to you. Zyqora doesn't hold that money.</p>
            </div>
          </div>
        </div>

        {/* phone stage */}
        <div ref={stage} className="relative mx-auto w-[300px] sm:w-[330px]" style={{ perspective: '1100px' }}>
          <div className="zq-spin absolute -inset-16 -z-10 rounded-full opacity-70 blur-3xl" style={{ background: 'conic-gradient(from 0deg, #22d3ee, #3b82f6, #8b5cf6, #22d3ee)' }} />
          <div className="zq-spin pointer-events-none absolute -inset-10 hidden rounded-full border border-dashed border-cyan-400/30 sm:block">
            <span className="absolute -top-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]"><MessageCircle className="h-3.5 w-3.5 text-black" /></span>
          </div>
          <div className="zq-spin-rev pointer-events-none absolute -inset-20 hidden rounded-full border border-violet-400/25 sm:block">
            <span className="absolute -bottom-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-violet-500 shadow-[0_0_20px_#8b5cf6]"><CheckCheck className="h-3.5 w-3.5 text-white" /></span>
            <span className="absolute left-0 top-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue-500 shadow-[0_0_18px_#3b82f6]"><Zap className="h-3 w-3 text-white" /></span>
          </div>

          {[{ l: '8%', d: '0s', t: 'Delivered' }, { l: '70%', d: '2.3s', t: 'Read' }, { l: '38%', d: '4.5s', t: 'Replied' }].map((r) => (
            <span key={r.t} className="zq-rise pointer-events-none absolute bottom-6 hidden rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold text-cyan-200 backdrop-blur sm:block" style={{ left: r.l, animationDelay: r.d }}>
              <CheckCheck className="mr-1 inline h-3 w-3" />{r.t}
            </span>
          ))}

          <div className="relative transition-transform duration-200 ease-out" style={{ transform: 'rotateY(calc(var(--ry, 0) * 1deg)) rotateX(calc(var(--rx, 0) * 1deg))', transformStyle: 'preserve-3d' }}>
            <div className="relative rounded-[2.6rem] border border-white/20 bg-gradient-to-b from-zinc-700 via-zinc-900 to-black p-2.5 shadow-[0_40px_100px_-20px_rgba(59,130,246,0.6),0_0_0_1px_rgba(255,255,255,0.05)]">
              <InteractivePhone key={mode} mode={mode} onInteract={() => { touched.current = true; }} onCycleEnd={nextOffer} />
              <div className="pointer-events-none absolute inset-2.5 rounded-[2.1rem] bg-gradient-to-br from-white/[0.08] via-transparent to-transparent" />
            </div>
          </div>

          {/* parallax chips */}
          {[
            { cls: '-left-4 top-24 xl:-left-24', k: -22, f: 'zq-float' },
            { cls: '-right-4 top-56 xl:-right-24', k: 28, f: 'zq-float-slow' },
            { cls: '-left-2 bottom-10 xl:-left-20', k: -34, f: 'zq-float' },
          ].map((pos, i) => {
            const c = chips[i];
            const Icon = c.icon;
            return (
              <div key={`${mode}-${i}`} className={`absolute hidden transition-transform duration-200 sm:block ${pos.cls}`} style={par(pos.k)}>
                <div className={`zq-pop ${pos.f} flex items-center gap-2 rounded-xl border ${c.b} bg-black/70 px-3 py-2 text-xs text-white shadow-xl backdrop-blur-md`}>
                  <Icon className={`h-4 w-4 ${c.c}`} /> {c.t}
                </div>
              </div>
            );
          })}

                  </div>
      </div>

      {/* capability marquee */}
      <div className="relative border-y border-white/10 bg-black/40 py-3.5 backdrop-blur">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="zq-marquee">
            {[...TAGS, ...TAGS].map((t, i) => (
              <span key={i} className="mx-4 flex items-center gap-2 whitespace-nowrap text-sm font-medium text-gray-400">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Who it's for */}
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">Who it's for</p>
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl md:text-4xl">Built For Teams That Sell</h2>
          <p className="mx-auto max-w-xl text-sm text-gray-500 sm:text-base">From solo marketers to enterprise teams -- Zyqora adapts to your workflow</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {audiences.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className={`group relative rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-2 sm:p-6 ${item.borderHover} ${item.shadowHover} ${i === 4 ? 'col-span-2 sm:col-span-3 lg:col-span-1' : ''} animate-scale-in`} style={{ animationDelay: `${1 + i * 0.06}s` }}>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex flex-col items-center gap-3 text-center">
                  <div className={`rounded-xl bg-gradient-to-br p-3 shadow-lg transition-transform duration-300 group-hover:scale-110 ${item.gradient}`}>
                    <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-white sm:text-base">{item.title}</span>
                    <span className="mt-1 block text-xs leading-snug text-gray-500">{item.desc}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
