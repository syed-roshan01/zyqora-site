import { useState } from 'react';
import { Megaphone, Receipt, ShieldCheck } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';
import { DateChip, TemplateBubble, WaPhone } from './WhatsAppUI';
import type { WaButton, WaHeader } from './WhatsAppUI';
import './api.css';

type Sample = {
  id: string;
  tab: string;
  icon: typeof Megaphone;
  category: string;
  blurb: string;
  header?: WaHeader;
  body: React.ReactNode;
  footer?: string;
  buttons: WaButton[];
  notes: string[];
};

const samples: Sample[] = [
  {
    id: 'marketing',
    tab: 'Marketing',
    icon: Megaphone,
    category: 'Marketing',
    blurb: 'Promotions, announcements and offers, with a rich image header and tappable buttons.',
    header: { kind: 'image', title: 'Year-end Sale', subtitle: 'Sample offer' },
    body: (
      <>
        Hi Rohan 👋{'\n'}Our year-end sale is live. Enjoy <b>20% off</b> your next order, today only.
      </>
    ),
    footer: 'Reply STOP to opt out',
    buttons: [
      { kind: 'url', label: 'Shop now' },
      { kind: 'quick', label: 'Not now' },
    ],
    notes: ['Image, video or text header', 'Call-to-action and quick-reply buttons', 'Opt-out line in the footer'],
  },
  {
    id: 'utility',
    tab: 'Utility',
    icon: Receipt,
    category: 'Utility',
    blurb: 'Confirmations, reminders and updates tied to something your customer already did.',
    header: { kind: 'text', text: 'Appointment confirmed' },
    body: <>Hi Asha, your appointment is booked for <b>Saturday, 11:00 AM</b>.{'\n'}Need a different time?</>,
    footer: 'Reply STOP to opt out',
    buttons: [
      { kind: 'quick', label: 'Reschedule' },
      { kind: 'quick', label: 'Confirm' },
      { kind: 'call', label: 'Call us' },
    ],
    notes: ['Variables like {{1}} filled per customer', 'Quick-reply and call buttons', 'Approval tracked inside Zyqora'],
  },
  {
    id: 'auth',
    tab: 'Authentication',
    icon: ShieldCheck,
    category: 'Authentication',
    blurb: 'One-time passcodes with a copy-code button, in the exact format WhatsApp expects.',
    body: (
      <>
        <b>482916</b> is your verification code. For your security, do not share this code.
      </>
    ),
    footer: 'This code expires in 10 minutes.',
    buttons: [{ kind: 'copy', label: 'Copy code' }],
    notes: ['Copy-code button', 'Expiry line in the footer', 'Sent as an approved template'],
  },
];

export default function ApiTemplates() {
  const [active, setActive] = useState(0);
  const ref = useScrollReveal([]);
  const s = samples[active];
  const Icon = s.icon;

  return (
    <section id="api-templates" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-blue-950/[0.18] to-black" />
      <div className="zq-aurora-b absolute right-0 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">Template messages</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Exactly what your customers <span className="zq-text-gradient">see in WhatsApp</span>
          </h2>
          <p className="mt-4 text-base text-gray-400 sm:text-lg">
            Build Meta-approved templates with headers, footers and buttons, and track approval for each one.
          </p>
        </div>

        <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div data-sr>
            <div className="mb-6 inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
              {samples.map((t, i) => {
                const TIcon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActive(i)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      i === active
                        ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white shadow-[0_0_30px_-6px_rgba(59,130,246,0.8)]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <TIcon className="h-4 w-4" />
                    {t.tab}
                  </button>
                );
              })}
            </div>

            <div key={s.id} className="zq-pop">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/30">
                  <Icon className="h-5 w-5 text-cyan-300" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">Meta template category</p>
                  <p className="text-xl font-semibold text-white">{s.category}</p>
                </div>
              </div>
              <p className="mb-6 max-w-lg text-base leading-relaxed text-gray-400">{s.blurb}</p>
              <ul className="space-y-3">
                {s.notes.map((n) => (
                  <li key={n} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_10px_#22d3ee]" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-sr data-sr-delay="150" className="relative mx-auto w-[300px] sm:w-[330px]">
            <div className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-cyan-500/30 via-blue-600/25 to-violet-600/30 blur-3xl" />
            <div className="rounded-[2.6rem] border border-white/20 bg-gradient-to-b from-zinc-700 via-zinc-900 to-black p-2.5 shadow-[0_40px_100px_-20px_rgba(59,130,246,0.55)]">
              <WaPhone height={400}>
                <DateChip>Today</DateChip>
                <TemplateBubble key={s.id} className="zq-pop" header={s.header} body={s.body} footer={s.footer} buttons={s.buttons} time="10:04" />
              </WaPhone>
            </div>
            <p className="mt-6 text-center text-[11px] text-gray-600">Sample templates, illustrative</p>
          </div>
        </div>
      </div>
    </section>
  );
}
