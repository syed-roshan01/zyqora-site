import { useEffect, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { Bot, CheckCircle2, Facebook, FileCheck2, Inbox, Layers, LineChart, Smartphone, UserX } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';
import { TemplateBubble } from './WhatsAppUI';
import './api.css';

function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

function SectionHead({ eyebrow, title, accent, children }: { eyebrow: string; title: string; accent: string; children?: ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title} <span className="zq-text-gradient">{accent}</span>
      </h2>
      {children && <p className="mt-4 text-base text-gray-400 sm:text-lg">{children}</p>}
    </div>
  );
}

/* ───────────── Connect paths ───────────── */

const paths = [
  {
    icon: Facebook,
    n: '01',
    title: 'Connect with Facebook',
    desc: 'Sign in with Facebook and follow the guided setup. No developer account needed.',
    points: ['Guided, no-code onboarding', 'No developer account required', 'Your number, your WhatsApp Business account'],
  },
  {
    icon: Smartphone,
    n: '02',
    title: 'Keep your Business app number',
    desc: 'Already on the WhatsApp Business app? Connect that number with coexistence instead of starting over.',
    points: ['Connect a number already on the Business app', 'Keep your existing number', 'Move to the API at your own pace'],
  },
  {
    icon: Layers,
    n: '03',
    title: 'Scale to multiple numbers',
    desc: 'Add more WhatsApp numbers and manage all of them under one Zyqora account.',
    points: ['Multiple numbers, one account', 'One inbox and one set of reports', 'Add numbers as you grow'],
  },
];

export function ApiConnect() {
  const ref = useScrollReveal([]);
  return (
    <section id="api-how" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead eyebrow="Get connected" title="Live on the official API," accent="your way">
          Three ways to bring your number onto the WhatsApp Business Platform, all handled inside Zyqora.
        </SectionHead>

        <div ref={ref} className="relative grid gap-5 lg:grid-cols-3">
          {/* animated connector (desktop) */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-[58px] hidden h-px lg:block">
            <div className="absolute inset-0 border-t border-dashed border-white/15" />
            <span className="zq-travel bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
          </div>

          {paths.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={p.n} data-sr data-sr-delay={i * 120} onMouseMove={spotlight} className="zq-card p-6 sm:p-8">
                <div className="relative z-10">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 p-px">
                      <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-black/80">
                        <Icon className="h-6 w-6 text-cyan-300" />
                      </div>
                    </div>
                    <span className="select-none text-5xl font-black text-white/[0.07]">{p.n}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                  <ul className="space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Feature visuals ───────────── */

function TemplateVisual() {
  const states = ['Draft', 'Pending', 'Approved'] as const;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setI(2);
      return;
    }
    const id = setInterval(() => setI((v) => (v + 1) % 4), 1600);
    return () => clearInterval(id);
  }, []);
  const idx = Math.min(i, 2);
  const tone = ['bg-gray-500/20 text-gray-300', 'bg-blue-400/15 text-blue-300', 'bg-cyan-400/15 text-cyan-200'][idx];
  return (
    <div className="rounded-xl border border-white/10 bg-black/40 p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-white">order_update <span className="font-normal text-gray-500">&middot; Utility</span></span>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-500 ${tone}`}>{states[idx]}</span>
      </div>
      <div className="flex flex-col rounded-lg bg-[#0b141a] p-2.5">
        <TemplateBubble
          className="!w-full"
          body={<>Hi <span className="rounded bg-cyan-400/20 px-1 text-cyan-200">{'{{1}}'}</span>, your order <span className="rounded bg-cyan-400/20 px-1 text-cyan-200">{'{{2}}'}</span> is on the way.</>}
          footer="Reply STOP to opt out"
          time="10:02"
          buttons={[{ kind: 'url', label: 'Track order' }, { kind: 'quick', label: 'Need help' }]}
        />
      </div>
      <div className="mt-3 flex items-center gap-2">
        {states.map((st, k) => (
          <div key={st} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${k <= idx ? 'bg-gradient-to-r from-cyan-400 to-violet-500' : 'bg-white/10'}`} />
        ))}
      </div>
    </div>
  );
}

function CampaignVisual() {
  const rows = [
    { l: 'Sent', w: '100%', c: 'from-cyan-400 to-blue-500' },
    { l: 'Delivered', w: '92%', c: 'from-cyan-400 to-blue-500' },
    { l: 'Read', w: '64%', c: 'from-sky-400 to-violet-500' },
  ];
  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-black/40 p-4">
      {rows.map((r, k) => (
        <div key={r.l}>
          <p className="mb-1 text-[11px] text-gray-400">{r.l}</p>
          <div className="h-2 overflow-hidden rounded-full bg-white/5">
            <div className={`zq-bar h-full rounded-full bg-gradient-to-r ${r.c}`} style={{ ['--w' as string]: r.w, animationDelay: `${k * 0.25}s` }} />
          </div>
        </div>
      ))}
      <p className="pt-1 text-[10px] text-gray-600">Sample report view</p>
    </div>
  );
}

function InboxVisual() {
  const rows = [
    { n: 'Asha', m: 'Can I move my slot to Sunday?', c: 'bg-cyan-500', u: true },
    { n: 'Rohit', m: 'Thanks, received!', c: 'bg-violet-500', u: false },
    { n: 'Meera', m: 'What are your timings?', c: 'bg-sky-500', u: true },
  ];
  return (
    <div className="space-y-2 rounded-xl border border-white/10 bg-black/40 p-3">
      {rows.map((r) => (
        <div key={r.n} className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-2.5 py-2">
          <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${r.c}`}>{r.n[0]}</div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white">{r.n}</p>
            <p className="truncate text-[11px] text-gray-500">{r.m}</p>
          </div>
          {r.u && <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400" />}
        </div>
      ))}
    </div>
  );
}

function FlowVisual() {
  return (
    <svg viewBox="0 0 260 120" className="w-full rounded-xl border border-white/10 bg-black/40 p-2" aria-hidden="true">
      <defs>
        <linearGradient id="zq-flow" x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <g stroke="url(#zq-flow)" strokeWidth="1.5" fill="none" strokeOpacity="0.8">
        <path d="M70 60 H105" pathLength="1" className="zq-draw" />
        <path d="M150 52 C175 40 175 28 190 28" pathLength="1" className="zq-draw" />
        <path d="M150 68 C175 80 175 92 190 92" pathLength="1" className="zq-draw" />
      </g>
      <g fontFamily="system-ui" fontSize="9" fill="#e5e7eb">
        <rect x="8" y="46" width="62" height="28" rx="8" fill="#0f172a" stroke="#334155" />
        <text x="39" y="63" textAnchor="middle">Message</text>
        <rect x="105" y="46" width="45" height="28" rx="8" fill="#082f49" stroke="#22d3ee" />
        <text x="127.5" y="63" textAnchor="middle" fill="#67e8f9">Match?</text>
        <rect x="190" y="14" width="62" height="28" rx="8" fill="#0f172a" stroke="#334155" />
        <text x="221" y="31" textAnchor="middle">Auto-reply</text>
        <rect x="190" y="78" width="62" height="28" rx="8" fill="#0f172a" stroke="#334155" />
        <text x="221" y="95" textAnchor="middle">Inbox</text>
      </g>
    </svg>
  );
}

function NumbersVisual() {
  return (
    <div className="rounded-xl border border-white/10 bg-black/40 p-4">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-white">
        <Layers className="h-4 w-4 text-cyan-400" /> One Zyqora account
      </div>
      <div className="flex flex-wrap gap-2">
        {['Number 1', 'Number 2', 'Number 3', '+ Add'].map((n, k) => (
          <span
            key={n}
            className={`rounded-lg border px-3 py-1.5 text-[11px] font-medium ${
              k === 3 ? 'border-dashed border-white/20 text-gray-500' : 'border-cyan-400/25 bg-cyan-400/10 text-cyan-200'
            }`}
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

function OptOutVisual() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setOn((v) => !v), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="space-y-2 rounded-xl border border-white/10 bg-black/40 p-3">
      <div className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2">
        <span className="text-xs text-gray-300">Contact A</span>
        <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">Subscribed</span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2">
        <span className="text-xs text-gray-300">Contact B</span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500 ${
            on ? 'bg-cyan-400/15 text-cyan-300' : 'bg-violet-400/15 text-violet-300'
          }`}
        >
          {on ? 'Subscribed' : 'Opted out'}
        </span>
      </div>
    </div>
  );
}

function AnalyticsVisual() {
  return (
    <svg viewBox="0 0 260 90" className="w-full rounded-xl border border-white/10 bg-black/40 p-2" aria-hidden="true">
      <defs>
        <linearGradient id="zq-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M8 70 C40 62 55 40 85 46 S130 66 160 40 S215 18 252 22 V84 H8 Z" fill="url(#zq-area)" />
      <path d="M8 70 C40 62 55 40 85 46 S130 66 160 40 S215 18 252 22" pathLength="1" className="zq-draw" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ───────────── Feature bento ───────────── */

const features: { icon: typeof Inbox; title: string; desc: string; visual: ReactNode; span: string }[] = [
  {
    icon: FileCheck2,
    title: 'Templates with approval tracking',
    desc: 'Create message templates and follow each one through Meta approval, so you know exactly what you can send.',
    visual: <TemplateVisual />,
    span: 'lg:col-span-2',
  },
  {
    icon: LineChart,
    title: 'Campaigns with delivery & read reports',
    desc: 'Launch campaigns and see what was delivered and what was read.',
    visual: <CampaignVisual />,
    span: 'lg:col-span-2',
  },
  {
    icon: Inbox,
    title: 'Shared inbox',
    desc: 'Every customer reply in one place, so nothing slips through.',
    visual: <InboxVisual />,
    span: 'lg:col-span-2',
  },
  {
    icon: Bot,
    title: 'Auto-replies & chatbot flows',
    desc: 'Answer common questions instantly with auto-replies and chatbot flows.',
    visual: <FlowVisual />,
    span: 'lg:col-span-2',
  },
  {
    icon: Layers,
    title: 'Multiple numbers, one account',
    desc: 'Run several WhatsApp numbers from a single Zyqora account.',
    visual: <NumbersVisual />,
    span: 'lg:col-span-2',
  },
  {
    icon: UserX,
    title: 'Opt-out management',
    desc: 'Respect customer choices and keep your lists clean.',
    visual: <OptOutVisual />,
    span: 'lg:col-span-2',
  },
  {
    icon: LineChart,
    title: 'Analytics',
    desc: 'Understand how your messaging performs over time and improve every send.',
    visual: <AnalyticsVisual />,
    span: 'lg:col-span-6',
  },
];

export function ApiFeatures() {
  const ref = useScrollReveal([]);
  return (
    <section className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-cyan-950/[0.07] to-black" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead eyebrow="The platform" title="Everything to run WhatsApp" accent="at business scale">
          One workspace for templates, campaigns, conversations and reporting on the official Cloud API.
        </SectionHead>

        <div ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            const wide = f.span === 'lg:col-span-6';
            return (
              <div key={f.title} data-sr data-sr-delay={(i % 3) * 100} onMouseMove={spotlight} className={`zq-card p-6 ${f.span} ${wide ? 'sm:col-span-2' : ''}`}>
                <div className={`relative z-10 ${wide ? 'grid items-center gap-6 md:grid-cols-2' : ''}`}>
                  <div>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/25">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
                    <p className={`text-sm leading-relaxed text-gray-400 ${wide ? '' : 'mb-5'}`}>{f.desc}</p>
                  </div>
                  <div>{f.visual}</div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-gray-600">Screens shown are illustrative samples, not live customer data.</p>
      </div>
    </section>
  );
}
