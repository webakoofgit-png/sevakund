import { createFileRoute } from "@tanstack/react-router";
import { DonatePage } from "@/components/site/support";
import { pageMetadata } from "@/lib/route-metadata";
import { photos } from "@/lib/sevakund-content";

function getMembershipCheckoutUrl() {
  const configuredUrl = import.meta.env["VITE_MEMBERSHIP_CHECKOUT_URL"];
  if (typeof configuredUrl !== "string") return undefined;

  const url = URL.parse(configuredUrl);
  if (url?.protocol === "https:" && !url.username && !url.password) return url.href;

  return undefined;
}

export const Route = createFileRoute("/donate")({
  head: () =>
    pageMetadata(
      "/donate",
      "Donate",
      "Learn about Sevakund Trust’s ₹99 monthly membership and find official bank transfer details.",
      photos.programs,
    ),
  component: () => <DonatePage membershipCheckoutUrl={getMembershipCheckoutUrl()} />,
});
