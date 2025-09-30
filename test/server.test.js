const request = require("supertest"); // Library to test APIs

const app = require("../app"); // Import your app only

describe("API Test", () => {
  it("should return homepage with correct content", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("West Park Healthcare"); // Title in the HTML
    expect(res.text).toContain("Where Compassion Meets Care"); // Hero section headline
  });
});

describe("Negative Test Cases", () => {
  it("should handle invalid route gracefully", async () => {
    const res = await request(app).get("/invalidroute");
    expect(res.statusCode).toBe(404);
  });
});
