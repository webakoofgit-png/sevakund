import { createFileRoute } from "@tanstack/react-router";
import { ActivitiesPage } from "@/components/site/institution";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/activities")({
  head: () =>
    pageMetadata(
      "/activities",
      "Activities",
      "Explore Sevakund’s education support, relief, healthcare and community outreach.",
      photos.community,
    ),
  component: ActivitiesPage,
});
