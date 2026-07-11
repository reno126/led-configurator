import {
  type ComponentType,
  useTransition,
  Suspense,
  type ReactNode,
  useMemo,
  lazy,
  useState,
} from "react";

export interface NavigationItem<TModule extends string> {
  module: TModule;
  label: string;
  componentName: string;
  fallback?: ReactNode;
}

export interface UseSpaNavigationProps<TModule extends string> {
  config: ReadonlyArray<NavigationItem<TModule>>;
  initialModule: TModule;
  fallback?: ReactNode;
}

export type UseSpaNavigationResult<TModule extends string> = readonly [
  activeModule: TModule,
  onModuleChange: (module: TModule) => void,
  module: ComponentType<Record<string, never>> | null,
];

export function useSpaNavigation<TModule extends string>({
  config,
  initialModule,
  fallback: globalFallback,
}: UseSpaNavigationProps<TModule>): UseSpaNavigationResult<TModule> {
  const [activeModule, setActiveModule] = useState<TModule>(initialModule);
  const [, startTransition] = useTransition();

  const handleModuleChange = (newModule: TModule) => {
    startTransition(() => {
      setActiveModule(newModule);
    });
  };

  const activeItem = config.find((item) => item.module === activeModule);
  const activeFallback = activeItem?.fallback ?? globalFallback ?? null;

  const LazyComponent = useMemo(() => {
    if (!activeItem) return null;

    const componentName = activeItem.componentName;

    return lazy(() =>
      import(`../app/${componentName}.tsx`).then((module: unknown) => {
        const mod = module as Record<
          string,
          ComponentType<Record<string, never>>
        >;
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

  const ModuleWrapper = useMemo(() => {
    if (!LazyComponent) return null;

    const Wrapper = () => (
      <Suspense fallback={activeFallback}>
        <LazyComponent />
      </Suspense>
    );

    return Wrapper;
  }, [LazyComponent, activeFallback]);

  return [activeModule, handleModuleChange, ModuleWrapper] as const;
}
