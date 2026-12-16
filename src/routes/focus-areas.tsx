import { createFileRoute } from "@tanstack/react-router";
import { FocusIndexPage } from "@/components/site/institution";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/focus-areas")({
  head: () =>
    pageMetadata(
      "/focus-areas",
      "Our Focus Areas",
      "Explore all six focus areas of Sevakund Trust.",
      photos.programs,
    ),
  component: FocusIndexPage,
});
