import { getSlowSampleData } from "@/services/getSlowSampleData";
import { H } from "@/ui/typography";
import { use } from "react";

const ledConfigPromise = getSlowSampleData();

export default function AudioContainer() {
  const ledConfig = use(ledConfigPromise);

  return (
    <>
      <H tag="h2">Audio Configurator</H>
      <p className="text-gray-400">{JSON.stringify(ledConfig)}</p>
    </>
  );
}
