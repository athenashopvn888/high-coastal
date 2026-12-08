import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  getDeliveryCatalog,
  resetDeliveryCatalogCache,
  resolveDeliveryCatalog,
} from "../app/lib/deliveryCatalog.ts";

const STORE = "LC01";

function product(id: string) {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    images: [] as string[],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(`p${index + 1}`)),
    ...extra,
  };
}

function mockFetch(body: unknown, status = 200) {
  return async () => new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("a 49-product same-store catalog is the live menu", () => {
  const snapshot = [product("snapshot")];
  const decided = resolveDeliveryCatalog({ status: 200, data: catalog(49), saved: null, snapshot });
  assert.equal(decided.source, "live");
  assert.equal(decided.products.length, 49);
  assert.equal(decided.products[0]?.publicProductId, "p1");
  assert.equal(resolveDeliveryCatalog({ status: 200, data: catalog(1), saved: null, snapshot }).products.length, 1);
});

test("a failed fetch keeps the last good menu, then the shipped snapshot", async () => {
  resetDeliveryCatalogCache();
  const snapshot = [product("snapshot")];
  const original = globalThis.fetch;
  try {
    globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
    const live = await getDeliveryCatalog(snapshot);
    assert.equal(live.length, 49);

    globalThis.fetch = (async () => {
      throw new Error("network");
    }) as typeof fetch;
    const kept = await getDeliveryCatalog(snapshot);
    assert.equal(kept.length, 49);
    assert.equal(kept[0]?.publicProductId, "p1");

    const rejected = resolveDeliveryCatalog({
      status: 500,
      data: { ok: false, storeId: STORE },
      saved: live,
      snapshot,
    });
    assert.equal(rejected.source, "last-good");
    assert.equal(rejected.products.length, 49);

    resetDeliveryCatalogCache();
    const cold = await getDeliveryCatalog(snapshot);
    assert.deepEqual(cold, snapshot);
    assert.equal(resolveDeliveryCatalog({ status: 0, data: null, saved: null, snapshot }).source, "snapshot");
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("another store, an empty list, or an unpriced row does not replace the menu", () => {
  const snapshot = [product("snapshot")];
  const saved = catalog(49).products;
  const wrongStore = resolveDeliveryCatalog({
    status: 200,
    data: catalog(2, { storeId: "OTHER" }),
    saved,
    snapshot,
  });
  assert.equal(wrongStore.source, "last-good");
  assert.equal(wrongStore.products.length, 49);

  const empty = resolveDeliveryCatalog({
    status: 200,
    data: catalog(0),
    saved: null,
    snapshot,
  });
  assert.equal(empty.source, "snapshot");
  assert.equal(empty.products[0]?.publicProductId, "snapshot");

  const unpriced = resolveDeliveryCatalog({
    status: 200,
    data: {
      ok: true,
      storeId: STORE,
      products: [{ publicProductId: "bare", name: "Bare", tier: "Exotics", images: [], priceOptions: [] }],
    },
    saved: null,
    snapshot,
  });
  assert.equal(unpriced.source, "snapshot");
});

test("the delivery page uses the catalog loader and keeps the shipped snapshot", () => {
  const page = readFileSync("app/delivery/page.tsx", "utf8");
  const content = readFileSync("app/delivery/DeliveryContent.tsx", "utf8");
  const loader = readFileSync("app/lib/deliveryCatalog.ts", "utf8");
  const menu = JSON.parse(readFileSync("app/delivery/delivery-menu.json", "utf8")) as { products: unknown[] };
  assert.match(page, /getDeliveryCatalog\(menu\.products/);
  assert.match(page, /canonical: "https:\/\/www\.highcoastalcannabis\.com\/delivery"/);
  assert.match(page, /numberOfItems: menu\.products\.length/);
  assert.match(content, /store=LC01/);
  assert.doesNotMatch(`${page}\n${content}\n${loader}`, /length >= 50|MIN_PRODUCTS/);
  assert.equal(menu.products.length, 63);
});
