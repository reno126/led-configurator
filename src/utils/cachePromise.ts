export function cachePromise<TPromise, Args extends []>(
  factory: (...args: Args) => Promise<TPromise>,
) {
  let cached: Promise<TPromise> | null = null;

  return {
    get: (...args: Args): Promise<TPromise> => {
      if (!cached) {
        cached = factory(...args).catch((err) => {
          cached = null;
          throw err;
        });
      }
      return cached;
    },
    clear: (): void => {
      cached = null;
    },
  };
}
