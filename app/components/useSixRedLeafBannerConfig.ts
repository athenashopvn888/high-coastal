"use client";

import { useEffect, useState } from "react";

const CONFIG_URL =
  "https://xiunwctdcneminuiylip.supabase.co/rest/v1/fleet_banner_config?id=eq.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image";
const CONFIG_KEY = "sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve";

export const SRL_STORE_IDS: string[] = ["HC", "LC01", "high-coastal"];

const DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type BannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_BANNER_CONFIG: BannerConfig = {
  visible: false,
  href: DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

export function resolveSixRedLeafBannerConfig(
  rows: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): BannerConfig {
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!row || typeof row !== "object") return HIDDEN_BANNER_CONFIG;

  const record = row as Record<string, unknown>;
  if (record.enabled !== true) return HIDDEN_BANNER_CONFIG;
  if (record.disabled_stores != null && !Array.isArray(record.disabled_stores)) {
    return HIDDEN_BANNER_CONFIG;
  }

  const disabled = Array.isArray(record.disabled_stores)
    ? record.disabled_stores.map((s: unknown) => String(s).trim().toLowerCase())
    : [];
  const mine = new Set(storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean));
  const offForThisStore = disabled.some((s: string) => mine.has(s));

  return {
    visible: !offForThisStore,
    href: nonEmpty(record.href) ?? DEFAULT_HREF,
    desktopImage: nonEmpty(record.desktop_image),
    mobileImage: nonEmpty(record.mobile_image),
  };
}

export function useSixRedLeafBannerConfig(storeIds: string[] = SRL_STORE_IDS): BannerConfig {
  const [config, setConfig] = useState<BannerConfig>(HIDDEN_BANNER_CONFIG);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const ids = storeIds;

    fetch(CONFIG_URL, {
      cache: "no-store",
      headers: { apikey: CONFIG_KEY },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        setConfig(resolveSixRedLeafBannerConfig(rows, ids));
      })
      .catch(() => {
        setConfig(HIDDEN_BANNER_CONFIG);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [storeIds]);

  return config;
}
