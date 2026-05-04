import * as Icons from "lucide-react";
import type { Amenity } from "@/lib/types";

export function AmenityGrid({ amenities }: { amenities: Amenity[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {amenities.map((amenity) => {
        const iconMap = Icons as unknown as Record<string, React.ComponentType<Icons.LucideProps>>;
        const Icon = iconMap[amenity.icon] ?? Icons.Sparkles;
        return (
          <article key={amenity.id} className="rounded-xl border border-surface-container-high bg-white p-6 shadow-ambient">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary-container/20 text-primary">
              <Icon size={22} />
            </span>
            <h3 className="font-heading text-xl font-semibold text-on-surface">{amenity.title}</h3>
            <p className="mt-3 text-sm leading-6 text-on-surface-variant">{amenity.description}</p>
          </article>
        );
      })}
    </div>
  );
}
