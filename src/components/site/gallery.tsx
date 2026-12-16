import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useRef, useState } from "react";
import { galleryItems, photos } from "@/lib/sevakund-content";
import { contentFields, usePublishedContent } from "@/hooks/use-published-content";
import { Banner, Pager, Reveal, TextLink, useSwipe } from "./editorial";

const archive = [
  "sevakund-page-18-CqKjMa5T",
  "sevakund-page-19-D56FGPI4",
  "sevakund-page-20-Bzve2qiE",
  "sevakund-page-21-C17IvlxW",
].map((file, i) => ({
  title: `2024 trust profile, page ${i + 18}`,
  image: `/photos/${file}.webp`,
  alt: `Activity photos and press from page ${i + 18} of the 2024 trust profile`,
  category: "Trust profile",
}));

const media = [
  {
    title: "Press and public coverage",
    alt: "Press and public coverage",
    image: photos.watershed,
    category: "Media",
  },
  {
    title: "Ceremony and recognition moments",
    alt: "Ceremony and recognition moments",
    image: photos.awards,
    category: "Recognition",
  },
];

export function GalleryPage() {
  const published = usePublishedContent("Gallery");
  return (
    <>
      <Banner title="Gallery" />
      <Collection
        title="Field Gallery"
        items={galleryItems.map((item, index) => contentFields(published, `photo-${index}`, item))}
      />
      <Collection title="Media and Recognition" items={media} />
      <Collection title="Activities and press in the 2024 profile" items={archive} />
    </>
  );
}

function Collection({
  title,
  items,
  preview = false,
}: {
  title: string;
  items: { title: string; alt: string; image: string; category: string }[];
  preview?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const move = (direction: number) =>
    setIndex((current) => (current + direction + items.length) % items.length);
  const swipe = useSwipe(move);
  const item = items[index];
  if (!item) return null;

  return (
    <section className={`section gallery-collection ${preview ? "gallery-preview" : ""}`}>
      <div className="section__inner">
        <div className="section-heading-row">
          <Reveal className="section-heading">
            <h2>{title}</h2>
          </Reveal>
          {preview && <TextLink to="/gallery">View full gallery</TextLink>}
        </div>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <div className="gallery-grid">
            {items.map((photo, i) => (
              <Reveal className="image-reveal" key={photo.title}>
                <Dialog.Trigger asChild>
                  <button
                    type="button"
                    className="gallery-item"
                    onClick={(event) => {
                      trigger.current = event.currentTarget;
                      setIndex(i);
                    }}
                  >
                    <img src={photo.image} alt="" loading="lazy" decoding="async" />
                    <span className="gallery-item__caption">
                      <small>{photo.category}</small>
                      <strong>{photo.title}</strong>
                    </span>
                  </button>
                </Dialog.Trigger>
              </Reveal>
            ))}
          </div>
          <Dialog.Portal>
            <Dialog.Overlay className="lightbox" />
            <Dialog.Content
              className="lightbox__panel"
              {...swipe}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                trigger.current?.focus();
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") move(-1);
                if (event.key === "ArrowRight") move(1);
              }}
            >
              <img key={item.image} className="lightbox__image" src={item.image} alt={item.alt} />
              <div className="lightbox__caption" aria-live="polite">
                <Dialog.Description>
                  {item.category} · {index + 1} of {items.length}
                </Dialog.Description>
                <Dialog.Title>{item.title}</Dialog.Title>
                <div className="lightbox__controls">
                  <Pager move={move} />
                </div>
              </div>
              <Dialog.Close className="lightbox__close icon-button" aria-label="Close gallery">
                <X size={22} />
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
}

export function GalleryPreview() {
  const published = usePublishedContent("Gallery");
  return (
    <Collection
      title="Gallery"
      items={galleryItems
        .slice(0, 3)
        .map((item, index) => contentFields(published, `photo-${index}`, item))}
      preview
    />
  );
}
