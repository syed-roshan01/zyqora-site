import { MessageSquare, Smartphone, BarChart2, FileText, Bot, UserX, Users, TrendingUp } from 'lucide-react';
import type { MouseEvent } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const features = [
  {
    icon: MessageSquare,
    title: 'WhatsApp Bulk Messaging',
    description: 'Send personalized messages to thousands of contacts in one click. Schedule, segment, and track delivery in real time.',
    gradient: 'from-cyan-500 to-blue-500',
    iconBg: 'bg-cyan-500/10',
    iconRing: 'ring-cyan-500/20',
    iconColor: 'text-cyan-400',
    borderHover: 'hover:border-cyan-400/40',
    stat: '10k+',
    statLabel: 'msgs / hour',
  },
  {
    icon: Smartphone,
    title: 'Multi Device Support',
    description: 'Connect and manage multiple WhatsApp accounts from a single dashboard. Perfect for teams and agencies.',
    gradient: 'from-blue-500 to-sky-500',
    iconBg: 'bg-blue-500/10',
    iconRing: 'ring-blue-500/20',
    iconColor: 'text-blue-400',
    borderHover: 'hover:border-blue-400/40',
    stat: '50+',
    statLabel: 'accounts',
  },
  {
    icon: BarChart2,
    title: 'Campaign Management',
    description: 'Launch, monitor, and optimize marketing campaigns with detailed analytics and A/B testing built in.',
    gradient: 'from-teal-500 to-cyan-500',
    iconBg: 'bg-teal-500/10',
    iconRing: 'ring-teal-500/20',
    iconColor: 'text-teal-400',
    borderHover: 'hover:border-teal-400/40',
    stat: '98%',
    statLabel: 'delivery rate',
  },
  {
    icon: FileText,
    title: 'Interactive Templates',
    description: 'Create engaging messages with buttons, lists, and rich media. Pre-built templates to get started instantly.',
    gradient: 'from-sky-500 to-blue-500',
    iconBg: 'bg-sky-500/10',
    iconRing: 'ring-sky-500/20',
    iconColor: 'text-sky-400',
    borderHover: 'hover:border-sky-400/40',
    stat: '100+',
    statLabel: 'templates',
  },
  {
    icon: Bot,
    title: 'Auto Reply & Chatbot',
    description: 'Automate responses 24/7 with intelligent chatbot flows. Handle FAQs, appointments, and lead qualification.',
    gradient: 'from-cyan-500 to-teal-500',
    iconBg: 'bg-cyan-500/10',
    iconRing: 'ring-cyan-500/20',
    iconColor: 'text-cyan-400',
    borderHover: 'hover:border-cyan-400/40',
    stat: '24/7',
    statLabel: 'auto-pilot',
  },
  {
    icon: UserX,
    title: 'Opt-Out Management',
    description: 'Automatically handle unsubscribe requests and maintain clean contact lists for better deliverability.',
    gradient: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-emerald-500/10',
    iconRing: 'ring-emerald-500/20',
    iconColor: 'text-emerald-400',
    borderHover: 'hover:border-emerald-400/40',
    stat: '100%',
    statLabel: 'compliant',
  },
  {
    icon: Users,
    title: 'Group Grabber',
    description: 'Extract contacts from WhatsApp groups with one click. Build targeted lists for hyper-focused campaigns.',
    gradient: 'from-blue-500 to-cyan-500',
    iconBg: 'bg-blue-500/10',
    iconRing: 'ring-blue-500/20',
    iconColor: 'text-blue-400',
    borderHover: 'hover:border-blue-400/40',
    stat: '1-click',
    statLabel: 'extraction',
  },
  {
    icon: TrendingUp,
    title: 'Trust Builder',
    description: 'Gradually warm new accounts with intelligent sending patterns to build trust and reduce ban risks.',
    gradient: 'from-teal-500 to-emerald-500',
    iconBg: 'bg-teal-500/10',
    iconRing: 'ring-teal-500/20',
    iconColor: 'text-teal-400',
    borderHover: 'hover:border-teal-400/40',
    stat: '0%',
    statLabel: 'ban risk',
  },
];

const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function Features() {
  const ref = useScrollReveal([]);

  return (
    <section id="features" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/5 to-black"></div>

      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-cyan-500/[0.07] rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-blue-500/[0.05] rounded-full blur-[100px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-sm font-semibold tracking-widest uppercase text-cyan-400 mb-4">Features</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 px-4">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Dominate WhatsApp Marketing</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto px-4">
            A complete toolkit built for marketers who want results -- not complexity
          </p>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                data-sr
                data-sr-delay={index * 80}
                onMouseMove={spot}
                className="group relative rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.07] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl p-5 sm:p-6 flex flex-col"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(59,130,246,0.16), transparent 65%)' }} />
                {/* Top gradient accent line */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Spotlight glow (follows hover) */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-300 rounded-2xl`} />

                {/* Icon + stat row */}
                <div className="flex items-start justify-between mb-5">
                  {/* Prominent icon badge */}
                  <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} p-px flex-shrink-0`}>
                    <div className="w-full h-full rounded-xl bg-black/70 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    {/* icon glow */}
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300`} />
                  </div>

                  {/* Stat chip */}
                  <div className={`text-right bg-gradient-to-br ${feature.gradient} bg-clip-text`}>
                    <span className={`text-xl font-black bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent leading-none`}>
                      {feature.stat}
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-0.5">
                      {feature.statLabel}
                    </span>
                  </div>
                </div>

                {/* Text */}
                <h3 className="text-base sm:text-lg font-semibold text-white mb-2 group-hover:text-cyan-50 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed flex-1">
                  {feature.description}
                </p>

                {/* Bottom shimmer line */}
                <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
