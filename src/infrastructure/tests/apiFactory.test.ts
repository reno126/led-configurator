import { apiFactory } from "../apiFactory";

describe("apiFactory", () => {
  const url = "https://api.example.com/data";
  let fetchMock: jest.Mock;
  let consoleErrorSpy: jest.SpyInstance;
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    fetchMock = jest.fn();
    globalThis.fetch = fetchMock;
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  function mockFetchJson(data: unknown, status = 200) {
    fetchMock.mockResolvedValueOnce({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(data),
      headers: { get: () => "application/json" },
    });
  }

  function mockFetchEmpty(status = 204, headers: Record<string, string> = {}) {
    fetchMock.mockResolvedValueOnce({
      ok: status >= 200 && status < 300,
      status,
      headers: { get: (name: string) => headers[name] || null },
    });
  }

  function mockFetchError(errorMessage: string, status = 400) {
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status,
      statusText: errorMessage,
      text: () => Promise.resolve(errorMessage),
    });
  }

  describe("when making a GET request", () => {
    describe("when the request is successful", () => {
      it("should return success and data", async () => {
        // Arrange
        const mockData = { id: 1, name: "Test" };
        mockFetchJson(mockData);
        const getFetcher = apiFactory("GET", url);

        // Act
        const result = await getFetcher();

        // Assert
        expect(fetchMock).toHaveBeenCalledWith(url, { method: "GET" });
        expect(result).toEqual({ success: true, data: mockData });
      });
    });

    describe("when the request returns 204 No Content", () => {
      it("should return success and null data", async () => {
        // Arrange
        mockFetchEmpty(204);
        const getFetcher = apiFactory("GET", url);

        // Act
        const result = await getFetcher();

        // Assert
        expect(fetchMock).toHaveBeenCalledWith(url, { method: "GET" });
        expect(result).toEqual({ success: true, data: null });
      });
    });

    describe("when the request returns status 200 with content-length header '0'", () => {
      it("should return success and null data", async () => {
        // Arrange
        mockFetchEmpty(200, { "content-length": "0" });
        const getFetcher = apiFactory("GET", url);

        // Act
        const result = await getFetcher();

        // Assert
        expect(result).toEqual({ success: true, data: null });
      });
    });

    describe("when the request fails with a non-ok status", () => {
      it("should return failure and error message", async () => {
        // Arrange
        const errorMessage = "Bad Request";
        mockFetchError(errorMessage, 400);
        const getFetcher = apiFactory("GET", url);

        // Act
        const result = await getFetcher();

        // Assert
        expect(result).toEqual({ success: false, error: errorMessage });
      });
    });

    describe("when fetch throws an error", () => {
      it("should log error and return failure with error message", async () => {
        // Arrange
        const error = new Error("Network Error");
        fetchMock.mockRejectedValueOnce(error);
        const getFetcher = apiFactory("GET", url);

        // Act
        const result = await getFetcher();

        // Assert
        expect(consoleErrorSpy).toHaveBeenCalledWith(error);
        expect(result).toEqual({ success: false, error: "Network Error" });
      });
    });
  });

  describe("when making a POST request", () => {
    describe("when the request is successful with custom options", () => {
      it("should call fetch with stringified body and merge headers", async () => {
        // Arrange
        const requestBody = { foo: "bar" };
        const mockData = { success: true };
        mockFetchJson(mockData);
        const postFetcher = apiFactory("POST", url);

        // Act
        const result = await postFetcher(requestBody, {
          headers: { "X-Custom-Header": "value" },
        });

        // Assert
        expect(fetchMock).toHaveBeenCalledWith(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Custom-Header": "value",
          },
          body: JSON.stringify(requestBody),
        });
        expect(result).toEqual({ success: true, data: mockData });
      });
    });

    describe("when the request fails with a non-ok status", () => {
      it("should return failure and error message", async () => {
        // Arrange
        const errorMessage = "Internal Server Error";
        mockFetchError(errorMessage, 500);
        const postFetcher = apiFactory("POST", url);

        // Act
        const result = await postFetcher({});

        // Assert
        expect(result).toEqual({ success: false, error: errorMessage });
      });
    });
  });
});
