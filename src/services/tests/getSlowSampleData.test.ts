import { getSlowSampleData } from "../getSlowSampleData";
import { GetSlowSampleDataError } from "@/errors/apiErrors";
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

const mockFetchSlowSample = (apiFactory as jest.Mock).mock.results[0].value;

describe("getSlowSampleData", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when the API call is successful", () => {
    it("should return the sample configuration data", async () => {
      // Arrange
      const mockSampleData = "some data";
      mockFetchSlowSample.mockResolvedValueOnce({
        success: true,
        data: mockSampleData,
      });

      // Act
      const result = await getSlowSampleData();

      // Assert
      expect(mockFetchSlowSample).toHaveBeenCalledTimes(1);
      expect(result).toBe(mockSampleData);
    });
  });

  describe("when the API call fails", () => {
    it("should throw a GetSlowSampleDataError with the API error message", async () => {
      // Arrange
      const apiErrorMsg = "some Error";
      mockFetchSlowSample.mockResolvedValueOnce({
        success: false,
        error: apiErrorMsg,
      });

      // Act
      const call = getSlowSampleData();

      // Assert
      await expect(call).rejects.toThrow(GetSlowSampleDataError);
      await expect(call).rejects.toThrow(apiErrorMsg);
    });
  });
});
