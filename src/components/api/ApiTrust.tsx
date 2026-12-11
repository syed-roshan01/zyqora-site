import { useState } from 'react';
import { ArrowRight, Building2, ChevronDown, CreditCard, FileCheck2, Landmark, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';
import { COMPANY, MAIL_LINK, WA_LINK } from './apiConfig';
import './api.css';

/* ───────────── Billing transparency ───────────── */

export function ApiBilling() {
  const ref = useScrollReveal([]);
  return (
    <section id="api-billing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div ref={ref}>
          <div data-sr className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">Transparent billing</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              You pay Meta directly. <span className="zq-text-gradient">We never hold that money.</span>
            </h2>
            <p className="mt-4 text-base text-gray-400 sm:text-lg">
              Meta bills conversation fees directly to your own payment method in WhatsApp Manager. Zyqora does not hold that money.
            </p>
          </div>

          <div data-sr data-sr-delay="120" className="zq-card p-6 sm:p-10">
            <div className="relative z-10">
              {/* Main flow */}
              <div className="grid items-center gap-6 md:grid-cols-[1fr_1.3fr_1fr]">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/25">
                    <Building2 className="h-6 w-6 text-cyan-300" />
                  </div>
                  <p className="font-semibold text-white">Your business</p>
                  <p className="mt-1 text-xs text-gray-500">Your payment method in WhatsApp Manager</p>
                </div>

                <div className="relative px-2 text-center">
                  <p className="mb-3 text-xs font-medium text-cyan-300">Conversation fees</p>
                  <div className="relative h-px w-full bg-gradient-to-r from-cyan-400/40 via-cyan-400/60 to-violet-400/40">
                    <span className="zq-travel bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
                  </div>
                  <p className="mt-3 text-xs text-gray-500">Billed directly, no middleman</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 ring-1 ring-violet-400/25">
                    <Landmark className="h-6 w-6 text-violet-300" />
                  </div>
                  <p className="font-semibold text-white">Meta</p>
                  <p className="mt-1 text-xs text-gray-500">Bills you in WhatsApp Manager</p>
                </div>
              </div>

              {/* Zyqora lane */}
              <div className="mt-8 flex flex-col items-center gap-3 border-t border-dashed border-white/10 pt-8 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                  <ShieldCheck className="h-4 w-4" />
                  Zyqora: the software layer. No Meta conversation fees pass through us.
                </div>
                <p className="max-w-xl text-sm text-gray-500">
                  Your messaging costs stay between you and Meta, with full visibility in your own WhatsApp Manager account.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── What you need ───────────── */

export function ApiRequirements() {
  const ref = useScrollReveal([]);
  return (
    <section className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-violet-950/[0.08] to-black" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">Before you start</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Three things to know, <span className="zq-text-gradient">no surprises</span>
          </h2>
          <p className="mt-4 text-base text-gray-400 sm:text-lg">The official platform has a few rules from Meta. Here they are, in plain words.</p>
        </div>

        <div ref={ref} className="grid gap-5 lg:grid-cols-3">
          <div data-sr className="zq-card p-6 sm:p-8">
            <div className="relative z-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/25">
                <CreditCard className="h-6 w-6 text-cyan-300" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">A payment method in WhatsApp Manager</h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Add your own payment method in WhatsApp Manager. This is where Meta charges conversation fees, directly to you.
              </p>
            </div>
          </div>

          <div data-sr data-sr-delay="120" className="zq-card p-6 sm:p-8">
            <div className="relative z-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/25">
                <FileCheck2 className="h-6 w-6 text-cyan-300" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">Approved templates for business-started messages</h3>
              <p className="text-sm leading-relaxed text-gray-400">
                When you message a customer first, you use a template that Meta has approved. Zyqora tracks the approval status of every template for you.
              </p>
            </div>
          </div>

          <div data-sr data-sr-delay="240" className="zq-card p-6 sm:p-8">
            <div className="relative z-10">
              <div className="mb-5 flex items-center gap-4">
                <div className="relative h-[72px] w-[72px] shrink-0">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#a78bfa" strokeWidth="8" strokeLinecap="round" className="zq-ring-run" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">24h</span>
                </div>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">The 24-hour reply window</h3>
              <p className="text-sm leading-relaxed text-gray-400">
                After a customer messages you, you can reply freely for 24 hours. Outside that window, you reach out with an approved template.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── FAQ ───────────── */

const faqs = [
  {
    q: 'Is Zyqora approved by Meta?',
    a: 'Zyqora is an approved Meta Tech Provider, and our business verification with Meta is complete.',
  },
  {
    q: 'Do I need a developer account?',
    a: 'No. You connect with Facebook sign-in through a guided flow, so you do not need a developer account.',
  },
  {
    q: 'Can I keep using the WhatsApp Business app?',
    a: 'Yes. With coexistence, you can connect a number that is already on the WhatsApp Business app.',
  },
  {
    q: 'Who pays Meta, and does Zyqora hold any of that money?',
    a: 'You do. Meta bills conversation fees directly to your own payment method in WhatsApp Manager. Zyqora does not hold that money.',
  },
  {
    q: 'Do I need approved templates?',
    a: 'Yes, for messages that your business starts. Zyqora lets you create templates and track their Meta approval status. Within the 24-hour reply window after a customer messages you, you can reply freely.',
  },
  {
    q: 'Can I connect more than one number?',
    a: 'Yes. You can run multiple WhatsApp numbers under one Zyqora account.',
  },
  {
    q: 'How do you handle customers who want to stop receiving messages?',
    a: 'Zyqora includes opt-out management, so you can respect those choices and keep your contact lists clean.',
  },
];

export function ApiFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useScrollReveal([]);
  return (
    <section id="api-faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">FAQ</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Straight <span className="zq-text-gradient">answers</span>
          </h2>
        </div>

        <div ref={ref} className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                data-sr
                data-sr-delay={i * 50}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen ? 'border-cyan-400/40 bg-cyan-400/[0.04]' : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-base font-semibold text-white sm:text-lg">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-gray-400 sm:px-6 sm:text-base">{f.a}</p>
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

/* ───────────── Final CTA + company ───────────── */

export function ApiCta() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="zq-aurora absolute left-1/2 top-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          Ready to go <span className="zq-text-gradient">official?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-gray-400 sm:text-lg">
          Tell us about your business and we will help you get connected to the official WhatsApp Business Platform.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="zq-btn-shine group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-9 py-4 text-base font-semibold text-white shadow-[0_0_50px_-6px_rgba(59,130,246,0.8)] transition-transform hover:scale-[1.03] sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Talk to us on WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={MAIL_LINK}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-9 py-4 text-base font-medium text-white transition-all hover:border-cyan-400/50 hover:bg-white/5 sm:w-auto"
          >
            <Mail className="h-5 w-5" />
            Email {COMPANY.email}
          </a>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <a href={`mailto:${COMPANY.email}`} className="text-sm text-white hover:text-cyan-300">{COMPANY.email}</a>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
            <div>
              <p className="text-xs text-gray-500">Phone</p>
              <a href={`tel:${COMPANY.phoneTel}`} className="text-sm text-white hover:text-cyan-300">{COMPANY.phoneDisplay}</a>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
            <div>
              <p className="text-xs text-gray-500">Office</p>
              <p className="text-sm leading-snug text-white">{COMPANY.addressLines.join(' ')}</p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-xs leading-relaxed text-gray-600">
          Zyqora is operated by {COMPANY.legalName}. WhatsApp, Meta and Facebook are trademarks of their respective owners. Meta conversation fees
          are billed by Meta directly to your own payment method in WhatsApp Manager.
        </p>
      </div>
    </section>
  );
}
