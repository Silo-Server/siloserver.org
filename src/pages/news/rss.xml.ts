import type { APIRoute } from "astro";
import { getPublishedNews } from "../../data/news";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
  const origin = site ?? new URL("https://siloserver.org");
  const abs = (path: string) => new URL(`${baseUrl}${path}`, origin).href;
  const posts = await getPublishedNews();

  const items = posts
    .map((post) => {
      const link = abs(`/news/${post.id}`);
      const category = post.data.category
        ? `\n      <category>${escapeXml(post.data.category)}</category>`
        : "";
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <description>${escapeXml(post.data.description)}</description>${category}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Silo News</title>
    <link>${escapeXml(abs("/news"))}</link>
    <atom:link href="${escapeXml(abs("/news/rss.xml"))}" rel="self" type="application/rss+xml" />
    <description>Updates from Silo, including releases and benchmarks.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
