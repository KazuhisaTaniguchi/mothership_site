"use client";

// 英語のトップの紹介動画の準備（2026-12-27）。動きは public/en/en.js（mock/design_en/script.js の「promo-video」）にある。
// 初めて開いたときは en.js が自分で準備する。ほかのページからブラウザーの「戻る」などで戻ったときは、
// 本文は作り直されるのに en.js は読み直されないので、ここでもう一度準備する（準備済みなら何もしない）
import { useEffect } from "react";

export function EnPromoInit() {
  useEffect(() => { (window as unknown as { initPromoVideo?: () => void }).initPromoVideo?.(); }, []);
  return null;
}
