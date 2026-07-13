import { use } from "react";
import { LedForm, type FormOption } from "@/app/led/LedForm";
import { getLedConfig } from "@/services/getLedConfig";
import { H } from "@/ui/typography";
import { mapRawDataToTypeOptions } from "@/services/ledConfigMapper";

const ledConfigPromise = getLedConfig();

export default function LedContainer() {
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

const staticLedControllerOptions = [
  { value: "wall", label: "Wall (classic)" },
  { value: "radio", label: "Remote pilot" },
  { value: "smart", label: "Smartphone" },
] satisfies FormOption[];
