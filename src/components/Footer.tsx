import { barInfo, getFullAddress } from "@/lib/bar-data";

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-ink py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <p className="neon-violet font-script text-2xl">{barInfo.name}</p>
        <p className="text-sm text-dust">{getFullAddress()}</p>
        <div className="flex gap-4 text-sm text-dust">
          <a href={barInfo.socials.instagram} className="hover:text-neon-violet">
            Instagram
          </a>
          <a href={barInfo.socials.facebook} className="hover:text-neon-violet">
            Facebook
          </a>
          <a href={`tel:${barInfo.phone.replace(/\s/g, "")}`} className="hover:text-neon-violet">
            {barInfo.phone}
          </a>
        </div>
        <p className="text-xs text-dust/50">
          © {new Date().getFullYear()} {barInfo.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
