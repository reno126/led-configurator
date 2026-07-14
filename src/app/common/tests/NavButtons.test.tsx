import { render, screen, fireEvent } from "@testing-library/react";
import NavButtons from "../NavButtons";

describe("NavButtons", () => {
  const mockConfig = [
    { key: "led", label: "LED Setup" },
    { key: "audio", label: "Audio Setup" },
  ] as const;

  let mockHandleNavChange: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    mockHandleNavChange = jest.fn();
  });

  describe("when rendered with configuration", () => {
    it("should render buttons with proper keys and labal", () => {
      // Act
      render(
        <NavButtons
          config={mockConfig}
          handleNavChange={mockHandleNavChange}
        />,
      );

      // Assert
      expect(screen.getByTestId("nav-btn-led")).toBeInTheDocument();
      expect(screen.getByTestId("nav-btn-audio")).toBeInTheDocument();
      expect(screen.getByText("LED Setup")).toBeInTheDocument();
      expect(screen.getByText("Audio Setup")).toBeInTheDocument();
    });
  });

  describe("when a button is clicked", () => {
    it("should call handleNavChange with proper key", () => {
      // Arrange
      render(
        <NavButtons
          config={mockConfig}
          handleNavChange={mockHandleNavChange}
        />,
      );

      // Act
      const ledButton = screen.getByTestId("nav-btn-led");
      fireEvent.click(ledButton);

      // Assert
      expect(mockHandleNavChange).toHaveBeenCalledTimes(1);
      expect(mockHandleNavChange).toHaveBeenCalledWith("led");
    });
  });

  describe("when activeKey is specified", () => {
    it("should render the active button with proper attr", () => {
      // Act
      render(
        <NavButtons
          config={mockConfig}
          handleNavChange={mockHandleNavChange}
          activeKey="audio"
        />,
      );

      // Assert
      const ledButton = screen.getByTestId("nav-btn-led");
      const audioButton = screen.getByTestId("nav-btn-audio");

      expect(audioButton).toHaveAttribute("aria-current", "page");

      expect(ledButton).not.toHaveAttribute("aria-current");
    });
  });
});
