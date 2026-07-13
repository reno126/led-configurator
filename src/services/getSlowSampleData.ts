import { apiFactory } from "@/infrastructure/apiFactory";
import { GetSlowSampleDataError } from "@/errors/apiErrors";
import { API_BASE_URL } from "@/config/api";

const fetchLedConfig = apiFactory<unknown>(
  "GET",
  `${API_BASE_URL}/api-demo-delayed/3`,
);

export async function getSlowSampleData() {
  const result = await fetchLedConfig();

  if (!result.success) {
    throw new GetSlowSampleDataError(result.error, {
      context: "fetching Led Config",
    });
  }

  return result.data;
}
