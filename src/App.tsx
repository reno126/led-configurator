import { Suspense } from "react";
import "./App.css";
import { LedContainer } from "./app/LedContainer";
import { LedErrorBoundary } from "./app/LedErrorBoundary";
import { clearPriceListCache } from "./services/getPriceList";

export function App() {
  return (
    <LedErrorBoundary beforeReset={clearPriceListCache}>
      <main id="main-content">
        <h1>LED Configurator</h1>
        <Suspense fallback={<div>Ładowanie cennika z hurtowni...</div>}>
          <LedContainer />
        </Suspense>
      </main>
    </LedErrorBoundary>
  );
}
