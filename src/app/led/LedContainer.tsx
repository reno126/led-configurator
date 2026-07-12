import { use } from "react";
import { LedForm, type FormOption } from "@/app/led/LedForm";
import { getLedConfig } from "@/services/getLedConfig";
import type { LedConfig } from "@/services/apiTypes";
import { H } from "@/ui/typography";

export default function LedContainer() {
  const ledConfigPromise = getLedConfig();
  const ledConfig = use(ledConfigPromise);

  return (
    <>
      <H tag="h2">Led Configurator</H>
      <LedForm
        controllerOptions={staticLedControllerOptions}
        ledTypeOptions={mapRawDataToTypeOptions(ledConfig.ledTypes)}
      />
    </>
  );
}

// toDo: optionaly data mapper can be moved to service layer
function mapRawDataToTypeOptions(items: LedConfig["ledTypes"]): FormOption[] {
  return items.map((item) => ({
    label: item.name,
    value: item.id,
  }));
}

const staticLedControllerOptions = [
  { value: "wall", label: "Wall (classic)" },
  { value: "radio", label: "Remote pilot" },
  { value: "smart", label: "Smartphone" },
] satisfies FormOption[];
