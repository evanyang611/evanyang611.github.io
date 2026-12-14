import zhHans from "./messages/zh-CN.json" with { type: "json" };
import zhHant from "./messages/zh-TW.json" with { type: "json" };
import en from "./messages/en.json" with { type: "json" };
import ja from "./messages/ja.json" with { type: "json" };
import type { Locale } from "./config";

export type PortfolioMessages = typeof zhHans;
export const MESSAGES: Record<Locale, PortfolioMessages> = {
  "zh-Hans": zhHans, "zh-Hant": zhHant, en, ja,
};
