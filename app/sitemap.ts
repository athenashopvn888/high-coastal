import { getLiveMenu } from "./lib/liveMenu";
import { loadFleetArticles } from "./lib/fleet/articles";
import type { MetadataRoute } from "next";
import { isHiddenCigaretteGuide, isHiddenCigaretteItem } from "./lib/cigaretteVisibility";
import { DELIVERY_GUIDE_REGISTRY } from "./lib/deliveryGuideRegistry";
import { TIER_CONFIG, CATEGORY_CONFIG } from "./lib/products";
import { SEO_PAGES } from "./lib/seoPages";
import { RESOURCE_PAGES } from "./resources/resourceData";
import { GUIDE_REGISTRY } from "./lib/guideRegistry";
import { SHOW_CIGARETTES } from "./lib/siteConfig";

// Products come from the same loader as /api/tv-data on every request.
export const dynamic = "force-dynamic";

// ONE product loader (same as /api/tv-data), filled per request by __loadMenuData(). Grok 2026-10-09.
let __menu!: Awaited<ReturnType<typeof getLiveMenu>>;
async function __loadMenuData(): Promise<void> {
  __menu = await getLiveMenu();

}

const BASE = "https://www.highcoastalcannabis.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    await __loadMenuData();
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/careers/budtender`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/weed-dispensary-mississauga`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/visit`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/24-hour-dispensary-mississauga`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/high-coastal-visit`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/hours`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/delivery`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/cannabis-delivery-lakeshore`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    ...(SHOW_CIGARETTES ? [{ url: `${BASE}/native-cigarettes-lakeshore`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 }] : []),
    { url: `${BASE}/nicotine-vape-lakeshore`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
  ];

  const tierPages: MetadataRoute.Sitemap = Object.values(TIER_CONFIG).flatMap((t) => [
    {
      url: `${BASE}/${t.shortSlug}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${BASE}/${t.slug}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.85,
    },
  ]);

  const itemPages: MetadataRoute.Sitemap = Object.values(CATEGORY_CONFIG).filter((c) => SHOW_CIGARETTES || c.slug !== "cigarettes").map((c) => ({
    url: `${BASE}/items/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const flowerPages: MetadataRoute.Sitemap = __menu.flowers.map((f) => ({
    url: `${BASE}/flower/${f.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const itemDetailPages: MetadataRoute.Sitemap = __menu.items.filter((i) => !isHiddenCigaretteItem(i)).map((i) => ({
    url: `${BASE}/item/${i.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const resourcePages: MetadataRoute.Sitemap = [
    ...RESOURCE_PAGES.filter((page) => SHOW_CIGARETTES || !page.slug.startsWith("native-smokes")).map((page) => ({
      url: page.slug ? `${BASE}/resources/${page.slug}` : `${BASE}/resources`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page.slug ? 0.6 : 0.7,
    })),
    {
      url: `${BASE}/resources/what-is-rosin`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${BASE}/resources/what-is-cannabis-distillate`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${BASE}/resources/solventless-vs-solvent-concentrates`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${BASE}/resources/pink-godzilla-strain`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${BASE}/resources/how-to-store-rosin`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${BASE}/resources/how-to-clean-a-quartz-banger`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ];

  const seoPages: MetadataRoute.Sitemap = SEO_PAGES.map((p) => ({
    url: `${BASE}/info/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })).filter((page) => SHOW_CIGARETTES || !page.url.endsWith("/native-cigarettes-mississauga"));

  const guidePages: MetadataRoute.Sitemap = [...GUIDE_REGISTRY, ...DELIVERY_GUIDE_REGISTRY].filter((guide) => !isHiddenCigaretteGuide(guide)).map((guide) => ({
    url: `${BASE}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const guideIndex: MetadataRoute.Sitemap = [
    { url: `${BASE}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  let fleetArticlePages: MetadataRoute.Sitemap = [];
  try {
    const loaded = await loadFleetArticles();
    if (loaded.ok) {
      const codedSlugs = new Set(RESOURCE_PAGES.map((page) => page.slug));
      fleetArticlePages = loaded.articles.filter((article) => !codedSlugs.has(article.slug)).map((article) => ({
        url: `${BASE}/articles/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
    }
  } catch {
    fleetArticlePages = [];
  }

  return [...guideIndex, ...staticPages, ...tierPages, ...itemPages, ...flowerPages, ...itemDetailPages, ...resourcePages, ...seoPages, ...guidePages, ...fleetArticlePages];
}
