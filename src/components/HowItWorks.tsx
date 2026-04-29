import { Download, QrCode, Rocket, BarChart3 } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const steps = [
  {
    number: '01',
    icon: Download,
    title: 'Download & Install',
    desc: 'Download Zyqora for Windows. Install takes under 2 minutes — no technical knowledge needed.',
    gradient: 'from-cyan-500 to-blue-500',
    glow: 'rgba(6,182,212,0.25)',
  },
  {
    number: '02',
    icon: QrCode,
    title: 'Connect Your WhatsApp',
    desc: 'Scan the QR code inside the app to link your WhatsApp account — just like WhatsApp Web. Add multiple devices in seconds.',
    gradient: 'from-blue-500 to-violet-500',
    glow: 'rgba(59,130,246,0.25)',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Launch Your Campaign',
    desc: 'Import your contact list, pick a template with buttons or media, set a schedule, and hit send. Thousands of messages go out automatically.',
    gradient: 'from-violet-500 to-purple-500',
    glow: 'rgba(139,92,246,0.25)',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Track & Optimise',
    desc: 'Watch real-time delivery stats, open rates, and chatbot replies from your dashboard. Improve every campaign with data.',
    gradient: 'from-teal-500 to-cyan-500',
    glow: 'rgba(20,184,166,0.25)',
  },
];

export default function HowItWorks() {
  const ref = useScrollReveal([]);

  return (
    <section className="relative py-16 sm:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-violet-950/8 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-3">Simple setup</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Up and Running in{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              4 Steps
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            No developer, no API approval, no monthly usage bills. Just download and start sending.
          </p>
        </div>

        {/* Steps */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative">
          {/* Desktop connector track */}
          <div className="hidden lg:block absolute top-[52px] left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px">
            <div className="w-full h-full border-t-2 border-dashed border-white/10" />
          </div>

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                data-sr
                data-sr-delay={i * 100}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-cyan-400/50 hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                  {/* Spotlight glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300`} />
                  {/* Top accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${step.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  {/* Icon + step number row */}
                  <div className="flex items-center justify-between mb-5 relative z-10">
                    {/* Icon badge */}
                    <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} p-px`}>
                      <div className="w-full h-full rounded-[14px] bg-black/70 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      {/* glow behind icon */}
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.gradient} blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
                    </div>

                    {/* Step number — now actually visible */}
                    <span className={`text-5xl font-black bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent opacity-20 group-hover:opacity-50 transition-opacity duration-300 select-none leading-none`}>
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-base mb-2 relative z-10 group-hover:text-cyan-50 transition-colors">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed relative z-10">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-10 text-center">
          <a
            href="#download"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium group"
          >
            Ready? Download Zyqora free
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
