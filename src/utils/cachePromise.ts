export function cachePromise<T, Args extends []>(
  factory: (...args: Args) => Promise<T>,
) {
  let cached: Promise<T> | null = null;

  return {
    get: (...args: Args): Promise<T> => {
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
