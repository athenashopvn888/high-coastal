import { NextResponse } from "next/server";
import { getCigaretteSnapshot, reconcileSurfaceItems, snapshotHeaders, toPublicCigaretteState } from "../../lib/cigaretteFeed";
import { allFlowers, allItems } from "../../lib/products";
import { getTvData } from "../../lib/fullPos";

export const runtime = "nodejs";

// The server reads POS independently of the cigarette schedule.
export const revalidate = 0;

export async function GET(request: Request) {
  const type = new URL(request.url).searchParams.get("type") || "flowers";
  // Warm the shared stock cache before the cigarette snapshot reads it. The
  // snapshot's own fetch budget is shorter than this menu read.
  const { body, headers, dataset } = await getTvData({
    type,
    staticFlowers: allFlowers,
    staticItems: allItems,
  });
  const snap = await getCigaretteSnapshot();
  const cigHeaders = snapshotHeaders(snap);

  let payload: unknown[] = body;
  if (type === "items" && Array.isArray(body)) {
    payload = reconcileSurfaceItems(dataset.items, [], toPublicCigaretteState(snap).tv);
    headers["x-tv-data-item-count"] = String(payload.length);
  }

  return NextResponse.json(payload, { headers: { ...headers, ...cigHeaders } });
}
