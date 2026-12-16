import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/gallery";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageMetadata(
      "/gallery",
      "Gallery",
      "Photographs from Sevakund’s outreach, activities, ceremonies and trust profile.",
      photos.community,
    ),
  component: GalleryPage,
});
