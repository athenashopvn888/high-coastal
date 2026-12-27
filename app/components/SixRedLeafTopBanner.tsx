"use client";

import { usePathname } from "next/navigation";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

const DESKTOP_SRC = "/images/sixredleaf-delivery-desktop.webp";
const MOBILE_SRC = "/images/sixredleaf-delivery-mobile.webp";
const BANNER_ALT = "Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)";
const BANNER_LABEL = "SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)";

function isTvBoardPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname === "/tv" || pathname === "/tv2" || pathname.startsWith("/tv/") || pathname.startsWith("/tv2/");
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const srl = useSixRedLeafBannerConfig();
  if (isTvBoardPath(pathname) || !srl.visible) return null;

  return (
    <div className={styles.wrap} data-sixredleaf-top-banner="">
      <a
        className={styles.banner}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={BANNER_LABEL}
      >
        <picture>
          <source media="(min-width: 768px)" srcSet={srl.desktopImage ?? DESKTOP_SRC} width={1440} height={480} />
          <img
            className={styles.image}
            src={srl.mobileImage ?? MOBILE_SRC}
            alt={BANNER_ALT}
            width={800}
            height={800}
            loading="eager"
            fetchPriority="high"
          />
        </picture>
      </a>
    </div>
  );
}
