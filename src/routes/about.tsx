import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/institution";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMetadata(
      "/about",
      "About Us",
      "Learn about the trust’s history, values and community work in Maharashtra.",
      photos.programs,
    ),
  component: AboutPage,
});
