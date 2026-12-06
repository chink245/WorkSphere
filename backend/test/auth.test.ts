
import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "worksphere-test-secret";

const { registerUserMock, loginUserMock } = vi.hoisted(() => ({
  registerUserMock: vi.fn(),
  loginUserMock: vi.fn(),
}));

vi.mock("../src/services/auth.service", () => ({
  registerUser: registerUserMock,
  loginUser: loginUserMock,
}));

vi.mock("../src/config/prisma", () => ({
  default: {
    $queryRaw: vi.fn(),
  },
}));

import app from "../src/server";

const createToken = (role: string) =>
  jwt.sign(
    { userId: "test-user-id", role },
    process.env.JWT_SECRET!
  );

describe("WorkSphere API Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("POST /api/auth/register", () => {
    it("should register an organization owner successfully", async () => {
      registerUserMock.mockResolvedValue({
        id: "test-user-id",
        name: "Test User",
        email: "test@example.com",
        role: "OWNER",
      });

      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          organizationName: "Test Organization",
          email: "test@example.com",
          password: "Test@12345",
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.user.role).toBe("OWNER");
    });

    it("should reject registration with missing fields", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "Test@12345",
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it("should reject an existing email", async () => {
      registerUserMock.mockRejectedValue(
        new Error("Email already registered")
      );

      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          organizationName: "Test Organization",
          email: "existing@example.com",
          password: "Test@12345",
        });

      expect(response.status).toBe(409);
    });
  });

  describe("POST /api/auth/login", () => {
    it("should login successfully", async () => {
      loginUserMock.mockResolvedValue({
        user: {
          id: "test-user-id",
          name: "Test User",
          email: "test@example.com",
          role: "OWNER",
        },
        token: "test-token",
      });

      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "Test@12345",
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.user.role).toBe("OWNER");
      expect(response.body.token).toBe("test-token");
    });

    it("should reject invalid credentials", async () => {
      loginUserMock.mockRejectedValue(
        new Error("Invalid email or password")
      );

      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "wrong@example.com",
          password: "WrongPassword",
        });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  describe("Protected User Routes", () => {
    it("should reject requests without a token", async () => {
      const response = await request(app).get("/api/users/me");

      expect(response.status).toBe(401);
    });

    it("should reject an invalid token", async () => {
      const response = await request(app)
        .get("/api/users/me")
        .set("Authorization", "Bearer invalid-token");

      expect(response.status).toBe(401);
    });

    it("should allow an authenticated user", async () => {
      const token = createToken("OWNER");

      const response = await request(app)
        .get("/api/users/me")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.user.role).toBe("OWNER");
    });

    it("should deny OWNER access to the ADMIN route", async () => {
      const token = createToken("OWNER");

      const response = await request(app)
        .get("/api/users/admin")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(403);
    });

    it("should allow ADMIN access to the ADMIN route", async () => {
      const token = createToken("ADMIN");

      const response = await request(app)
        .get("/api/users/admin")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Admin access granted");
    });
  });
});
