import { render, screen } from "@testing-library/react";
import { useFormStatus } from "react-dom";
import { SubmitButton } from "../SubmitButton";

jest.mock("react-dom", () => ({
  __esModule: true,
  ...jest.requireActual("react-dom"),
  useFormStatus: jest.fn(() => ({ pending: false })),
}));

describe("SubmitButton", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when form is not pending", () => {
    beforeEach(() => {
      (useFormStatus as jest.Mock).mockReturnValue({ pending: false });
    });

    it("should render the defaultText when children are not provided", () => {
      // Act
      render(<SubmitButton />);

      // Assert
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button).not.toBeDisabled();
      expect(button).toHaveAttribute("type", "submit");
    });

    it("should render children when children are provided", () => {
      // Act
      render(<SubmitButton>Custom Label</SubmitButton>);

      // Assert
      const button = screen.getByRole("button", { name: "Custom Label" });
      expect(button).toBeInTheDocument();
      expect(button).not.toBeDisabled();
    });
  });

  describe("when form is pending", () => {
    beforeEach(() => {
      (useFormStatus as jest.Mock).mockReturnValue({ pending: true });
    });

    it("should render the pendingText and be disabled", () => {
      // Act
      render(<SubmitButton />);

      // Assert
      const button = screen.getByRole("button", { name: "Verifying..." });
      expect(button).toBeInTheDocument();
      expect(button).toBeDisabled();
    });

    it("should render custom pendingText when provided", () => {
      // Act
      render(<SubmitButton pendingText="custom" />);

      // Assert
      const button = screen.getByRole("button", { name: "custom" });
      expect(button).toBeInTheDocument();
      expect(button).toBeDisabled();
    });
  });

  describe("when custom defaultText is provided", () => {
    beforeEach(() => {
      (useFormStatus as jest.Mock).mockReturnValue({ pending: false });
    });

    it("should render the custom defaultText", () => {
      // Act
      render(<SubmitButton defaultText="custom" />);

      // Assert
      const button = screen.getByRole("button", { name: "custom" });
      expect(button).toBeInTheDocument();
    });
  });
});
