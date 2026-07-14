import { apiFactory } from "@/infrastructure/apiFactory";
import type { LedConfig } from "@/services/apiTypes";
import { GetLedConfigError } from "@/errors/apiErrors";
import { API_BASE_URL } from "@/config/api";

const fetchLedConfig = apiFactory<LedConfig>(
  "GET",
  `${API_BASE_URL}/api/led/config`,
);

export async function getLedConfig() {
  const result = await fetchLedConfig();

  if (!result.success) {
    throw new GetLedConfigError(result.error, {
      context: "fetching Led Config",
    });
  }

  return result.data;
}
