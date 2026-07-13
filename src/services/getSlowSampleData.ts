import { cachePromise } from "@/utils/cachePromise";
import { apiFactory } from "@/infrastructure/apiFactory";
import { GetSlowSampleDataError } from "@/errors/apiErrors";
import { API_BASE_URL } from "@/config/api";

const fetchLedConfig = apiFactory<unknown>(
  "GET",
  `${API_BASE_URL}/api-demo-delayed/3`,
);

const slowSampleDataCache = cachePromise(async () => {
  const result = await fetchLedConfig();

  if (!result.success) {
    throw new GetSlowSampleDataError(result.error, {
      context: "fetching Led Config",
    });
  }

  return result.data;
});

export const getSlowSampleData = slowSampleDataCache.get;
