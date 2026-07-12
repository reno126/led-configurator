import { cachePromise } from "@/utils/cachePromise";
import { apiFactory } from "@/infrastructure/apiFactory";
import type { LedConfig } from "@/services/apiTypes";
import { GetLedConfigError } from "@/errors/apiErrors";

const fetchLedConfig = apiFactory<LedConfig>(
  "GET",
  "https://express-js-demo-wheat.vercel.app/api/led/config",
);

const ledTypesCache = cachePromise(async () => {
  const result = await fetchLedConfig();

  if (!result.success) {
    throw new GetLedConfigError(result.error, {
      context: "fetching Led Config",
    });
  }

  return result.data;
});

export const getLedConfig = ledTypesCache.get;
export const clearLedConfigCache = ledTypesCache.clear;
