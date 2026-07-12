import { cachePromise } from "@/utils/cachePromise";
import { apiFactory } from "@/infrastructure/apiFactory";
import { GetLedConfigError } from "./errors";

const fetchLedConfig = apiFactory<unknown>(
  "GET",
  "https://express-js-demo-wheat.vercel.app/api-demo-delayed/3",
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

export const getSlowSampleData = ledTypesCache.get;
