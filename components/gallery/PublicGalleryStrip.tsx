import MediaImage from "@/components/ui/MediaImage";
import type { PublicGalleryItem } from "@/lib/types";

type PublicGalleryStripProps = {
  items: PublicGalleryItem[];
  emptyMessage?: string;
};

export const PublicGalleryStrip = ({
  items,
  emptyMessage = "Published gallery photos will appear here.",
}: PublicGalleryStripProps): React.ReactElement | null => {
  if (items.length === 0) {
    return (
      <p className="text-sm text-keepers-stone" data-reveal="fade">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <figure
          key={item.id}
          className="relative aspect-[4/3] overflow-hidden"
          data-reveal="media"
          style={{ ["--reveal-delay" as string]: `${Math.min(index, 5) * 70}ms` }}
        >
          <MediaImage
            src={item.image}
            alt={item.caption || "Keepers gallery photo"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {item.caption ? (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-keepers-black to-transparent p-4 text-sm text-keepers-ivory">
              {item.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
};
