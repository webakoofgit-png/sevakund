import { createFileRoute } from "@tanstack/react-router";
import { FounderPage } from "@/components/site/institution";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

export const Route = createFileRoute("/founder")({
  head: () =>
    pageMetadata(
      "/founder",
      "Founder",
      "The life, public service and awards of Dr. Anilkumar Baliram Gaikwad.",
      photos.founder,
      "/about",
    ),
  component: FounderPage,
});
