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
  const { activeKey, handleComponentChange, Element, isPending } =
    useLazyModules(modulesConfig);

  console.log(activeKey, isPending);
  return (
    <LedErrorBoundary beforeReset={clearLedConfigCache}>
      <main id="main-content" className="module-loaded">
        <div className="app-container">
          <h1 className="app-title">LED Configurator</h1>

          <nav>
            <NavButtons
              config={navConfig}
              handleNavChange={handleComponentChange}
            />
          </nav>

          <div
            style={{
              padding: "20px",
              border: "1px solid #ccc",
              opacity: isPending ? 0.5 : 1,
            }}
          >
            {Element}
          </div>
        </div>
      </main>
    </LedErrorBoundary>
  );
}
