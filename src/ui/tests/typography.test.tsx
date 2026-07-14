import { render, screen } from "@testing-library/react";
import { H } from "../typography";

describe("H Component", () => {
  describe("when rendered with tag=h1", () => {
    it("should render proper HTML heading element", () => {
      // Act
      const { container } = render(<H tag="h1">Heading 1</H>);

      // Assert
      const heading = container.querySelector("h1");
      expect(heading).toBeInTheDocument();
      expect(heading?.tagName).toBe("H1");
    });
  });

  describe("when extra attributes provided", () => {
    it("should pass them to element", () => {
      // Act
      render(
        <H tag="h4" id="heading-h4" title="test-title">
          Heading 4
        </H>,
      );

      // Assert
      const heading = screen.getByRole("heading");
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveAttribute("id", "heading-h4");
      expect(heading).toHaveAttribute("title", "test-title");
    });
  });
});
