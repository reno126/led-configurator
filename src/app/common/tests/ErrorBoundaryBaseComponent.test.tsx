import { render, screen, fireEvent } from "@testing-library/react";
import { ErrorBoundaryBaseComponent } from "../ErrorBoundaryBaseComponent";

describe("ErrorBoundaryBaseComponent", () => {
  let consoleErrorSpy: jest.SpyInstance;
  const originalConsoleError = console.error;
  const testError = "some error";

  beforeEach(() => {
    jest.clearAllMocks();
    consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation((...args) => {
        const errorString = args.join(" ");
        const isExpectedError = errorString.includes(testError);

        if (!isExpectedError) {
          originalConsoleError(...args);
        }
      });
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  describe("when there is no error in children", () => {
    it("should render children normally", () => {
      // Arrange
      const childText = "Safe content";

      // Act
      render(
        <ErrorBoundaryBaseComponent fallback={() => <div>Fallback UI</div>}>
          <div>{childText}</div>
        </ErrorBoundaryBaseComponent>,
      );

      // Assert
      expect(screen.getByText(childText)).toBeInTheDocument();
      expect(screen.queryByText("Fallback UI")).not.toBeInTheDocument();
    });
  });

  describe("when children throw an error", () => {
    const ThrowingComponent = () => {
      throw new Error(testError);
    };

    it("should render fallback with reset button", () => {
      // Arrange
      const mockFallback = jest.fn((error, reset) => (
        <div data-testid="fallback-btn">
          <span>{error.message}</span>
          <button onClick={reset}>Reset</button>
        </div>
      ));

      // Act
      render(
        <ErrorBoundaryBaseComponent fallback={mockFallback}>
          <ThrowingComponent />
        </ErrorBoundaryBaseComponent>,
      );

      // Assert
      expect(screen.getByTestId("fallback-btn")).toBeInTheDocument();
      expect(screen.getByText(testError)).toBeInTheDocument();
      expect(mockFallback).toHaveBeenLastCalledWith(
        expect.any(Error),
        expect.any(Function),
      );
    });

    it("should recover and render children when the reset function is called", () => {
      // Arrange
      let shouldThrow = true;
      const DynamicThrowingComponent = () => {
        if (shouldThrow) {
          throw new Error(testError);
        }
        return <div data-testid="ok-component">Recovered UI</div>;
      };

      const fallback = (_error: Error, reset: () => void) => (
        <button data-testid="reset-btn" onClick={reset}>
          Reset
        </button>
      );

      render(
        <ErrorBoundaryBaseComponent fallback={fallback}>
          <DynamicThrowingComponent />
        </ErrorBoundaryBaseComponent>,
      );

      expect(screen.getByTestId("reset-btn")).toBeInTheDocument();
      expect(screen.queryByTestId("ok-component")).not.toBeInTheDocument();

      // Act
      shouldThrow = false;
      fireEvent.click(screen.getByTestId("reset-btn"));

      // Assert
      expect(screen.getByTestId("ok-component")).toBeInTheDocument();
      expect(screen.queryByTestId("reset-btn")).not.toBeInTheDocument();
    });
  });
});
