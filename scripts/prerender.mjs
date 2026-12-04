import { mkdir, mkdtemp, readFile, rmdir, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const output = "dist";
const bundle = "entry-prerender.js";
const server = await build({
  build: {
    ssr: "src/entry-prerender.tsx",
    write: false,
    rollupOptions: { output: { inlineDynamicImports: true, entryFileNames: bundle } },
  },
  ssr: { noExternal: false },
});
const entry = server.output.find((chunk) => chunk.type === "chunk" && chunk.isEntry);
// The intermediate bundle lives at project root so Node resolves the installed packages.
const work = await mkdtemp(join(process.cwd(), ".prerender-"));
const intermediate = join(work, "entry.mjs");
try {
  await writeFile(intermediate, entry.code);
  const { languages, renderLocale, siteProfile } = await import(pathToFileURL(intermediate).href);
  const template = await readFile(join(output, "index.html"), "utf8");
  const sitemapEntries = [];

  for (const language of languages) {
    for (const page of await renderLocale(language)) {
      const { pathname, url, direction, markup, seo } = page;
      const head = [
        `<title>${escape(seo.title)}</title>`,
        `<meta name="description" content="${escape(seo.description)}">`,
        `<meta property="og:title" content="${escape(seo.socialTitle)}">`,
        `<meta property="og:description" content="${escape(seo.socialDescription)}">`,
        `<meta property="og:url" content="${escape(seo.canonical)}">`,
        `<link rel="canonical" href="${escape(seo.canonical)}">`,
        ...seo.alternates.map(
          ({ code, url }) =>
            `<link rel="alternate" hreflang="${escape(code)}" href="${escape(url)}">`,
        ),
      ].join("\n");
      const html = template
        .replace('<html lang="en">', `<html lang="${language}" dir="${direction}">`)
        .replace(
          /<title>[^<]*<\/title>|<meta\s+(?:name="description"|property="og:(?:title|description)")[^>]*>/g,
          "",
        )
        .replace(
          "</head>",
          () =>
            head +
            '\n<noscript><style>[data-prerendered] [style*="opacity:0;"],[data-prerendered] [style$="opacity:0"]{opacity:1!important;transform:none!important}</style></noscript>\n</head>',
        )
        .replace(
          '<div id="root"></div>',
          () => `<div id="root" data-prerendered="${language}">${markup}</div>`,
        );

      await writePage(url, html);
      if (language === "en") {
        await writePage(
          pathname,
          html.replace("</head>", () => detectionMarkup(languages) + "\n</head>"),
        );
      }
      sitemapEntries.push(
        `<url><loc>${escape(seo.canonical)}</loc>${seo.alternates
          .map(
            ({ code, url }) =>
              `<xhtml:link rel="alternate" hreflang="${escape(code)}" href="${escape(url)}"/>`,
          )
          .join("")}</url>`,
      );
    }
  }

  await writeFile(
    join(output, "sitemap.xml"),
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      sitemapEntries.join("\n") +
      "\n</urlset>\n",
  );
  const robotsPath = join(output, "robots.txt");
  const robots = await readFile(robotsPath, "utf8");
  await writeFile(
    robotsPath,
    robots.trimEnd() + "\nSitemap: " + new URL("/sitemap.xml", siteProfile.website).href + "\n",
  );
} finally {
  await unlink(intermediate).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  await rmdir(work);
}

async function writePage(pathname, html) {
  const directory = join(output, pathname);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), html);
}

function detectionMarkup(languages) {
  return `<style>html[data-detecting-language] #root{visibility:hidden}</style>
<script>
(() => {
  var supported = ${JSON.stringify(languages.map((code) => code.toLowerCase()))};
  var saved;
  try {
    saved = localStorage.getItem("sevakund.language") || localStorage.getItem("i18nextLng");
  } catch {}
  var preferred = [saved].concat(navigator.languages && navigator.languages.length
    ? navigator.languages : [navigator.language]).filter(Boolean);
  for (var tag of preferred) {
    var subtags = tag.toLowerCase().split("-");
    while (subtags.length) {
      var language = subtags.join("-");
      if (supported.includes(language)) {
        if (language !== "en") hideUntilReady();
        return;
      }
      subtags.pop();
    }
  }
  hideUntilReady();
  function hideUntilReady() {
    document.documentElement.dataset.detectingLanguage = "";
    setTimeout(() => { delete document.documentElement.dataset.detectingLanguage; }, 2500);
  }
})();
</script>`;
}

function escape(value) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}
