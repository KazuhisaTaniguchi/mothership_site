import type { Metadata } from "next";
import { EnMain } from "@/components/EnMain";
import { JsonLd } from "@/components/JsonLd";
import { ALL_FAQ, FAQ } from "@/content/en/pages";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

// よくある質問（英語。2026-12-11）。中身は mock/design_en/faq.html（scripts/sync-en.py が取り込む）。トップには 6 問だけ
export const metadata: Metadata = pageMeta({ lang: "en", path: "/faq/", title: FAQ.title, description: FAQ.description });

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "MOTHERSHIP", path: "/en/" }, { name: "FAQ", path: "/en/faq/" }]), faqLd(ALL_FAQ, "en")]} />
      <EnMain page={FAQ} />
    </>
  );
}
