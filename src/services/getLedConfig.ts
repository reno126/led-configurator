import { apiPromise } from "./apiPromise";
import { cachePromise } from "@/utils/cachePromise";
import type { LedConfig } from "./apiTypes";

const ledConfigCache = cachePromise(() =>
  apiPromise<LedConfig>(
    "https://express-js-demo-wheat.vercel.app/api/led/config",
  ),
);

export const getLedConfig = ledConfigCache.get;
export const clearLedConfigCache = ledConfigCache.clear;
