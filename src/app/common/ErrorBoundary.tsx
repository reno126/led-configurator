import React from "react";
import { ErrorBoundaryBaseComponent } from "@/app/common/ErrorBoundaryBaseComponent";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";
import { Button } from "@/ui/button";
import { hardReset } from "@/utils/hardReset";

interface ErrorBoundaryProps {
  title?: string;
  children: React.ReactNode;
}

export function ErrorBoundary({
  title = "Data loading error",
  children,
}: ErrorBoundaryProps) {
  const handleHardReset = () => hardReset();
  return (
    <ErrorBoundaryBaseComponent
      fallback={(error) => (
        <Card role="alert" aria-live="assertive" className="p-6 bg-red-100 text-center text-red-600">
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error.message}</p>
          </CardContent>
          <Button
            onClick={handleHardReset}
            className="mx-auto bg-red-600 hover:bg-red-700 text-white "
          >
            Try again
          </Button>
        </Card>
      )}
    >
      {children}
    </ErrorBoundaryBaseComponent>
  );
}
