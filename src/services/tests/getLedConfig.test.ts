import { getLedConfig } from "../getLedConfig";
import { GetLedConfigError } from "@/errors/apiErrors";
import { apiFactory } from "@/infrastructure/apiFactory";

jest.mock("@/config/api", () => ({
  API_BASE_URL: "https://some.com",
}));

jest.mock("@/infrastructure/apiFactory", () => {
  const mockFetch = jest.fn();
  return {
    apiFactory: jest.fn(() => mockFetch),
  };
});

const mockFetchLedConfig = (apiFactory as jest.Mock).mock.results[0].value;

describe("getLedConfig", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when the API call is successful", () => {
    it("should return the led types configuration data", async () => {
      // Arrange
      const mockConfigData = {
        ledTypes: "some api data",
      };
      mockFetchLedConfig.mockResolvedValueOnce({
        success: true,
        data: mockConfigData,
      });

      // Act
      const result = await getLedConfig();

      // Assert
      expect(mockFetchLedConfig).toHaveBeenCalledTimes(1);
      expect(result).toBe(mockConfigData);
    });
  });

  describe("when the API call fails", () => {
    it("should throw a GetLedConfigError with the API error message", async () => {
      // Arrange
      const apiErrorMsg = "some error msg";
      mockFetchLedConfig.mockResolvedValueOnce({
        success: false,
        error: apiErrorMsg,
      });

      // Act
      const call = getLedConfig();

      // Assert
      await expect(call).rejects.toThrow(GetLedConfigError);
      await expect(call).rejects.toThrow(apiErrorMsg);
    });
  });
});
