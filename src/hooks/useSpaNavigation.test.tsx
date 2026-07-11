/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { renderHook, act, render, screen } from "@testing-library/react";
import { useSpaNavigation, NavigationItem } from "./useSpaNavigation";

// Mock virtual modules for Jest to resolve dynamic imports
jest.mock("../app/MockHome.tsx", () => ({
  MockHome: () => <div>Home</div>
}), { virtual: true });

jest.mock("../app/MockAbout.tsx", () => ({
  MockAbout: () => <div>About</div>
}), { virtual: true });

jest.mock("../app/LazyMock.tsx", () => {
  // @ts-ignore
  const { use } = require("react");
  
  let resolvePromise: any;
  const lazyPromise = new Promise((resolve) => {
    resolvePromise = resolve;
  });
  setTimeout(() => {
    resolvePromise();
  }, 50);

  return {
    LazyMock: () => {
      use(lazyPromise);
      return <div>Lazy Loaded Content</div>;
    }
  };
}, { virtual: true });

const config: ReadonlyArray<NavigationItem<'home' | 'about'>> = [
  { module: 'home', label: 'Home Page', componentName: "MockHome" },
  { module: 'about', label: 'About Page', componentName: "MockAbout" },
];

describe("useSpaNavigation", () => {
  it("returns the active module component reference", () => {
    const { result } = renderHook(() =>
      useSpaNavigation({
        config,
        initialModule: "home" as 'home' | 'about',
      })
    );

    const [activeModule, handleModuleChange, currentComponent] = result.current;
    expect(activeModule).toBe("home");
    expect(currentComponent).not.toBeNull();

    // Change the active module using the handler
    act(() => {
      handleModuleChange("about");
    });

    const [nextActiveModule, , nextComponent] = result.current;
    expect(nextActiveModule).toBe("about");
    expect(nextComponent).not.toBeNull();
  });

  it("returns null if active module is not in config", () => {
    const { result } = renderHook(() =>
      useSpaNavigation<'home' | 'about' | 'invalid'>({
        config,
        initialModule: "invalid",
      })
    );

    const [activeModule, , currentComponent] = result.current;
    expect(activeModule).toBe("invalid");
    expect(currentComponent).toBeNull();
  });

  it("updates activeModule inside transition when handler is invoked", () => {
    const { result } = renderHook(() =>
      useSpaNavigation({
        config,
        initialModule: "home",
      })
    );

    const [, handleModuleChange] = result.current;

    act(() => {
      handleModuleChange("about");
    });

    const [activeModule] = result.current;
    expect(activeModule).toBe("about");
  });

  it("renders standard component properly", async () => {
    const { result } = renderHook(() =>
      useSpaNavigation({
        config,
        initialModule: "home",
      })
    );

    const [, , ActiveModule] = result.current;
    expect(ActiveModule).not.toBeNull();

    if (ActiveModule) {
      render(<ActiveModule />);
      expect(await screen.findByText("Home")).toBeInTheDocument();
    }
  });

  it("renders lazy components with individual fallback", async () => {
    const fallbackText = "Loading lazy component...";
    
    const lazyConfig: ReadonlyArray<NavigationItem<'lazy'>> = [
      {
        module: "lazy",
        label: "Lazy Page",
        componentName: "LazyMock",
        fallback: <div>{fallbackText}</div>,
      },
    ];

    const { result } = renderHook(() =>
      useSpaNavigation({
        config: lazyConfig,
        initialModule: "lazy",
      })
    );

    const [, , ActiveModule] = result.current;
    expect(ActiveModule).not.toBeNull();

    if (ActiveModule) {
      render(<ActiveModule />);
      // Initially it should show the fallback
      expect(screen.getByText(fallbackText)).toBeInTheDocument();

      // Wait for lazy component to resolve
      expect(await screen.findByText("Lazy Loaded Content")).toBeInTheDocument();
    }
  });
});
