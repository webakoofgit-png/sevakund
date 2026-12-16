import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/support";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMetadata(
      "/contact",
      "Contact Us",
      "Find Sevakund Trust’s office in Warje, Pune, and contact the team.",
      photos.community,
    ),
  component: ContactPage,
});
