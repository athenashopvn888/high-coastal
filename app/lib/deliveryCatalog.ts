export const DELIVERY_STORE_ID = "LC01";
export const DELIVERY_CATALOG_URL = `https://milestone-1-demo.vercel.app/api/catalog?store=${DELIVERY_STORE_ID}`;

type CachedMenu = unknown[];
const memory = globalThis as typeof globalThis & { __lc01DeliveryLastGood?: CachedMenu };

export type DeliveryMenuSource = "live" | "last-good" | "snapshot";

/**
 * A same-store catalog with priced products is the menu.
 * A count floor of 50 rejected the live 49-product catalog.
 * A bad read keeps the last good menu, then the shipped snapshot.
 */
export function resolveDeliveryCatalog<T>(input: {
  status: number;
  data: unknown;
  saved: T[] | null;
  snapshot: T[];
}): { products: T[]; source: DeliveryMenuSource } {
  const fallback = (): { products: T[]; source: DeliveryMenuSource } => {
    if (input.saved && input.saved.length > 0) return { products: input.saved, source: "last-good" };
    return { products: input.snapshot, source: "snapshot" };
  };
  if (!input.data || typeof input.data !== "object") return fallback();
  const data = input.data as Record<string, unknown>;
  if (data.code === "STORE_NOT_FOUND") return fallback();
  if (input.status < 200 || input.status >= 300 || data.ok === false) return fallback();
  if (data.storeId !== DELIVERY_STORE_ID) return fallback();
  const products = pricedProducts<T>(data.products);
  if (products.length === 0) return fallback();
  return { products, source: "live" };
}

export function resetDeliveryCatalogCache(): void {
  memory.__lc01DeliveryLastGood = undefined;
}

export async function getDeliveryCatalog<T>(snapshot: T[]): Promise<T[]> {
  const saved = (memory.__lc01DeliveryLastGood as T[] | undefined) ?? null;
  try {
    const response = await fetch(DELIVERY_CATALOG_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(15000),
    });
    const text = await response.text();
    let data: unknown = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
    const decided = resolveDeliveryCatalog({ status: response.status, data, saved, snapshot });
    if (decided.source === "live") memory.__lc01DeliveryLastGood = decided.products;
    return decided.products;
  } catch {
    return saved && saved.length > 0 ? saved : snapshot;
  }
}

function pricedProducts<T>(raw: unknown): T[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isPricedDeliveryProduct) as T[];
}

function isPricedDeliveryProduct(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const product = value as Record<string, unknown>;
  if (typeof product.publicProductId !== "string" || product.publicProductId.length === 0) return false;
  if (typeof product.name !== "string" || product.name.trim().length === 0) return false;
  if (typeof product.tier !== "string" || product.tier.length === 0) return false;
  if (!Array.isArray(product.images)) return false;
  if (!Array.isArray(product.priceOptions) || product.priceOptions.length === 0) return false;
  return product.priceOptions.every((option) => {
    if (!option || typeof option !== "object") return false;
    const price = (option as { price?: unknown }).price;
    return typeof price === "number" && Number.isFinite(price);
  });
}
