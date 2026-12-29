import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  HIDDEN_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
  SRL_STORE_IDS,
} from "../app/components/useSixRedLeafBannerConfig.ts";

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
  assert.match(bannerConfig, /HIDDEN_BANNER_CONFIG/);
  assert.match(bannerConfig, /visible: false/);
  assert.doesNotMatch(bannerConfig, /visible: true/);
  assert.match(banner, /Native cigarette carton delivery Toronto - Six Red Leaf \(Sponsored\)/);
  assert.match(sitemap, /SEO_PAGES\.map\(/);
});

test("SixRedLeaf banner stays hidden until the switch explicitly enables this store", () => {
  assert.equal(HIDDEN_BANNER_CONFIG.visible, false);
  assert.deepEqual(SRL_STORE_IDS, ["HC", "LC01", "high-coastal"]);

  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ href: "https://sixredleaf.com/delivery" }]).visible, false);
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "HC" }]).visible,
    false,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["high-coastal"] }]).visible,
    false,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["LC01"] }]).visible,
    false,
  );

  const shown = resolveSixRedLeafBannerConfig([
    {
      enabled: true,
      disabled_stores: ["OTHER"],
      href: "https://sixredleaf.com/custom",
      desktop_image: "https://cdn.example/desktop.webp",
      mobile_image: "https://cdn.example/mobile.webp",
    },
  ]);
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://sixredleaf.com/custom");
  assert.equal(shown.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/mobile.webp");

  const fallback = resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: [] }]);
  assert.equal(fallback.visible, true);
  assert.equal(fallback.href, "https://sixredleaf.com/delivery");
  assert.equal(fallback.desktopImage, null);
  assert.equal(fallback.mobileImage, null);
});
