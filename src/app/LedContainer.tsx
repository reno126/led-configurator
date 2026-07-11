import { use } from "react";
import type { FormOption } from "./LedForm";
import { LedForm } from "./LedForm";
import { getLedConfig } from "@/services/getLedConfig";
import type { LedConfig } from "@/infrastructure/apiTypes";

export function LedContainer() {
  const ledConfigPromise = getLedConfig();
  const ledConfig = use(ledConfigPromise);

  return (
    <div>
      <LedForm
        controllerOptions={ledControllerOptions}
        ledTypeOptions={mapRawDataToTypeOptions(ledConfig.ledTypes)}
      />
    </div>
  );
}

// raczej temp
function mapRawDataToTypeOptions(items: LedConfig["ledTypes"]): FormOption[] {
  return items.map((item) => ({
    label: item.name,
    value: item.id,
  }));
}

const ledControllerOptions = [
  { value: "wall", label: "Wall (classic)" },
  { value: "radio", label: "Remote pilot" },
  { value: "smart", label: "Smartphone" },
] satisfies FormOption[];
