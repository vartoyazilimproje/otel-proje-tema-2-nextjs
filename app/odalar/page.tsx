import { RoomCard } from "@/components/RoomCard";
import { SiteShell } from "@/components/Shell";
import { getRooms } from "@/lib/data";

export default async function RoomsPage() {
  const rooms = await getRooms();

  return (
    <SiteShell>
      <section className="mx-auto flex w-full max-w-container flex-col gap-xl px-gutter py-xl">
        <div className="mx-auto max-w-2xl space-y-md text-center">
          <h1 className="font-heading text-5xl font-bold leading-tight text-on-surface">Odalarımız</h1>
          <p className="text-lg leading-8 text-on-surface-variant">
            Varto'nun huzur veren doğasında, modern ve lüks konaklama deneyimi. Size en uygun odayı seçin.
          </p>
        </div>
        <div className="grid gap-md md:grid-cols-2">
          {rooms.map((room) => (
            <RoomCard room={room} key={room.id} horizontal />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
