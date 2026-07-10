import { Suspense } from "react";
import "./App.css";
import ConfiguratorContainer from "./app/ConfiguratorContainer";
import ErrorBoundary from "./app/ErrorBoundary";
import { clearPriceListCache } from "./services/getPriceList";

function App() {
  return (
    <ErrorBoundary beforeReset={clearPriceListCache}>
      <main id="main-content">
        <h1>LED Configurator</h1>
        <Suspense fallback={<div>Ładowanie cennika z hurtowni...</div>}>
          <ConfiguratorContainer />
        </Suspense>
      </main>
    </ErrorBoundary>
  );
}

export default App;
