import { menu } from "@/lib/bar-data";

export default function Menu() {
  return (
    <section id="carte" className="bg-ink py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl italic text-mist sm:text-4xl">La carte</h2>
          <p className="mt-4 text-dust">
            Cocktails signature, bières, vins et petites planches à partager.
          </p>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          {menu.map((category) => (
            <div key={category.id}>
              <h3 className="border-b border-neon-violet/25 pb-2 font-display text-xl italic text-neon-violet">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-4">
                {category.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-medium text-mist">{item.name}</p>
                      <p className="text-sm text-dust">{item.description}</p>
                    </div>
                    <span className="neon-amber whitespace-nowrap font-semibold">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
