import type { PriceList } from "@/mocks/api";
import { apiPromise } from "./apiPromise";
import { cachePromise } from "@/utils/cachePromise";

const priceListCache = cachePromise(() =>
  apiPromise<PriceList>(
    "https://express-js-demo-wheat.vercel.app/api-demo-delayed/2",
  ),
);

export const getPriceList = priceListCache.get;
export const clearPriceListCache = priceListCache.clear;
