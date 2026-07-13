export type HttpMethod = "GET" | "POST";

export type ApiOptions = Omit<RequestInit, "method" | "body">;

export type ApiResponse<TResponse> =
  | { success: true; data: TResponse }
  | { success: false; error: string };

export type GetFetcher<TResponse> = (
  options?: ApiOptions,
) => Promise<ApiResponse<TResponse>>;

export type PostFetcher<TResponse, TBody> = (
  body: TBody,
  options?: ApiOptions,
) => Promise<ApiResponse<TResponse>>;

const requestSetup = {
  GET: (options?: ApiOptions): RequestInit => options || {},

  POST: (body: unknown, options?: ApiOptions): RequestInit => ({
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  }),
} as const;

export function apiFactory<TResponse = unknown>(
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
  ): Promise<ApiResponse<unknown>> => {
    try {
      const finalOptions: RequestInit = {
        ...(method === "GET"
          ? requestSetup.GET(bodyOrOptions as ApiOptions)
          : requestSetup.POST(bodyOrOptions, options)),
        method,
      };

      const response = await fetch(url, finalOptions);

      if (!response.ok) {
        const message = await response.text();
        return { success: false, error: message || response.statusText };
      }

      if (
        response.status === 204 ||
        response.headers.get("content-length") === "0"
      ) {
        return { success: true, data: null };
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error(error);
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  };
}
