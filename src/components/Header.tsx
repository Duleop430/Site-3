import Link from "next/link";
import { barInfo } from "@/lib/bar-data";

const navLinks = [
  { href: "#a-propos", label: "Le bar" },
  { href: "#galerie", label: "Galerie" },
  { href: "#carte", label: "La carte" },
  { href: "#reservation", label: "Réserver" },
  { href: "#infos", label: "Infos pratiques" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="#top" className="flex items-baseline gap-2">
          <span className="neon-violet font-script text-3xl sm:text-4xl">
            {barInfo.name}
          </span>
        </Link>
        <nav className="hidden gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-eyebrow text-sm tracking-[0.15em] text-dust transition-colors hover:text-neon-violet"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#reservation"
          className="rounded-full border border-neon-violet/50 px-4 py-2 font-eyebrow text-sm tracking-[0.1em] text-neon-violet transition-all hover:border-neon-violet hover:bg-neon-violet/10 hover:shadow-[0_0_20px_rgba(179,145,255,0.35)]"
        >
          Réserver
        </Link>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-hairline px-4 py-2 md:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap font-eyebrow text-sm tracking-[0.1em] text-dust hover:text-neon-violet"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
