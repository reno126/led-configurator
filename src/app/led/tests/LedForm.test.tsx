import { render, screen, fireEvent, act } from "@testing-library/react";
import { LedForm } from "../LedForm";
import { postLedConfiguration } from "@/services/postLedConfiguration";

jest.mock("@/services/postLedConfiguration", () => ({
  postLedConfiguration: jest.fn(),
}));

describe("LedForm", () => {
  const mockLedTypeOptions = [
    { value: "rgb", label: "RGB" },
    { value: "neon", label: "Neon" },
  ];
  const mockControllerOptions = [
    { value: "wifi", label: "Wi-Fi" },
    { value: "bluetooth", label: "Bluetooth" },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when rendered with options", () => {
    it("should render proper elements", () => {
      // Arrange
      render(
        <LedForm
          ledTypeOptions={mockLedTypeOptions}
          controllerOptions={mockControllerOptions}
        />,
      );

      // Assert
      expect(screen.getByTestId("led-select")).toBeInTheDocument();
      expect(screen.getByTestId("led-lenght")).toBeInTheDocument();
      expect(screen.getByTestId("checkbox-wifi")).toBeInTheDocument();
      expect(screen.getByTestId("checkbox-bluetooth")).toBeInTheDocument();
      expect(screen.getByTestId("led-form")).toBeInTheDocument();
    });
  });

  describe("when default values are provided", () => {
    it("should render with proper data", () => {
      // Arrange
      const defaultValues = {
        ledType: "rgb",
        tabeLenght: 15,
        controller: ["wifi"],
      };

      render(
        <LedForm
          defaultValues={defaultValues}
          ledTypeOptions={mockLedTypeOptions}
          controllerOptions={mockControllerOptions}
        />,
      );

      // Assert
      expect(screen.getByLabelText("Tape Length:")).toHaveValue(15);
      expect(screen.getByTestId("checkbox-wifi")).toBeChecked();
      expect(screen.getByTestId("checkbox-bluetooth")).not.toBeChecked();
    });
  });

  describe("when the form is submitted successfully", () => {
    it("should display success msg", async () => {
      // Arrange
      (postLedConfiguration as jest.Mock).mockResolvedValue({
        success: true,
      });

      render(
        <LedForm
          ledTypeOptions={mockLedTypeOptions}
          controllerOptions={mockControllerOptions}
        />,
      );

      // Act
      fireEvent.change(screen.getByLabelText("Tape Length:"), {
        target: { value: "20" },
      });
      await act(async () => {
        fireEvent.submit(screen.getByTestId("led-form"));
      });

      // Assert
      expect(postLedConfiguration).toHaveBeenCalledTimes(1);
      expect(await screen.findByRole("status")).toBeInTheDocument();
    });
  });

  describe("when form submission fails", () => {
    it("should display error msg", async () => {
      // Arrange
      (postLedConfiguration as jest.Mock).mockResolvedValue({
        success: false,
        error: "some error",
      });

      render(
        <LedForm
          ledTypeOptions={mockLedTypeOptions}
          controllerOptions={mockControllerOptions}
        />,
      );

      // Act
      await act(async () => {
        fireEvent.submit(screen.getByTestId("led-form"));
      });

      // Assert
      expect(postLedConfiguration).toHaveBeenCalledTimes(1);
      expect(await screen.findByRole("alert")).toBeInTheDocument();
    });
  });
});
