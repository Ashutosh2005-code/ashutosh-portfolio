export default function HeroFallback({ compact = false }) {
  return (
    <div
      className={`relative flex items-center justify-center ${
        compact ? 'h-[260px] w-full' : 'h-full w-full min-h-[360px]'
      }`}
      aria-hidden="true"
    >
      {/* Ambient core glow */}
      <div className="ambient-orb-violet absolute h-72 w-72 rounded-full opacity-90" />
      <div className="ambient-orb-cyan absolute h-56 w-56 translate-x-10 -translate-y-8 rounded-full opacity-80" />

      {/* Outer orbital ring */}
      <div className="animate-orbit relative flex h-64 w-64 items-center justify-center rounded-full border border-violet-400/25 sm:h-72 sm:w-72">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
        <span className="absolute bottom-6 -left-1 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
      </div>

      {/* Inner tilted ring */}
      <div className="animate-orbit-reverse absolute h-44 w-44 rounded-full border border-cyan-400/30 [transform:rotateX(62deg)] sm:h-52 sm:w-52">
        <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-blue-400 shadow-[0_0_14px_rgba(59,130,246,0.9)]" />
      </div>

      {/* Floating geometric prism */}
      <div className="animate-float-slow glass-panel absolute flex h-28 w-28 items-center justify-center rounded-3xl border border-violet-300/30 shadow-[0_0_60px_rgba(139,92,246,0.32)] [transform:rotate(14deg)]">
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-violet-500/80 via-blue-500/60 to-cyan-400/80 shadow-[0_0_32px_rgba(34,211,238,0.45)]" />
      </div>

      {/* Subtle label pill */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0b0b14]/80 px-3.5 py-1.5 font-mono text-xs text-[#9ea3ba] backdrop-blur-md">
        React · Frontend · Responsive UI
      </div>
    </div>
  );
}
