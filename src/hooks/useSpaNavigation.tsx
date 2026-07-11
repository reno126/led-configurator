import {
  type ComponentType,
  useTransition,
  Suspense,
  type ReactNode,
  useMemo,
  lazy,
} from "react";

export interface NavigationItem<T extends string> {
  module: T;
  label: string;
  componentName: string;
  fallback?: ReactNode;
}

export interface UseSpaNavigationProps<T extends string> {
  config: ReadonlyArray<NavigationItem<T>>;
  activeModule: T;
  onModuleChange: (module: T) => void;
  fallback?: ReactNode;
}

export type UseSpaNavigationResult<T extends string> = readonly [
  onModuleChange: (module: T) => void,
  module: ComponentType<Record<string, never>> | null,
];

/**
 * A custom hook for SPA navigation using React's useTransition and dynamic lazy loading.
 * It accepts component names as strings, lazy-loads them from the `@/app` directory,
 * and wraps them in a Suspense boundary.
 *
 * @param props Configuration and state details
 * @returns A tuple containing the change handler and the active module component reference
 */
export function useSpaNavigation<T extends string>({
  config,
  activeModule,
  onModuleChange,
  fallback: globalFallback,
}: UseSpaNavigationProps<T>): UseSpaNavigationResult<T> {
  const [, startTransition] = useTransition();

  const handleModuleChange = (newModule: T) => {
    startTransition(() => {
      onModuleChange(newModule);
    });
  };

  const activeItem = config.find((item) => item.module === activeModule);
  const activeFallback = activeItem?.fallback ?? globalFallback ?? null;

  // Dynamically load the component using React.lazy based on the component name
  const LazyComponent = useMemo(() => {
    if (!activeItem) return null;

    const componentName = activeItem.componentName;

    return lazy(() =>
      import(`../app/${componentName}.tsx`).then((module: unknown) => {
        const mod = module as Record<
          string,
          ComponentType<Record<string, never>>
        >;
        // Support both named export matching componentName and default export
        const component = mod[componentName] || mod.default;
        if (!component) {
          throw new Error(
            `Component "${componentName}" not found in "../app/${componentName}.tsx"`,
          );
        }
        return { default: component };
      }),
    );
  }, [activeItem]);

  // Wrap the lazy-loaded component in a Suspense boundary
  const ModuleWrapper = useMemo(() => {
    if (!LazyComponent) return null;

    const Wrapper = () => (
      <Suspense fallback={activeFallback}>
        <LazyComponent />
      </Suspense>
    );

    return Wrapper;
  }, [LazyComponent, activeFallback]);

  return [handleModuleChange, ModuleWrapper] as const;
}
