import { Suspense } from "react";
import "./App.css";
import NavButtons from "./app/common/NavButtons";
import { useLazyModules } from "./hooks/useLazyModules";
import { clearLedConfigCache } from "./services/getLedConfig";
import { ErrorBoundary } from "./app/common/ErrorBoundary";
import { Card } from "@/ui/card";
import { H } from "./ui/typography";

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

export function App() {
  const {
    activeKey,
    component: ActiveComponent,
    handleModuleChange,
    isPending,
  } = useLazyModules(modulesConfig);

  return (
    <ErrorBoundary onBeforeReset={clearLedConfigCache}>
      <main id="main-content" className="module-loaded">
        <div className="app-container">
          <H tag="h1">Multi Configurator</H>

          <nav>
            <NavButtons
              config={navConfig}
              handleNavChange={handleModuleChange}
            />
          </nav>

          <section
            className="w-full max-w-2xl mx-auto transition-opacity"
            style={{ opacity: isPending ? 0.5 : 1 }}
          >
            <Card className="max-w-lg mx-auto text-left px-6">
              {!activeKey && <div>Intro</div>}

              <Suspense fallback={<div>Loading module...</div>}>
                <ActiveComponent />
              </Suspense>
            </Card>
          </section>
        </div>
      </main>
    </ErrorBoundary>
  );
}
