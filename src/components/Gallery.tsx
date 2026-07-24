import { gallery } from "@/lib/bar-data";
import GalleryLightbox from "@/components/GalleryLightbox";

export default function Gallery() {
  return (
    <section id="galerie" className="bg-ink-soft py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl italic text-mist sm:text-4xl">Galerie photo</h2>
          <p className="mt-4 text-dust">
            Un aperçu de l&apos;ambiance du bar, de nos soirées et de nos cocktails.
          </p>
        </div>
        <GalleryLightbox photos={gallery} />
      </div>
    </section>
  );
}
