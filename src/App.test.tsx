import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { clearLedConfigCache } from "./services/getLedConfig";

// Mock the container components to avoid calling actual service APIs
let mockShouldLedThrow = false;

jest.mock("@/app/led/LedContainer", () => ({
  __esModule: true,
  default: () => {
    if (mockShouldLedThrow) {
      throw new Error("Test rendering error");
    }
    return <div data-testid="led-container">Led Configurator Content</div>;
  },
}));

jest.mock("@/app/audio/AudioContainer", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="audio-container">Audio Configurator Content</div>
  ),
}));

jest.mock("./services/getLedConfig", () => ({
  clearLedConfigCache: jest.fn(),
  getLedConfig: jest.fn(),
}));

describe("App", () => {
  beforeEach(() => {
    mockShouldLedThrow = false;
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("when first rendered", () => {
    it("should display the main header and a no active module message", () => {
      // Arrange & Act
      render(<App />);

      // Assert
      expect(screen.getByRole("heading")).toBeInTheDocument();
      expect(screen.getByTestId("noActiveModule")).toBeInTheDocument();
    });
  });

  describe("when the Led Configurator button is clicked", () => {
    it("should load and display the Led Configurator component", async () => {
      // Arrange
      render(<App />);
      const ledButton = screen.getByRole("button", {
        name: /led configurator/i,
      });

      // Act
      await userEvent.click(ledButton);

      // Assert
      const ledContainer = await screen.findByTestId("led-container");
      expect(ledContainer).toBeInTheDocument();
      expect(screen.queryByTestId("noActiveModule")).not.toBeInTheDocument();
    });
  });

  describe("when the Audio Configurator button is clicked", () => {
    it("should load and display the Audio Configurator component", async () => {
      // Arrange
      render(<App />);
      const audioButton = screen.getByRole("button", {
        name: /audio configurator/i,
      });

      // Act
      await userEvent.click(audioButton);

      // Assert
      const audioContainer = await screen.findByTestId("audio-container");
      expect(audioContainer).toBeInTheDocument();
      expect(screen.queryByTestId("noActiveModule")).not.toBeInTheDocument();
    });
  });

  describe("when a component throws an error", () => {
    it("should ErrorBoundary with prop clearLedConfigCache", async () => {
      // Arrange
      mockShouldLedThrow = true;
      const consoleErrorSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      render(<App />);
      const ledButton = screen.getByRole("button", {
        name: /led configurator/i,
      });

      // Act
      await userEvent.click(ledButton);

      // Assert
      const errorMessage = await screen.findByText(/test rendering error/i);
      expect(errorMessage).toBeInTheDocument();
      expect(screen.getByText(/data loading error/i)).toBeInTheDocument();

      // Arrange for retry (make the component successful again)
      mockShouldLedThrow = false;
      const retryButton = screen.getByRole("button", { name: /try again/i });

      // Act
      await userEvent.click(retryButton);

      // Assert
      expect(clearLedConfigCache).toHaveBeenCalledTimes(1);
      const ledContainer = await screen.findByTestId("led-container");
      expect(ledContainer).toBeInTheDocument();

      // Cleanup
      consoleErrorSpy.mockRestore();
    });
  });
});
