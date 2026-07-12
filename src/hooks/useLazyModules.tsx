import {
  useState,
  useTransition,
  lazy,
  useMemo,
  type ComponentType,
} from "react";

export interface ModuleConfig<TModule extends string> {
  componentKey: TModule;
  importer: () => Promise<{ default: ComponentType<unknown> }>;
}

export function useLazyModules<TModule extends string>(
  config: readonly ModuleConfig<TModule>[],
  initialKey: TModule | null = null,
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

  const handleModuleChange = (key: TModule | null) => {
    startTransition(() => {
      setActiveKey(key);
    });
  };

  const ActiveComponent = activeKey ? lazyComponentsMap[activeKey] : () => null;

  return {
    activeKey,
    handleModuleChange,
    component: ActiveComponent,
    isPending,
  };
}
