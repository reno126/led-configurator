import { postLedConfiguration, VALIDATION_ERRORS } from "../postLedConfiguration";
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

const mockSaveLedSystem = (apiFactory as jest.Mock).mock.results[0].value;

describe("postLedConfiguration", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when validation succeeds", () => {
    it("should call saveLedSystem and return success with data", async () => {
      // Arrange
      const formData = new FormData();
      formData.append("ledType", "RGB");
      formData.append("tabeLenght", "12");
      formData.append("controller", "remote");
      formData.append("controller", "wifi");

      const mockResponse = {
        id: 123,
        ledType: "RGB",
        tabeLenght: 12,
        controller: ["remote", "wifi"],
      };
      mockSaveLedSystem.mockResolvedValueOnce({
        success: true,
        data: mockResponse,
      });

      // Act
      const result = await postLedConfiguration(null, formData);

      // Assert
      expect(mockSaveLedSystem).toHaveBeenCalledWith({
        ledType: "RGB",
        tabeLenght: 12,
        controller: ["remote", "wifi"],
      });
      expect(result).toEqual({
        success: true,
        data: mockResponse,
      });
    });
  });

  describe("when Zod validation fails", () => {
    it("should return failure with error message if ledType is empty", async () => {
      // Arrange
      const formData = new FormData();
      formData.append("ledType", "");
      formData.append("tabeLenght", "15");

      // Act
      const result = await postLedConfiguration(null, formData);

      // Assert
      expect(mockSaveLedSystem).not.toHaveBeenCalled();
      expect(result.success).toBe(false);
      expect(result.error).toContain(VALIDATION_ERRORS.LED_TYPE_REQUIRED);
    });

    it("should return failure with error message if tabeLenght is greater than 30", async () => {
      // Arrange
      const formData = new FormData();
      formData.append("ledType", "RGB");
      formData.append("tabeLenght", "31");

      // Act
      const result = await postLedConfiguration(null, formData);

      // Assert
      expect(mockSaveLedSystem).not.toHaveBeenCalled();
      expect(result.success).toBe(false);
      expect(result.error).toContain(VALIDATION_ERRORS.TAPE_LENGTH_MAX);
    });

    it("should return failure with error message if tabeLenght is empty", async () => {
      // Arrange
      const formData = new FormData();
      formData.append("ledType", "RGB");
      formData.append("tabeLenght", "");

      // Act
      const result = await postLedConfiguration(null, formData);

      // Assert
      expect(mockSaveLedSystem).not.toHaveBeenCalled();
      expect(result.success).toBe(false);
      expect(result.error).toContain(VALIDATION_ERRORS.TAPE_LENGTH_MIN);
    });
  });

  describe("when validation passed, but saveLedSystem returns error", () => {
    it("should return the api error message", async () => {
      // Arrange
      const formData = new FormData();
      formData.append("ledType", "RGB");
      formData.append("tabeLenght", "10");

      const apiErrorMsg = "Database connection error";
      mockSaveLedSystem.mockResolvedValueOnce({
        success: false,
        error: apiErrorMsg,
      });

      // Act
      const result = await postLedConfiguration(null, formData);

      // Assert
      expect(mockSaveLedSystem).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        success: false,
        error: apiErrorMsg,
      });
    });
  });
});
