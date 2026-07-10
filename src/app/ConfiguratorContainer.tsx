import { use } from "react";
import { getPriceList } from "../services/getPriceList";

export default function ConfiguratorContainer() {
  const priceListPromise = getPriceList();
  const priceList = use(priceListPromise);
  console.log(priceList);

  return <div>ConfiguratorContainer</div>;
}
