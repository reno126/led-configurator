import { GetLedConfigError, GetSlowSampleDataError } from "../apiErrors";

describe("apiErrors", () => {
  describe("GetLedConfigError", () => {
    describe("when created with all options", () => {
      it("should set props correctly", () => {
        // Arrange
        const message = "some message";
        const cause = new Error("some cause");
        const context = "some context";

        // Act
        const error = new GetLedConfigError(message, { cause, context });

        // Assert
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toBe(message);
        expect(error.name).toBe("GetLedConfigError");
        expect(error.cause).toBe(cause);
        expect(error.context).toBe(context);
      });
    });
  });

  describe("GetSlowSampleDataError", () => {
    describe("when created with all options", () => {
      it("should set props correctly", () => {
        // Arrange
        const message = "some message";
        const cause = new Error("some cause");
        const context = "some context";

        // Act
        const error = new GetSlowSampleDataError(message, { cause, context });

        // Assert
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toBe(message);
        expect(error.name).toBe("GetSlowSampleDataError");
        expect(error.cause).toBe(cause);
        expect(error.context).toBe(context);
      });
    });
  });
});
