export const siteOrigin = "https://sevakund.com";
export const trustName = "Dr. Anilkumar Gaikwad Samajik Sevakund Trust";

export function pageMetadata(
  path: string,
  label: string,
  description: string,
  image: string,
  parent?: string,
) {
  const url = new URL(path, siteOrigin).href;
  const title = `${label} | Sevakund Trust`;
  const breadcrumbs = [{ name: "Home", item: siteOrigin + "/" }];
  if (parent)
    breadcrumbs.push({
      name: parent === "/about" ? "About Us" : "Our Focus Areas",
      item: siteOrigin + parent,
    });
  if (path !== "/") breadcrumbs.push({ name: label, item: url });

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: new URL(image, siteOrigin).href },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          path === "/"
            ? {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: trustName,
                url,
                foundingDate: "2023",
                email: "sevakund01@gmail.com",
                telephone: "+91-8788390876",
              }
            : {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: breadcrumbs.map((entry, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  ...entry,
                })),
              },
        ),
      },
    ],
  };
}
