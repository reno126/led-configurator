import { getSlowSampleData } from "@/services/getSlowSampleData";
import { use } from "react";

export default function AudioConfigurator() {
  const ledConfigPromise = getSlowSampleData();
  const ledConfig = use(ledConfigPromise);

  return <div>Audio Configurator{JSON.stringify(ledConfig)}</div>;
}
