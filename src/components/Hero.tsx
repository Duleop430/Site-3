import Link from "next/link";
import { barInfo } from "@/lib/bar-data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-ink text-center"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 saturate-75"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1600&q=80')",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, var(--ink) 0%, rgba(7,8,10,0.85) 45%, rgba(7,8,10,0.55) 100%)",
        }}
        aria-hidden
      />
      <div
        className="ambient-glow neon-breathe left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 bg-neon-violet/25"
        aria-hidden
      />
      <div
        className="ambient-glow left-[10%] top-1/2 h-72 w-72 bg-neon-rose/15"
        aria-hidden
      />
      <div
        className="ambient-glow right-[8%] bottom-10 h-64 w-64 bg-neon-amber/10"
        aria-hidden
      />

      <div className="relative mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <p className="font-eyebrow mb-4 text-sm tracking-[0.4em] text-neon-rose">
          {barInfo.tagline}
        </p>
        <h1 className="neon-violet font-script text-6xl sm:text-8xl">
          {barInfo.name}
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-lg text-mist/80">
          {barInfo.description}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#reservation"
            className="rounded-full bg-gradient-to-r from-neon-violet to-neon-rose px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(179,145,255,0.45)]"
          >
            Réserver pour un anniversaire
          </Link>
          <Link
            href="#carte"
            className="rounded-full border border-neon-amber/50 px-6 py-3 text-sm font-semibold text-neon-amber transition-all hover:border-neon-amber hover:bg-neon-amber/10 hover:shadow-[0_0_20px_rgba(227,167,92,0.3)]"
          >
            Voir la carte
          </Link>
        </div>
      </div>
    </section>
  );
}
