import type { LedType } from "./apiTypes";
import type { FormOption } from "@/app/led/LedForm";

// optionaly data mapper run in service layer, if needed
export function mapRawDataToTypeOptions(items: LedType[]): FormOption[] {
  return items.map((item) => ({
    label: item.name,
    value: item.id,
  }));
}
