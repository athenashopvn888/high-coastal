import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { NATIVE_CIGARETTE_FAQS, nativeCigarettesPageJsonLd } from "../app/lib/storeIdentity.ts";

const read = (path: string) => readFileSync(path, "utf8");

test("Lakeshore Native cigarettes upgrade stays additive and keeps locked title, H1, and canonical", () => {
  const page = read("app/native-cigarettes-lakeshore/page.tsx");
  const sitemap = read("app/sitemap.ts");
  const home = read("app/HomePage.tsx");
  const footer = read("app/components/Footer.tsx");
  const info = read("app/info/[seoPage]/page.tsx");

  assert.match(page, /title: \{ absolute: title \}/);
  assert.match(page, /const title = "Native Cigarettes on Lakeshore — Clarkson \/ Port Credit"/);
  assert.match(page, /<h1>Native Cigarettes on Lakeshore — Clarkson \/ Port Credit<\/h1>/);
  assert.match(page, /alternates: \{ canonical \}/);
  assert.match(page, /getLiveMenu/);
  assert.match(page, /Live Cigarette Product-Card Grid/);
  assert.match(page, /Packs &amp; Cartons Only/);
  assert.match(page, /\/items\/cigarettes/);
  assert.match(page, /\/item\/\$\{item\.slug\}/);
  assert.match(page, /does not claim Indigenous Nation affiliation/);
  assert.doesNotMatch(page, /loose cigarettes?/i);
  assert.match(sitemap, /\$\{BASE\}\/native-cigarettes-lakeshore/);
  assert.match(sitemap, /priority: 0\.9/);
  assert.match(home, /native-cigarettes-lakeshore/);
  assert.match(footer, /native-cigarettes-lakeshore/);
  assert.match(info, /native-cigarettes-mississauga/);
});

test("Lakeshore Native cigarettes FAQs and JSON-LD cover the five local pack-and-carton questions", () => {
  assert.ok(NATIVE_CIGARETTE_FAQS.length >= 11);
  assert.ok(NATIVE_CIGARETTE_FAQS.some((faq) => /Clarkson and Port Credit/i.test(faq.question)));
  assert.ok(NATIVE_CIGARETTE_FAQS.some((faq) => /open 24 hours for packs and cartons/i.test(faq.question)));
  assert.ok(NATIVE_CIGARETTE_FAQS.some((faq) => /pack and carton prices/i.test(faq.question)));
  assert.ok(NATIVE_CIGARETTE_FAQS.some((faq) => /walk in, or ask about delivery/i.test(faq.question)));
  assert.ok(NATIVE_CIGARETTE_FAQS.some((faq) => /Grabba or smoke accessories/i.test(faq.question)));

  const schema = nativeCigarettesPageJsonLd();
  const types = schema["@graph"].map((node) => node["@type"]);
  assert.ok(types.includes("WebPage"));
  assert.ok(types.includes("FAQPage"));
  assert.ok(types.includes("BreadcrumbList"));
  const faqNode = schema["@graph"].find((node) => node["@type"] === "FAQPage") as {
    mainEntity: { name: string }[];
  };
  assert.equal(faqNode.mainEntity.length, NATIVE_CIGARETTE_FAQS.length);
  const crumbs = schema["@graph"].find((node) => node["@type"] === "BreadcrumbList") as {
    itemListElement: { name: string }[];
  };
  assert.equal(crumbs.itemListElement[0]?.name, "Home");
  assert.equal(crumbs.itemListElement[1]?.name, "Native Cigarettes on Lakeshore");
});
