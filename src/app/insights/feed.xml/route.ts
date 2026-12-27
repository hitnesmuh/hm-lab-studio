import { getInsights } from "@/lib/content/insights";
import { site } from "@/lib/site";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RSS 2.0 untuk artikel Insight. */
export function GET() {
  const articles = getInsights();
  const feedUrl = `${site.url}/insights/feed.xml`;
  const items = articles
    .map((a) => {
      const url = `${site.url}/insights/${a.slug}`;
      return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(a.description)}</description>
      <category>${esc(a.category)}</category>
      <pubDate>${new Date(`${a.published}T00:00:00+07:00`).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");
  const newest = articles[0];
  const last = newest ? `\n    <lastBuildDate>${new Date(`${newest.updated ?? newest.published}T00:00:00+07:00`).toUTCString()}</lastBuildDate>` : "";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`Insight — ${site.name}`)}</title>
    <link>${site.url}/insights</link>
    <description>${esc("Panduan praktis seputar pembuatan website, web app, aplikasi mobile, dan UI/UX dari HITS Digital Studio.")}</description>
    <language>id-ID</language>${last}
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
