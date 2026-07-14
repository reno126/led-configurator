import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { cn } from "../cn";

jest.mock("clsx", () => ({
  clsx: jest.fn(() => "mock-clsx-result"),
}));

jest.mock("tailwind-merge", () => ({
  twMerge: jest.fn(() => "mock-twmerge-result"),
}));

describe("cn", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when called with class name arguments", () => {
    it("should call clsx with inputs and then call twMerge with the result of clsx", () => {
      // Arrange
      const inputs = ["class-a", "class-b"];
      const expectedClsxResult = "mock-clsx-result";
      const expectedCnResult = "mock-twmerge-result";

      // Act
      const result = cn(...inputs);

      // Assert
      expect(clsx).toHaveBeenCalledTimes(1);
      expect(clsx).toHaveBeenCalledWith(inputs);
      expect(twMerge).toHaveBeenCalledTimes(1);
      expect(twMerge).toHaveBeenCalledWith(expectedClsxResult);
      expect(result).toBe(expectedCnResult);
    });
  });
});
