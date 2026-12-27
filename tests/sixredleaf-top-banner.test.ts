import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("SixRedLeaf banner sits below the store nav and stays off TV boards", async () => {
  const [layout, navbar, banner, sitemap, bannerConfig] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/Navbar.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SixRedLeafTopBanner.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/useSixRedLeafBannerConfig.ts", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(layout, /SixRedLeafTopBanner/);
  assert.match(layout, /NEW DELIVERY MENU IS HERE/);
  const navClose = navbar.indexOf("</nav>");
  const bannerMount = navbar.indexOf("<SixRedLeafTopBanner />");
  assert.ok(navClose >= 0, "Navbar must keep the store menu navigator");
  assert.ok(bannerMount > navClose, "sponsored banner must render below the store menu navigator");
  assert.match(banner, /usePathname\(\)/);
  assert.match(banner, /pathname === "\/tv"/);
  assert.match(banner, /pathname === "\/tv2"/);
  assert.match(banner, /pathname\.startsWith\("\/tv\/"\)/);
  assert.match(banner, /pathname\.startsWith\("\/tv2\/"\)/);
  assert.match(banner, /return null/);
  assert.match(banner, /useSixRedLeafBannerConfig\(\)/);
  assert.match(banner, /!srl\.visible/);
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(bannerConfig, /https:\/\/sixredleaf.com\/delivery/);
  assert.match(banner, /Native cigarette carton delivery Toronto - Six Red Leaf \(Sponsored\)/);
  assert.match(sitemap, /SEO_PAGES\.map\(/);
});
