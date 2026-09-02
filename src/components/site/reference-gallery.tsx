import Image from "next/image";

export type ReferenceItem = {
  /** Fill in once real job photos arrive. Leave undefined to render a slot. */
  src?: string;
  alt?: string;
  title: string;
  place: string;
  scope: string;
};

export function ReferenceGallery({ items }: { items: ReferenceItem[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="border border-ink/10 bg-white">
          <div className="relative aspect-[4/3] overflow-hidden bg-mist-200">
            {item.src ? (
              <Image
                src={item.src}
                alt={item.alt ?? item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            ) : (
              <PhotoSlot />
            )}
          </div>
          <div className="p-5">
            <p className="spec-label text-ink/65">{item.place}</p>
            <h3 className="mt-2 font-display text-lg font-bold tracking-tight">
              {item.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{item.scope}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function PhotoSlot() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full text-ink/10"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.4" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.4" />
      </svg>
      <span className="relative bg-mist-200 px-3 text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ink/70">
        [PLACEHOLDER
        <br />
        foto z realizace]
      </span>
    </div>
  );
}
