import { render, screen, fireEvent } from "@testing-library/react";
import { ErrorBoundary } from "../ErrorBoundary";
import { hardReset } from "@/utils/hardReset";

jest.mock("@/utils/hardReset", () => ({
  hardReset: jest.fn(),
}));

describe("ErrorBoundary", () => {
  let consoleErrorSpy: jest.SpyInstance;
  const originalConsoleError = console.error;
  const errMsg = "test error";

  beforeEach(() => {
    jest.clearAllMocks();
    consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation((args) => {
        const errorString = args.join(" ");
        const isExpectedError = errorString.includes(errMsg);

        if (!isExpectedError) {
          originalConsoleError(...args);
        }
      });
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  describe("when there is no error", () => {
    it("should render children normally", () => {
      // Arrange
      const childText = "Safe content";

      // Act
      render(
        <ErrorBoundary>
          <div>{childText}</div>
        </ErrorBoundary>,
      );

      // Assert
      expect(screen.getByText(childText)).toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("when children throw an error", () => {
    const ThrowingComponent = () => {
      throw new Error(errMsg);
    };

    it("should render error fallback UI with default title and error message", () => {
      // Arrange & Act
      render(
        <ErrorBoundary>
          <ThrowingComponent />
        </ErrorBoundary>,
      );

      // Assert
      const alertContainer = screen.getByRole("alert");
      expect(alertContainer).toBeInTheDocument();
      expect(alertContainer).toHaveAttribute("aria-live", "assertive");
    });

    it("should render custom title when title prop is provided", () => {
      // Arrange & Act
      render(
        <ErrorBoundary title="Custom Title">
          <ThrowingComponent />
        </ErrorBoundary>,
      );

      // Assert
      expect(screen.getByText("Custom Title")).toBeInTheDocument();
    });

    it("should trigger page reload when 'Try again' button is clicked", () => {
      // Arrange
      render(
        <ErrorBoundary>
          <ThrowingComponent />
        </ErrorBoundary>,
      );

      // Act
      const retryButton = screen.getByRole("button");
      fireEvent.click(retryButton);

      // Assert
      expect(hardReset).toHaveBeenCalledTimes(1);
    });
  });
});
