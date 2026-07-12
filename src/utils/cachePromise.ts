export function cachePromise<TPromise, Args extends []>(
  factory: (...args: Args) => Promise<TPromise>,
) {
  let cached: Promise<TPromise> | null = null;

  return {
    get: (...args: Args): Promise<TPromise> => {
      if (!cached) {
        cached = factory(...args);
      }
      return cached;
    },
    clear: (): void => {
      cached = null;
    },
  };
}
