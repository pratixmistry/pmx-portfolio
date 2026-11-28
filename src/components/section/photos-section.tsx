import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { ArrowRight } from "lucide-react";

const STAGGER = 0.04;

type Photo = (typeof DATA.photos)[number];

// Masonry gallery of every travel photo; used on /travel
export function PhotoGallery({ photos = DATA.photos }: { photos?: readonly Photo[] }) {
  return (
    <div className="columns-2 gap-2 sm:columns-3">
      {photos.map((photo, index) => (
        <BlurFade
          key={photo.src}
          delay={(index % 3) * STAGGER}
          className="mb-2 break-inside-avoid"
        >
          <div className="overflow-hidden rounded-[8px]">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
            />
          </div>
        </BlurFade>
      ))}
    </div>
  );
}

// Homepage: three featured photos (matched by alt text) and a link to /travel
export default function PhotosSection() {
  const { heading, featured, link } = DATA.sections.photos;
  const photos = featured
    .map((alt) => DATA.photos.find((photo) => photo.alt === alt))
    .filter((photo): photo is Photo => Boolean(photo));

  return (
    <section id="photos">
      <div className="flex min-h-0 flex-col gap-y-4">
        <div className="flex items-center w-full">
          <h2 className="text-primary text-sm font-medium">{heading}</h2>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo, index) => (
            <BlurFade key={photo.src} delay={index * STAGGER}>
              <div className="overflow-hidden rounded-[8px]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="block aspect-[3/4] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </BlurFade>
          ))}
        </div>

        <a
          href={link.href}
          className="group inline-flex h-9 w-fit items-center gap-1 self-end rounded-lg border border-border px-3 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {link.label}
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </a>
      </div>
    </section>
  );
}
