import type { GalleryImage } from "@/lib/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <div className="grid auto-rows-[260px] gap-5 md:grid-cols-3">
      {images.map((image, index) => (
        <figure
          key={image.id}
          className={`group relative overflow-hidden rounded-xl bg-surface-container shadow-ambient ${
            index === 0 ? "md:col-span-2 md:row-span-2" : ""
          }`}
        >
          <img src={image.url} alt={image.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-5 text-white">
            <span className="label-caps text-primary-container">{image.category}</span>
            <h3 className="mt-2 font-heading text-lg font-semibold">{image.title}</h3>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
