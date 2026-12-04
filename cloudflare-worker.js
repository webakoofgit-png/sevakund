export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/__locale") {
      const country = request.cf?.country ?? request.headers.get("x-vercel-ip-country");
      return Response.json(
        { country: /^[A-Z]{2}$/.test(country ?? "") ? country : undefined },
        { headers: { "Cache-Control": "private, no-store" } },
      );
    }
    return env.ASSETS.fetch(request);
  },
};
