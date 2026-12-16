import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("Institutional routes", () => {
  it.each([
    "/",
    "/about",
    "/vision-mission",
    "/founder",
    "/focus-areas",
    "/activities",
    "/gallery",
    "/donate",
    "/contact",
    "/news",
    "/admin",
    "/healthcare",
    "/education",
    "/women-empowerment",
    "/watershed-rehabilitation",
    "/sustainable-agriculture",
    "/water-sanitation-hygiene",
  ])("matches the file-based page for %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
});
