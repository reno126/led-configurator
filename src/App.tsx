import "./App.css";
import { LedErrorBoundary } from "./app/LedErrorBoundary";
import { clearLedConfigCache } from "./services/getLedConfig";
import { useLazyModules } from "./hooks/useLazyModules";

const config = [
  {
    componentKey: "led",
    label: "LED Configurator",
    importer: () => import("@/app/LedContainer"),
  },
  {
    componentKey: "audio",
    label: "Audio Configurator",
    importer: () => import("@/app/AudioConfigurator"),
  },
] as const;

export function App() {
  const {
    activeKey,
    handleComponentChange,
    Component: ActiveConfigurator,
    isPending,
  } = useLazyModules(config);
  return (
    <LedErrorBoundary beforeReset={clearLedConfigCache}>
      <main id="main-content" className="module-loaded">
        <div className="app-container">
          <h1 className="app-title">LED Configurator</h1>

          <nav className="nav-deck">
            <button
              className={`nav-card ${activeKey === "led" ? "active" : ""}`}
              onClick={() => handleComponentChange("led")}
            >
              <div className="nav-card-icon">💡</div>
              <div className="nav-card-info">
                <h3>Konfigurator LED</h3>
                <p>Skonfiguruj oświetlenie LED dla swojego urządzenia</p>
              </div>
            </button>

            <button
              className={`nav-card ${activeKey === "audio" ? "active" : ""}`}
              onClick={() => handleComponentChange("audio")}
            >
              <div className="nav-card-icon">🎵</div>
              <div className="nav-card-info">
                <h3>Konfigurator Audio</h3>
                <p>Dostosuj parametry i wyjścia dźwiękowe</p>
              </div>
            </button>
          </nav>

          <div
            style={{
              padding: "20px",
              border: "1px solid #ccc",
              opacity: isPending ? 0.5 : 1,
            }}
          >
            <ActiveConfigurator />
          </div>
        </div>
      </main>
    </LedErrorBoundary>
  );
}
