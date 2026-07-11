import { cachePromise } from "@/utils/cachePromise";
import { apiFactory } from "@/infrastructure/apiFactory";
import type { LedConfig } from "@/services/apiTypes";

const ledTypesCache = cachePromise(
  apiFactory<LedConfig>(
    "GET",
    "https://express-js-demo-wheat.vercel.app/api/led/config",
  ),
);

export const getLedConfig = ledTypesCache.get;
export const clearLedConfigCache = ledTypesCache.clear;
