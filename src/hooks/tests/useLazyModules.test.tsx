import { render, screen, renderHook, act } from "@testing-library/react";
import { ComponentType, Suspense } from "react";
import { useLazyModules } from "../useLazyModules";

const mockConfig = [
  {
    componentKey: "moduleA",
    importer: () =>
      Promise.resolve({
        default: () => <div data-testid="module-a">Module A</div>,
      }),
  },
  {
    componentKey: "moduleB",
    importer: () =>
      Promise.resolve({
        default: () => <div data-testid="module-b">Module B</div>,
      }),
  },
] as const;

const renderActiveComponent = (ActiveComp: ComponentType<unknown>) => {
  render(
    <Suspense fallback={<div data-testid="loading">Loading</div>}>
      <ActiveComp />
    </Suspense>,
  );
};

describe("useLazyModules", () => {
  describe("when first rendered with no initial key", () => {
    it("should return null activeKey and render empty component", () => {
      // Arrange
      const { result } = renderHook(() => useLazyModules(mockConfig));

      // Act
      const ActiveComp = result.current.component;
      renderActiveComponent(ActiveComp);

      // Assert
      expect(result.current.activeKey).toBeNull();
      expect(screen.queryByTestId("module-a")).not.toBeInTheDocument();
      expect(screen.queryByTestId("module-b")).not.toBeInTheDocument();
    });
  });

  describe("when first rendered with an initial key", () => {
    it("should return initial key and render the loaded component", async () => {
      // Arrange
      const { result } = renderHook(() =>
        useLazyModules(mockConfig, "moduleA"),
      );

      // Act
      const ActiveComp = result.current.component;
      renderActiveComponent(ActiveComp);

      // Assert
      expect(result.current.activeKey).toBe("moduleA");
      const resolvedElement = await screen.findByTestId("module-a");
      expect(resolvedElement).toBeInTheDocument();
    });
  });

  describe("when handleModuleChange is called with a new key", () => {
    it("should update activeKey and render the new component", async () => {
      // Arrange
      const { result } = renderHook(() => useLazyModules(mockConfig));

      // Act
      act(() => {
        result.current.handleModuleChange("moduleB");
      });
      const ActiveComp = result.current.component;
      renderActiveComponent(ActiveComp);

      // Assert
      expect(result.current.activeKey).toBe("moduleB");
      const resolvedElement = await screen.findByTestId("module-b");
      expect(resolvedElement).toBeInTheDocument();
    });
  });
});
