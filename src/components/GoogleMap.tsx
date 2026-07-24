import { getFullAddress } from "@/lib/bar-data";

export default function GoogleMap() {
  const address = getFullAddress();
  const src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-hairline shadow-[0_0_40px_rgba(179,145,255,0.08)]">
      <iframe
        title={`Localisation de l'adresse : ${address}`}
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: 350 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="min-h-[350px] w-full"
      />
    </div>
  );
}
