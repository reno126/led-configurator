import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { clearLedConfigCache } from "./services/getLedConfig";
import { ErrorBoundary } from "./app/common/ErrorBoundary";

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

jest.mock("./app/common/ErrorBoundary", () => ({
  ErrorBoundary: jest.fn(({ children }) => (
    <div data-testid="error-boundary-mock">{children}</div>
  )),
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
      // Arrange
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
    it("should call ErrorBoundary with prop clearLedConfigCache", () => {
      // Arrange
      render(<App />);

      // Assert
      expect(screen.getByTestId("error-boundary-mock")).toBeInTheDocument();
      expect(ErrorBoundary).toHaveBeenCalledTimes(1);
      const [props] = (ErrorBoundary as jest.Mock).mock.calls[0];
      expect(props.onBeforeReset).toBe(clearLedConfigCache);
    });
  });
});
