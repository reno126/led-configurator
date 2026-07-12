import { Suspense } from "react";
import "./App.css";
import NavButtons from "./app/common/NavButtons";
import { LedErrorBoundary } from "./app/led/LedErrorBoundary";
import { useLazyModules } from "./hooks/useLazyModules";
import { clearLedConfigCache } from "./services/getLedConfig";

const modulesConfig = [
  {
    componentKey: "led",
    importer: () => import("@/app/led/LedContainer"),
  },
  {
    componentKey: "audio",
    importer: () => import("@/app/audio/AudioConfigurator"),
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
    <LedErrorBoundary beforeReset={clearLedConfigCache}>
      <main id="main-content" className="module-loaded">
        <div className="app-container">
          <h1 className="app-title">LED Configurator</h1>

          <nav>
            <NavButtons
              config={navConfig}
              handleNavChange={handleModuleChange}
            />
          </nav>

          <section
            style={{
              padding: "20px",
              border: "1px solid #ccc",
              opacity: isPending ? 0.5 : 1,
            }}
          >
            {!activeKey && <div>Intro</div>}

            <Suspense fallback={<div>Trwa wczytywanie modułu...</div>}>
              <ActiveComponent />
            </Suspense>
          </section>
        </div>
      </main>
    </LedErrorBoundary>
  );
}
