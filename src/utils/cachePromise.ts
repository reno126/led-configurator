export function cachePromise<T>(factory: () => Promise<T>) {
  let cached: Promise<T> | null = null;

  return {
    get: (): Promise<T> => {
      if (!cached) {
        cached = factory();
      }
      return cached;
    },
    clear: (): void => {
      cached = null;
    },
  };
}
