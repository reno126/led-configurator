import React from "react";
import { ErrorBoundaryClass } from "../errors/ErrorBoundaryClass";

interface ErrorBoundaryProps {
  title?: string;
  beforeReset?: () => void;
  children: React.ReactNode;
}

export default function ErrorBoundary({
  title = "Błąd pobierania danych",
  beforeReset,
  children,
}: ErrorBoundaryProps) {
  return (
    <ErrorBoundaryClass
      fallback={(error, reset) => (
        <div
          style={{
            padding: "20px",
            border: "1px solid #f87171",
            borderRadius: "8px",
            backgroundColor: "#fef2f2",
            textAlign: "center",
          }}
        >
          <h4 style={{ color: "#dc2626", margin: "0 0 10px 0" }}>{title}</h4>
          <p style={{ fontSize: "14px", margin: "0 0 15px 0" }}>
            {error.message}
          </p>
          <button
            onClick={() => {
              beforeReset?.();
              reset();
            }}
            style={{
              padding: "8px 16px",
              backgroundColor: "#dc2626",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Spróbuj ponownie
          </button>
        </div>
      )}
    >
      {children}
    </ErrorBoundaryClass>
  );
}
