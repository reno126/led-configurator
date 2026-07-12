import React, {
  useState,
  useTransition,
  lazy,
  useMemo,
  Suspense,
  type ComponentType,
} from "react";

export interface ModuleConfig<TModule extends string> {
  componentKey: TModule;
  label: string;
  importer: () => Promise<{ default: ComponentType<unknown> }>;
}

export function useLazyModules<TModule extends string>(
  config: readonly ModuleConfig<TModule>[],
  initialKey: NoInfer<TModule> | null = null,
  fallback: React.ReactNode = null,
) {
  const [activeKey, setActiveKey] = useState<TModule | null>(initialKey);
  const [isPending, startTransition] = useTransition();

  const lazyComponentsMap = useMemo(() => {
    const map: Record<string, ComponentType<unknown>> = {};
    config.forEach((item) => {
      map[item.componentKey] = lazy(item.importer);
    });
    return map;
  }, [config]);

  const handleComponentChange = (key: NoInfer<TModule> | null) => {
    startTransition(() => {
      setActiveKey(key);
    });
  };

  const ActiveComponent = activeKey ? lazyComponentsMap[activeKey] : null;

  const Component = useMemo(() => {
    return function SuspenseWrapper(props: Record<string, unknown>) {
      if (!ActiveComponent) {
        return null;
      }

      return (
        <Suspense fallback={fallback}>
          <ActiveComponent {...props} />
        </Suspense>
      );
    };
  }, [ActiveComponent, fallback]);

  return {
    activeKey,
    handleComponentChange,
    Component,
    isPending,
  };
}
