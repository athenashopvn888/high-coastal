import type { Metadata } from "next";
import DeliveryContent from "./DeliveryContent";
import menu from "./delivery-menu.json";
import { getDeliveryCatalog } from "../lib/deliveryCatalog";

export const metadata: Metadata = {
  title: "Delivery Menu | High Coastal Cannabis",
  description: "Browse the High Coastal Cannabis delivery product catalog and compare flower tiers and prices.",
  alternates: { canonical: "https://www.highcoastalcannabis.com/delivery" },
};

export default async function DeliveryPage() {
  const products = await getDeliveryCatalog(menu.products);
  const structuredData = { "@context": "https://schema.org", "@type": "CollectionPage", name: "High Coastal Cannabis Delivery Menu", url: "https://www.highcoastalcannabis.com/delivery", mainEntity: { "@type": "ItemList", numberOfItems: menu.products.length, itemListElement: menu.products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name })) } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><DeliveryContent initialProducts={products} /></>;
}
