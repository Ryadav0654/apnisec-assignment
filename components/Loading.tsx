export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-6">
        {/* Spinner */}
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500/30" />
          <div className="absolute inset-0 rounded-full border-4 border-t-cyan-400 animate-spin" />
        </div>

        {/* Brand */}
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-wide text-white">
            ApniSec
          </h1>
          <p className="text-sm text-zinc-400">Securing your digital assets…</p>
        </div>

        {/* Animated dots */}
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.3s]" />
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.15s]" />
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" />
        </div>
      </div>
    </div>
  );
}
