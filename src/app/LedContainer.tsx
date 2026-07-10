import { use } from "react";
import { getPriceList } from "../services/getPriceList";
import type { FormOption } from "./LedForm";
import { LedForm } from "./LedForm";

export function LedContainer() {
  const priceListPromise = getPriceList();
  const priceList = use(priceListPromise);
  console.log(priceList);

  return (
    <div>
      <LedForm
        controllerOptions={mapRawDataToTypeOptions(priceList.items)}
        ledTypeOptions={ledTypeOptions}
      />
    </div>
  );
}

// raczej temp
function mapRawDataToTypeOptions(items: string[]): FormOption[] {
  return items.map((item, index) => ({
    label: item,
    value: index.toString(),
  }));
}

const ledTypeOptions = [
  { value: "rgb", label: "RGB Multicolor" },
  { value: "warm", label: "Warm White" },
  { value: "cold", label: "Cold White" },
] satisfies FormOption[];
