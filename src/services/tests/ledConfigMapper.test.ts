import { mapRawDataToTypeOptions } from "../ledConfigMapper";
import type { LedType } from "../apiTypes";

describe("mapRawDataToTypeOptions", () => {
  describe("when given a list of raw led types", () => {
    it("should map id to value and name to label", () => {
      // Arrange
      const items: LedType[] = [
        { id: "red", name: "Red" },
        { id: "blue", name: "Blue" },
      ];

      // Act
      const result = mapRawDataToTypeOptions(items);

      // Assert
      expect(result).toEqual([
        { value: "red", label: "Red" },
        { value: "blue", label: "Blue" },
      ]);
    });
  });
});
