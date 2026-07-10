import type { FormValues } from "@/app/LedForm";
import { apiSaveConfig } from "@/mocks/api";

export async function postLedConfiguration(data: FormValues) {
  return await apiSaveConfig(data);
}
