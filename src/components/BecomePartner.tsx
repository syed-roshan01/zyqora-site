import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Globe,
  Handshake,
  Star,
  DollarSign,
  Rocket,
  BadgeCheck,
  ChevronRight,
} from 'lucide-react';

/* ─── Animated counter ─────────────────────────────────────── */
function Counter({
  end,
  duration = 1800,
  prefix = '',
  suffix = '',
}: {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let startTime: number;
          const animate = (now: number) => {
            if (!startTime) startTime = now;
            const progress = Math.min((now - startTime) / duration, 1);
            setCount(Math.floor(end * progress));
            if (progress < 1) requestAnimationFrame(animate);
            else setCount(end);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/* ─── Revenue bar component ─────────────────────────────────── */
function RevenueBar({
  label,
  amount,
  percent,
  color,
  delay,
}: {
  label: string;
  amount: string;
  percent: number;
  color: string;
  delay: string;
}) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(percent), 200);
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div ref={ref} className="space-y-2" style={{ animationDelay: delay }}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-300 font-medium">{label}</span>
        <span className={`font-bold text-base ${color}`}>{amount}</span>
      </div>
      <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${color.replace('text-', 'bg-')}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

/* ─── Data ───────────────────────────────────────────────────── */
const benefits = [
  {
    icon: Globe,
    title: 'Your Brand, Our Engine',
    desc: 'Rebrand Zyqora completely with your logo, colours and domain. Your clients never see our name.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: DollarSign,
    title: 'Recurring Revenue',
    desc: 'Earn on every plan your customers buy. No cap, no ceiling — the more you sell, the more you earn.',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    icon: Shield,
    title: 'Full Support Behind You',
    desc: 'Our team handles all technical issues. You focus on sales and relationships — we handle the rest.',
    gradient: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Instant Activation',
    desc: 'Get your white-label portal live within 24 hours of onboarding. Start selling the same day.',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: Users,
    title: 'Unlimited Sub-Users',
    desc: 'Add as many end-customers as you want under your white-label account. Zero extra cost.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: TrendingUp,
    title: 'Marketing Collateral',
    desc: 'Get ready-to-use pitch decks, demo videos, and sales scripts to close faster.',
    gradient: 'from-emerald-500 to-green-500',
  },
];

const steps = [
  { number: '01', title: 'Apply', desc: 'Fill the partner interest form and our team will reach out within 24 hours.' },
  { number: '02', title: 'Onboard', desc: 'Sign the agreement, submit your brand assets and receive your white-label portal.' },
  { number: '03', title: 'Customise', desc: 'Set your own pricing, branding and domain. Make it completely yours.' },
  { number: '04', title: 'Sell & Earn', desc: 'Start selling to your audience and watch recurring commissions roll in.' },
];

const partners = [
  {
    name: 'QSender',
    logo: '/qsender-logo.png',
    earned: '3,20,000',
    earnedRaw: 320000,
    maxRaw: 400000,
    tag: 'Top Earner',
    tagColor: 'text-amber-400',
    barColor: 'text-amber-400',
    barPercent: 80,
    since: 'Partner since 2026',
  },
  {
    name: 'Msgora',
    logo: '/msgora-logo.png',
    earned: '2,50,000',
    earnedRaw: 250000,
    maxRaw: 400000,
    tag: 'Rising Star',
    tagColor: 'text-cyan-400',
    barColor: 'text-cyan-400',
    barPercent: 62.5,
    since: 'Partner since 2026',
  },
];

/* ─── Main component ─────────────────────────────────────────── */
export default function BecomePartner({ onBack }: { onBack: () => void }) {
  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">

      {/* ── Back button ──────────────────────────────────────── */}
      <div className="pt-24 pb-0 max-w-7xl mx-auto px-4 sm:px-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>
      </div>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-black to-black" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-radial from-cyan-500/15 via-violet-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 text-sm text-cyan-400 font-medium">
            <Handshake className="w-4 h-4" />
            Official Whitelabel Partner Program
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            Become an Official{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Whitelabel Partner
            </span>{' '}
            with Zyqora
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Rebrand Zyqora's battle-tested WhatsApp automation software under your own brand. 
            Sell outstanding services, build a loyal customer base, and unlock a powerful 
            recurring revenue stream — all without writing a single line of code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919217758442?text=Hi%2C%20I%27m%20interested%20in%20the%20Zyqora%20Whitelabel%20Partner%20Program"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group px-8 py-3.5 rounded-xl overflow-hidden font-semibold text-white text-base"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 opacity-100 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <span className="relative flex items-center gap-2">
                Apply Now <ChevronRight className="w-4 h-4" />
              </span>
            </a>
            <a
              href="#partner-recognized"
              className="px-8 py-3.5 rounded-xl border border-white/20 text-gray-300 hover:border-cyan-400/60 hover:text-white transition-all text-base font-medium"
            >
              See Partner Results
            </a>
          </div>

          {/* Quick stats */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Active Partners', value: 120, suffix: '+' },
              { label: 'Avg. Monthly Earning', value: 32000, prefix: '₹', suffix: '+' },
              { label: 'Brands Launched', value: 80, suffix: '+' },
              { label: 'Customer Rating', value: 4.9, suffix: '★' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:border-cyan-400/40 transition-colors"
              >
                <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  <Counter
                    end={stat.value * (stat.suffix === '★' ? 10 : 1)}
                    prefix={stat.prefix ?? ''}
                    suffix={stat.suffix === '★' ? '' : (stat.suffix ?? '')}
                  />
                  {stat.suffix === '★' && (
                    <span className="text-amber-400"> ★</span>
                  )}
                </p>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What You Get ─────────────────────────────────────── */}
      <section className="relative py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/5 to-black" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Launch & Scale
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              As a Zyqora Whitelabel Partner you get the full product suite rebranded under your identity,
              plus the tools and support to grow a thriving business.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 hover:bg-white/8 transition-all"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${b.gradient} p-0.5 mb-4`}>
                    <div className="w-full h-full bg-black/60 rounded-[10px] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2">{b.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── What's Included ──────────────────────────────────── */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-violet-950/8 to-black" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-3 py-1 text-violet-400 text-xs font-medium mb-4">
                  <Rocket className="w-3.5 h-3.5" />
                  What's in the package
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4 leading-snug">
                  Sell Outstanding{' '}
                  <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                    WhatsApp Marketing
                  </span>{' '}
                  Services Under Your Name
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  You get the same enterprise-grade platform that powers thousands of campaigns — 
                  rebranded as your own product. Your customers get world-class software; you get the revenue.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  'Fully rebranded desktop application',
                  'Custom logo, brand name & colour scheme',
                  'Your own reseller dashboard',
                  'Set your own plan names & pricing',
                  'Bulk messaging, chatbot & automation engine',
                  'Interactive templates (buttons, lists, media)',
                  'Campaign analytics & reporting',
                  'Dedicated partner support channel',
                  'Marketing kit & sales collateral',
                  'Regular feature updates included',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it Works ─────────────────────────────────────── */}
      <section className="relative py-16 sm:py-20">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Works
              </span>
            </h2>
            <p className="text-gray-400">Four simple steps to launch your own WhatsApp software brand.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="relative group bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition-all text-center"
              >
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <ChevronRight className="w-5 h-5 text-white/20" />
                  </div>
                )}
                <div className="text-4xl font-black bg-gradient-to-br from-cyan-400/30 to-violet-400/30 bg-clip-text text-transparent mb-3">
                  {step.number}
                </div>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recognized Partners ──────────────────────────────── */}
      <section id="partner-recognized" className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-950/5 to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-radial from-amber-500/8 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 text-amber-400 text-sm font-medium mb-4">
              <BadgeCheck className="w-4 h-4" />
              Recognized Partners
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our Partners Are{' '}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Crushing It
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              Real brands. Real revenue. These official Zyqora Whitelabel Partners have built 
              successful businesses on top of our platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {partners.map((p, i) => (
              <div
                key={p.name}
                className="group relative bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-amber-400/40 transition-all"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Header */}
                <div className="relative flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden p-1">
                      <img
                        src={p.logo}
                        alt={p.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{p.name}</h3>
                      <p className="text-gray-500 text-xs">{p.since}</p>
                    </div>
                  </div>
                  <div className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    i === 0
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                      : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                  }`}>
                    {i === 0 ? <Star className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                    {p.tag}
                  </div>
                </div>

                {/* Revenue display */}
                <div className="relative space-y-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total Revenue Generated</p>
                      <p className={`text-3xl font-black ${p.tagColor}`}>
                        ₹<Counter end={p.earnedRaw} duration={2000} />
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 mb-1">Efficiency</p>
                      <p className="text-lg font-bold text-white">{Math.round(p.barPercent)}%</p>
                    </div>
                  </div>

                  <RevenueBar
                    label="Revenue milestone progress"
                    amount={`₹${p.earned}`}
                    percent={p.barPercent}
                    color={p.barColor}
                    delay={`${i * 200}ms`}
                  />

                  <div className="flex items-center gap-2 pt-1">
                    <CheckCircle2 className={`w-4 h-4 ${p.tagColor} flex-shrink-0`} />
                    <p className="text-gray-400 text-xs">Verified Zyqora Whitelabel Partner</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Combined total */}
          <div className="mt-8 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-white/10 rounded-2xl p-6 sm:p-8 text-center">
            <p className="text-gray-400 text-sm mb-2">Combined partner revenue generated</p>
            <p className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              ₹<Counter end={570000} duration={2200} />
            </p>
            <p className="text-gray-500 text-xs mt-2">and counting…</p>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-violet-950/15 to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-radial from-violet-500/15 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Ready to Build Your Own{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Software Brand?
            </span>
          </h2>
          <p className="text-gray-400 mb-10 text-base sm:text-lg">
            Join the growing family of Zyqora Whitelabel Partners and start earning today.
            Limited partner slots available — apply now before they're gone.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919217758442?text=Hi%2C%20I%27m%20interested%20in%20the%20Zyqora%20Whitelabel%20Partner%20Program"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group w-full sm:w-auto px-10 py-4 rounded-xl overflow-hidden font-bold text-white text-base"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 opacity-100 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <span className="relative flex items-center justify-center gap-2">
                <Handshake className="w-5 h-5" />
                Become a Partner
              </span>
            </a>
            <a
              href="mailto:partners@zyqora.com"
              className="w-full sm:w-auto px-10 py-4 rounded-xl border border-white/20 text-gray-300 hover:border-cyan-400/60 hover:text-white transition-all font-medium text-base text-center"
            >
              Email Us
            </a>
          </div>

          <p className="mt-6 text-gray-600 text-xs">
            By applying you agree to our partner terms. We'll reach out within 24 business hours.
          </p>
        </div>
      </section>

    </div>
  );
}
