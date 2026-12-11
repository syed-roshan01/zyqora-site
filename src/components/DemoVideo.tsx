export default function DemoVideo() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-violet-950/10 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-3">Live demo</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 px-4">
            See Zyqora in Action
          </h2>
          <p className="text-base sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
            Watch how businesses set up a bulk campaign, connect devices, and automate replies — all in under 5 minutes.
          </p>
          {/* proof points */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
            {[
              '⚡ No coding needed',
              '📱 Works on WhatsApp Web',
              '🚀 First campaign live in minutes',
            ].map((point) => (
              <span key={point} className="text-sm text-gray-400 bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
                {point}
              </span>
            ))}
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 rounded-2xl sm:rounded-3xl blur-2xl"></div>

          <div className="relative rounded-2xl sm:rounded-3xl border border-white/20 overflow-hidden bg-[#07080c] shadow-[0_30px_80px_-20px_rgba(59,130,246,0.5)]">
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="mx-auto rounded-md bg-black/40 px-4 py-0.5 text-xs text-gray-400">zyqora.in · product demo</span>
              <span className="w-10" />
            </div>
            <video
              className="w-full aspect-video"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/zyqora.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
