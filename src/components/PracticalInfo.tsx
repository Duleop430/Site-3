import { barInfo, getFullAddress } from "@/lib/bar-data";
import GoogleMap from "@/components/GoogleMap";

export default function PracticalInfo() {
  return (
    <section id="infos" className="bg-ink py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl italic text-mist sm:text-4xl">
            Infos pratiques
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <InfoBlock title="Adresse">
              <p>{getFullAddress()}</p>
            </InfoBlock>

            <InfoBlock title="Contact">
              <p>
                <a href={`tel:${barInfo.phone.replace(/\s/g, "")}`} className="hover:text-neon-violet">
                  {barInfo.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${barInfo.email}`} className="hover:text-neon-violet">
                  {barInfo.email}
                </a>
              </p>
            </InfoBlock>

            <InfoBlock title="Horaires d'ouverture">
              <ul className="space-y-1">
                {barInfo.hours.map((entry) => (
                  <li key={entry.day} className="flex justify-between gap-4">
                    <span className="text-dust">{entry.day}</span>
                    <span className="font-medium text-mist">{entry.hours}</span>
                  </li>
                ))}
              </ul>
            </InfoBlock>
          </div>

          <GoogleMap />
        </div>
      </div>
    </section>
  );
}

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-lg italic text-neon-violet">{title}</h3>
      <div className="mt-2 text-mist/85">{children}</div>
    </div>
  );
}
