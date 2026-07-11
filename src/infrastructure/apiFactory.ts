import { anyToError } from "@/utils/anyToError";
import { NetworkError } from "@/utils/errors";

export type HttpMethod = "GET" | "POST";

export type ApiOptions = Omit<RequestInit, "method" | "body">;

export type GetFetcher<TResponse> = (
  options?: ApiOptions,
) => Promise<TResponse>;

export type PostFetcher<TResponse, TBody> = (
  body: TBody,
  options?: ApiOptions,
) => Promise<TResponse>;

const requestSetup: Record<
  HttpMethod,
  (arg1: unknown, arg2?: ApiOptions) => RequestInit
> = {
  GET: (options) => (options as ApiOptions) || {},

  POST: (body, options) => ({
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  }),
};

export function apiFactory<TResponse>(
  method: "GET",
  url: string,
): GetFetcher<TResponse>;
export function apiFactory<TResponse, TBody = unknown>(
  method: "POST",
  url: string,
): PostFetcher<TResponse, TBody>;

export function apiFactory(method: HttpMethod, url: string) {
  return async (
    bodyOrOptions?: unknown,
    options?: ApiOptions,
  ): Promise<unknown> => {
    try {
      const finalOptions: RequestInit = {
        ...requestSetup[method](bodyOrOptions, options),
        method,
      };

      const response = await fetch(url, finalOptions);

      if (!response.ok) {
        const message = await response.text();
        throw new NetworkError(
          message || response.statusText,
          { context: `fetch.${method.toLowerCase()}` },
          response.status,
        );
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw anyToError(error);
    }
  };
}
