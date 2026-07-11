import { useState } from "react";
import "./App.css";
import { LedErrorBoundary } from "./app/LedErrorBoundary";
import { clearLedConfigCache } from "./services/getLedConfig";
import {
  useSpaNavigation,
  type NavigationItem,
} from "./hooks/useSpaNavigation";

type ModuleType = "none" | "led" | "audio";

const config: ReadonlyArray<NavigationItem<ModuleType>> = [
  {
    module: "led",
    label: "LED Configurator",
    componentName: "LedContainer",
  },
  {
    module: "audio",
    label: "Audio Configurator",
    componentName: "AudioConfigurator",
  },
];

export function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>("none");

  const [handleModuleChange, ActiveComponent] = useSpaNavigation({
    config,
    activeModule,
    onModuleChange: setActiveModule,
  });

  const noActiveModule = activeModule === "none";

  return (
    <LedErrorBoundary beforeReset={clearLedConfigCache}>
      <main
        id="main-content"
        className={noActiveModule ? "initial-load" : "module-loaded"}
      >
        <div className="app-container">
          <header className="app-header">
            <h1
              onClick={() => handleModuleChange("none")}
              className="app-title"
            >
              LED Configurator
            </h1>
          </header>

          <nav className="nav-deck">
            <button
              className={`nav-card ${activeModule === "led" ? "active" : ""}`}
              onClick={() => handleModuleChange("led")}
            >
              <div className="nav-card-icon">💡</div>
              <div className="nav-card-info">
                <h3>Konfigurator LED</h3>
                <p>Skonfiguruj oświetlenie LED dla swojego urządzenia</p>
              </div>
            </button>

            <button
              className={`nav-card ${activeModule === "audio" ? "active" : ""}`}
              onClick={() => handleModuleChange("audio")}
            >
              <div className="nav-card-icon">🎵</div>
              <div className="nav-card-info">
                <h3>Konfigurator Audio</h3>
                <p>Dostosuj parametry i wyjścia dźwiękowe</p>
              </div>
            </button>
          </nav>

          {!noActiveModule && ActiveComponent && (
            <section className="active-module-container">
              <ActiveComponent />
            </section>
          )}
        </div>
      </main>
    </LedErrorBoundary>
  );
}
