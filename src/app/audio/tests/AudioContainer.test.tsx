import { render, screen, act } from "@testing-library/react";
import React, { Suspense } from "react";
import { getSlowSampleData } from "@/services/getSlowSampleData";

jest.mock("@/services/getSlowSampleData", () => ({
  getSlowSampleData: jest.fn(),
}));

describe("AudioContainer", () => {
  let mockPromiseResolve: (value: unknown) => void;
  let mockPromise: Promise<unknown>;
  let AudioContainer: React.ComponentType<unknown>;

  beforeAll(async () => {
    mockPromise = new Promise((resolve) => {
      mockPromiseResolve = resolve;
    });
    (getSlowSampleData as jest.Mock).mockReturnValue(mockPromise);

    const module = await import("../AudioContainer");
    AudioContainer = module.default;
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when the component is rendered", () => {
    it("should suspend while loading data and then render the audio configurator with sample data", async () => {
      // Arrange
      const mockSampleData = "mockSampleData";

      // Act & Assert (initial suspended state)
      await act(async () => {
        render(
          <Suspense
            fallback={<div data-testid="loading-fallback">Loading...</div>}
          >
            <AudioContainer />
          </Suspense>,
        );
      });

      expect(screen.getByTestId("loading-fallback")).toBeInTheDocument();
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();

      // Resolve promise
      mockPromiseResolve(mockSampleData);
      await act(async () => {
        await mockPromise;
      });

      // Assert (loaded state)
      expect(screen.queryByTestId("loading-fallback")).not.toBeInTheDocument();
      expect(screen.getByRole("heading")).toBeInTheDocument();
      expect(screen.getByText('"mockSampleData"')).toBeInTheDocument();
    });
  });
});
