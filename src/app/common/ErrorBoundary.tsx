import React from "react";
import { ErrorBoundaryBaseComponent } from "@/app/common/ErrorBoundaryBaseComponent";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";
import { Button } from "@/ui/button";

interface ErrorBoundaryProps {
  title?: string;
  onBeforeReset?: () => void;
  children: React.ReactNode;
}

export function ErrorBoundary({
  title = "Data loading error",
  onBeforeReset,
  children,
}: ErrorBoundaryProps) {
  return (
    <ErrorBoundaryBaseComponent
      fallback={(error, reset) => (
        <Card className="p-6 bg-red-100 text-center text-red-600">
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error.message}</p>
          </CardContent>
          <Button
            onClick={() => {
              onBeforeReset?.();
              reset();
            }}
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
