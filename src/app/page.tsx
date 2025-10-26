import GreetingShowcase from "@/components/greeting-showcase";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-stone-900 via-zinc-900 to-black p-6 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_55%)]" />
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-14">
        <header className="flex w-full flex-col items-center gap-3 text-center sm:flex-row sm:items-baseline sm:justify-between sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.45em] text-white/60">
            Hello, web
          </span>
          <h1 className="text-balance text-5xl font-black tracking-tight sm:text-6xl">
            Hi — reimagined for the web
          </h1>
          <p className="max-w-sm text-sm text-white/70">
            A compact playground celebrating the universal greeting. Tap around,
            share the vibe, and keep the message simple: hi.
          </p>
        </header>
        <GreetingShowcase />
        <footer className="flex w-full flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs uppercase tracking-[0.35em] text-white/40 sm:flex-row">
          <span>crafted on next.js</span>
          <span>hi today, hi tomorrow</span>
        </footer>
      </div>
    </div>
  );
}
