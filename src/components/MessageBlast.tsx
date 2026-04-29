import { useEffect, useState } from 'react';

const CX = 250, CY = 210, RADIUS = 145, DUR = 3;
const TF = 0.22; // travel fraction: portion of DUR spent in flight

const rawDevices = [
  { angle: -90,  label: 'E-commerce',  color: '#22d3ee' },
  { angle: -30,  label: 'Agency',      color: '#a78bfa' },
  { angle:  30,  label: 'Restaurant',  color: '#fb923c' },
  { angle:  90,  label: 'Coaching',    color: '#f472b6' },
  { angle:  150, label: 'Real Estate', color: '#34d399' },
  { angle: -150, label: 'Retail',      color: '#60a5fa' },
];

const DEVICES = rawDevices.map((d, i) => {
  const rad = (d.angle * Math.PI) / 180;
  return {
    ...d,
    i,
    x: CX + RADIUS * Math.cos(rad),
    y: CY + RADIUS * Math.sin(rad),
    delay: (i * DUR) / rawDevices.length,
  };
});

export default function MessageBlast() {
  const [counts, setCounts] = useState(() => DEVICES.map(() => 0));

  useEffect(() => {
    const cycleMs = DUR * 1000;
    const cleanups: (() => void)[] = [];

    DEVICES.forEach(d => {
      let timer: ReturnType<typeof setTimeout>;
      const firstMs = d.delay * 1000 + TF * DUR * 1000;

      const tick = () => {
        setCounts(prev => {
          const next = [...prev];
          next[d.i]++;
          return next;
        });
        timer = setTimeout(tick, cycleMs);
      };

      timer = setTimeout(tick, firstMs);
      cleanups.push(() => clearTimeout(timer));
    });

    return () => cleanups.forEach(c => c());
  }, []);

  return (
    <section className="relative py-16 sm:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/5 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-3">Broadcast power</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            One Click.{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Thousands Reached.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto">
            Zyqora fires your message to every contact simultaneously — no delays, no API limits, no per-message charges.
          </p>
        </div>

        <div className="flex justify-center">
          <svg
            viewBox="0 0 500 420"
            className="w-full max-w-lg"
            aria-hidden="true"
          >
            {DEVICES.map(d => {
              const lx = Math.round(d.x);
              const ly = Math.round(d.y);
              const labelY = d.y < CY ? ly - 38 : ly + 41;
              const ksplines = `0.25 0.46 0.45 0.94;0 0 0 0`;
              const arriveKT = `0;${TF - 0.02};${TF + 0.1};1`;

              return (
                <g key={d.i}>
                  {/* Dashed connection line */}
                  <line
                    x1={CX} y1={CY} x2={lx} y2={ly}
                    stroke={d.color} strokeWidth="1"
                    strokeOpacity="0.2" strokeDasharray="5 3"
                  />

                  {/* Flying message bullet */}
                  <circle r="5" fill={d.color} cx={CX} cy={CY}>
                    <animate
                      attributeName="cx"
                      values={`${CX};${lx};${lx}`}
                      keyTimes={`0;${TF};1`}
                      keySplines={ksplines}
                      calcMode="spline"
                      dur={`${DUR}s`}
                      begin={`${d.delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="cy"
                      values={`${CY};${ly};${ly}`}
                      keyTimes={`0;${TF};1`}
                      keySplines={ksplines}
                      calcMode="spline"
                      dur={`${DUR}s`}
                      begin={`${d.delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0;0"
                      keyTimes={`0;0.04;${TF - 0.03};${TF + 0.03};1`}
                      dur={`${DUR}s`}
                      begin={`${d.delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="r"
                      values={`4;4;7;4`}
                      keyTimes={`0;${TF - 0.04};${TF};1`}
                      dur={`${DUR}s`}
                      begin={`${d.delay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>

                  {/* Device arrival glow */}
                  <circle cx={lx} cy={ly} r="22" fill={d.color} fillOpacity="0">
                    <animate
                      attributeName="fill-opacity"
                      values="0;0;0.2;0"
                      keyTimes={arriveKT}
                      dur={`${DUR}s`}
                      begin={`${d.delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="r"
                      values="22;22;34;22"
                      keyTimes={arriveKT}
                      dur={`${DUR}s`}
                      begin={`${d.delay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>

                  {/* Phone body */}
                  <rect
                    x={lx - 15} y={ly - 26} width="30" height="52" rx="6"
                    fill="rgba(0,0,0,0.85)" stroke={d.color}
                    strokeWidth="1.5" strokeOpacity="0.45"
                  />
                  {/* Notch */}
                  <rect x={lx - 6} y={ly - 30} width="12" height="5" rx="2.5" fill={d.color} fillOpacity="0.4" />
                  {/* Screen lines */}
                  <rect x={lx - 9} y={ly - 18} width="18" height="2.5" rx="1.25" fill={d.color} fillOpacity="0.3" />
                  <rect x={lx - 9} y={ly - 12} width="13" height="2.5" rx="1.25" fill={d.color} fillOpacity="0.25" />
                  <rect x={lx - 9} y={ly - 6}  width="16" height="2.5" rx="1.25" fill={d.color} fillOpacity="0.2" />
                  <rect x={lx - 9} y={ly}      width="11" height="2.5" rx="1.25" fill={d.color} fillOpacity="0.15" />
                  {/* Home bar */}
                  <rect x={lx - 7} y={ly + 18} width="14" height="2" rx="1" fill={d.color} fillOpacity="0.3" />

                  {/* WhatsApp notification badge */}
                  {counts[d.i] > 0 && (
                    <g>
                      <circle cx={lx + 13} cy={ly - 22} r="9" fill="#25D366" />
                      <text
                        x={lx + 13} y={ly - 18}
                        textAnchor="middle"
                        fontSize="7.5"
                        fontWeight="bold"
                        fill="white"
                        fontFamily="system-ui, -apple-system, sans-serif"
                      >
                        {counts[d.i] > 99 ? '99+' : counts[d.i]}
                      </text>
                    </g>
                  )}

                  {/* Business type label */}
                  <text
                    x={lx} y={labelY}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill={d.color}
                    fillOpacity="0.75"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {d.label}
                  </text>
                </g>
              );
            })}

            {/* Central Zyqora hub */}
            <g>
              {/* Outer pulse ring A */}
              <circle cx={CX} cy={CY} r="40" fill="none" stroke="rgba(34,211,238,0.12)" strokeWidth="1.5">
                <animate attributeName="r" values="36;54;36" dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0;1" dur="2.5s" repeatCount="indefinite" />
              </circle>
              {/* Outer pulse ring B (offset) */}
              <circle cx={CX} cy={CY} r="40" fill="none" stroke="rgba(139,92,246,0.08)" strokeWidth="1">
                <animate attributeName="r" values="36;58;36" dur="2.5s" begin="1.25s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0;1" dur="2.5s" begin="1.25s" repeatCount="indefinite" />
              </circle>
              {/* Hub base */}
              <circle cx={CX} cy={CY} r="36" fill="rgba(0,0,0,0.9)" stroke="rgba(34,211,238,0.55)" strokeWidth="2" />
              <circle cx={CX} cy={CY} r="32" fill="rgba(34,211,238,0.05)" />
              {/* Z */}
              <text
                x={CX} y={CY + 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="24"
                fontWeight="900"
                fill="#22d3ee"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                Z
              </text>
              {/* ZYQORA */}
              <text
                x={CX} y={CY + 21}
                textAnchor="middle"
                fontSize="6.5"
                fill="rgba(34,211,238,0.55)"
                fontFamily="system-ui, -apple-system, sans-serif"
                letterSpacing="1.5"
              >
                ZYQORA
              </text>
            </g>
          </svg>
        </div>

        {/* Stats strip */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-14 mt-4 sm:mt-6">
          {[
            { val: '1,000+', label: 'messages / minute' },
            { val: '6+',     label: 'devices at once' },
            { val: '₹0',     label: 'per-message cost' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-black text-cyan-400">{s.val}</p>
              <p className="text-xs text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
