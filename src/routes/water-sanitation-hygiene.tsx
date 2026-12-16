import { createFileRoute } from "@tanstack/react-router";
import { FocusDetailPage } from "@/components/site/institution";
import { pageMetadata } from "@/lib/route-metadata";
import { focusAreas } from "@/lib/sevakund-content";

const area = focusAreas[5];

export const Route = createFileRoute("/water-sanitation-hygiene")({
  head: () => pageMetadata(area.path, area.navLabel, area.summary, area.image, "/focus-areas"),
  component: () => <FocusDetailPage area={area} />,
});
