import { createFileRoute } from "@tanstack/react-router";
import { FocusDetailPage } from "@/components/site/institution";
import { pageMetadata } from "@/lib/route-metadata";
import { focusAreas } from "@/lib/sevakund-content";

const area = focusAreas[3];

export const Route = createFileRoute("/watershed-rehabilitation")({
  head: () => pageMetadata(area.path, area.navLabel, area.summary, area.image, "/focus-areas"),
  component: () => <FocusDetailPage area={area} />,
});
