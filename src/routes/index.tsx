import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/")({
  head: () =>
    pageMetadata(
      "/",
      "Community service with dignity",
      "Health, education, women’s empowerment and community development across Maharashtra.",
      photos.community,
    ),
  component: HomePage,
});
