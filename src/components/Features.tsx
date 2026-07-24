import { features, barInfo, type Feature } from "@/lib/bar-data";

const accentClasses = [
  "bg-neon-violet/10 text-neon-violet",
  "bg-neon-rose/10 text-neon-rose",
  "bg-neon-amber/10 text-neon-amber",
  "bg-neon-violet/10 text-neon-violet",
];

function FeatureIcon({ icon }: { icon: Feature["icon"] }) {
  const common = "h-7 w-7";
  switch (icon) {
    case "ball":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 7l3.5 2.5-1.3 4.1H9.8L8.5 9.5 12 7Zm0-4v4M6 8.5 3.5 6M18 8.5 20.5 6M8 20l1.7-4.6M16 20l-1.7-4.6"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mic":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M6 11a6 6 0 0 0 12 0M12 17v4m-3 0h6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cake":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path
            d="M4 12h16v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4 12v-1a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v1M9 8V5m3 3V4m3 4V5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="2.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "glass":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path
            d="M6 4h12l-1.2 9.5a4.8 4.8 0 0 1-4.8 4.5 4.8 4.8 0 0 1-4.8-4.5L6 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 18v3m-3 0h6M4 4h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function Features() {
  return (
    <section id="a-propos" className="bg-ink py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl italic text-mist sm:text-4xl">
            {barInfo.name}, c&apos;est quoi ?
          </h2>
          <p className="mt-4 text-dust">{barInfo.description}</p>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {features.map((feature, index) => {
            const accentClass = accentClasses[index % accentClasses.length];
            return (
              <div
                key={feature.id}
                className="glow-card rounded-2xl border border-hairline bg-ink-raised p-6"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${accentClass}`}
                >
                  <FeatureIcon icon={feature.icon} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-mist">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dust">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
