import { createFileRoute } from "@tanstack/react-router";
import { VisionPage } from "@/components/site/institution";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/vision-mission")({
  head: () =>
    pageMetadata(
      "/vision-mission",
      "Vision & Mission",
      "Sevakund’s vision for human dignity, social justice and ecological care.",
      photos.agriculture,
      "/about",
    ),
  component: VisionPage,
});
