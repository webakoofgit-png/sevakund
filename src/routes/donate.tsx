import { createFileRoute } from "@tanstack/react-router";
import { DonatePage } from "@/components/site/support";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/donate")({
  head: () =>
    pageMetadata(
      "/donate",
      "Donate",
      "Learn about Sevakund Trust’s ₹99 monthly membership and find official bank transfer details.",
      photos.programs,
    ),
  component: DonatePage,
});
