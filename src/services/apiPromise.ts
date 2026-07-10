import { anyToError } from "@/utils/anyToError";
import { NetworkError } from "@/utils/errors";

export async function apiPromise<TResult>(url: string): Promise<TResult> {
  console.log("starting fetch");

  try {
    const response = await fetch(url);
    if (!response.ok) {
      const message = await response.text();
      throw new NetworkError(
        message,
        { context: "fetch.get" },
        response.status,
      );
    }

    return response.json();
  } catch (e) {
    console.error(e);
    throw anyToError(e);
  }
}
