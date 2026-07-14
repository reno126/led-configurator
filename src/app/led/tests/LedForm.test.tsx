import { render, screen } from "@testing-library/react";
import { LedForm } from "../LedForm";

describe("LedForm", () => {
  const mockLedTypeOptions = [
    { value: "rgb", label: "RGB LED" },
    { value: "white", label: "White LED" },
  ];

  const mockControllerOptions = [
    { value: "remote", label: "Remote Controller" },
    { value: "wifi", label: "WiFi Controller" },
  ];

  it("should render form inputs and submit button", () => {
    // Act
    render(
      <LedForm
        ledTypeOptions={mockLedTypeOptions}
        controllerOptions={mockControllerOptions}
      />,
    );

    // Assert
    expect(screen.getByLabelText("LED Type:")).toBeInTheDocument();
    expect(screen.getByLabelText("Tape Length:")).toBeInTheDocument();
    expect(screen.getByText("Remote Controller")).toBeInTheDocument();
    expect(screen.getByText("WiFi Controller")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save configuration" })).toBeInTheDocument();
  });
});
