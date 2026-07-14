import { render, screen, act } from "@testing-library/react";
import React, { Suspense } from "react";
import { getLedConfig } from "@/services/getLedConfig";
import { LedForm } from "@/app/led/LedForm";
import { mapRawDataToTypeOptions } from "@/services/ledConfigMapper";

jest.mock("@/services/getLedConfig", () => ({
  getLedConfig: jest.fn(),
}));

jest.mock("@/services/ledConfigMapper", () => ({
  mapRawDataToTypeOptions: jest.fn(() => [
    { value: "mocked-val", label: "mocked-lbl" },
  ]),
}));

jest.mock("@/app/led/LedForm", () => ({
  LedForm: jest.fn(() => (
    <div data-testid="mock-led-form">Mocked Led Form</div>
  )),
}));

describe("LedContainer", () => {
  let mockPromiseResolve: (value: unknown) => void;
  let mockPromise: Promise<unknown>;
  let LedContainer: React.ComponentType<unknown>;

  beforeAll(async () => {
    mockPromise = new Promise((resolve) => {
      mockPromiseResolve = resolve;
    });
    (getLedConfig as jest.Mock).mockReturnValue(mockPromise);

    const module = await import("../LedContainer");
    LedContainer = module.default;
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when the component is rendered", () => {
    it("should suspend while loading data and then render the form with mapped options", async () => {
      // Arrange
      const mockRawLedTypes = [{ id: "led-1", name: "LED RGB" }];
      const mockLedConfig = {
        ledTypes: mockRawLedTypes,
      };

      // Act & Assert (initial suspended state)
      await act(async () => {
        render(
          <Suspense
            fallback={<div data-testid="loading-fallback">Loading...</div>}
          >
            <LedContainer />
          </Suspense>,
        );
      });

      expect(screen.getByTestId("loading-fallback")).toBeInTheDocument();
      expect(screen.queryByTestId("mock-led-form")).not.toBeInTheDocument();

      // Resolve promise
      mockPromiseResolve(mockLedConfig);
      await act(async () => {
        await mockPromise;
      });

      // Assert (loaded state)
      expect(screen.queryByTestId("loading-fallback")).not.toBeInTheDocument();
      expect(screen.getByTestId("mock-led-form")).toBeInTheDocument();
      expect(screen.getByRole("heading")).toBeInTheDocument();

      expect(mapRawDataToTypeOptions).toHaveBeenCalledTimes(1);
      expect(mapRawDataToTypeOptions).toHaveBeenCalledWith(mockRawLedTypes);

      expect(LedForm).toHaveBeenCalledTimes(1);

      const [props] = (LedForm as jest.Mock).mock.calls[0];
      expect(props.controllerOptions).toEqual(expect.any(Array));
      expect(props.ledTypeOptions).toEqual([
        { value: "mocked-val", label: "mocked-lbl" },
      ]);
    });
  });
});
