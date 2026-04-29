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

          <div className="relative rounded-2xl sm:rounded-3xl border border-white/20 overflow-hidden">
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
