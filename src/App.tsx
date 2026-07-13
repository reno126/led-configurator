import { Suspense } from "react";
import NavButtons from "./app/common/NavButtons";
import { useLazyModules } from "./hooks/useLazyModules";
import { clearLedConfigCache } from "./services/getLedConfig";
import { ErrorBoundary } from "./app/common/ErrorBoundary";
import { Card } from "@/ui/card";
import { H } from "./ui/typography";
import { cn } from "@/utils/utils";

const modulesConfig = [
  {
    componentKey: "led",
    importer: () => import("@/app/led/LedContainer"),
  },
  {
    componentKey: "audio",
    importer: () => import("@/app/audio/AudioContainer"),
  },
] as const;

const navConfig = [
  {
    key: "led",
    label: "Led Configurator",
  },
  {
    key: "audio",
    label: "Audio Configurator",
  },
] as const;

const NoActiveModule = (
  <div data-testid="noActiveModule">No configurator selected</div>
);
const SuspenseFallback = (
  <div data-testid="fallbackLoading">Loading module...</div>
);

export function App() {
  const {
    activeKey,
    component: ActiveComponent,
    handleModuleChange,
    isPending,
  } = useLazyModules(modulesConfig);

  return (
    <div className="max-w-lg mx-auto space-y-8 p-4">
      <H tag="h1">Multi Configurator</H>
      <header>
        <nav>
          <NavButtons config={navConfig} handleNavChange={handleModuleChange} />
        </nav>
      </header>
      <main>
        <ErrorBoundary onBeforeReset={clearLedConfigCache}>
          <Card
            className={cn(
              "max-w-lg text-left px-6 transition-opacity",
              isPending ? "opacity-50" : "opacity-100",
            )}
          >
            {!activeKey && NoActiveModule}

            <Suspense fallback={SuspenseFallback}>
              <ActiveComponent />
            </Suspense>
          </Card>
        </ErrorBoundary>
      </main>
    </div>
  );
}
