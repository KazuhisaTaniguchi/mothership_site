import type { Metadata } from "next";
import { EnMain } from "@/components/EnMain";
import { JsonLd } from "@/components/JsonLd";
import { FEATURES } from "@/content/en/pages";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

// 機能一覧（英語。2026-12-11）。中身は mock/design_en/features.html（scripts/sync-en.py が取り込む）
export const metadata: Metadata = pageMeta({ lang: "en", path: "/features/", title: FEATURES.title, description: FEATURES.description });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "MOTHERSHIP", path: "/en/" }, { name: "Features", path: "/en/features/" }])} />
      <EnMain page={FEATURES} />
    </>
  );
}
