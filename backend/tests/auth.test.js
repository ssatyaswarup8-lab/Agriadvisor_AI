import request from "supertest";
import express from "express";
import authRoutes from "../routes/authRoutes.js";
import { notFound, errorHandler } from "../middleware/errorMiddleware.js";
import { connectTestDB, closeTestDB, clearTestDB } from "./setup.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use(notFound);
app.use(errorHandler);

beforeAll(async () => {
  process.env.JWT_SECRET = "test_secret";
  await connectTestDB();
});
afterEach(async () => await clearTestDB());
afterAll(async () => await closeTestDB());

describe("Auth API", () => {
  test("registers a new user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test Farmer",
      email: "test@example.com",
      password: "password123",
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.email).toBe("test@example.com");
  });

  test("rejects duplicate registration", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Test Farmer", email: "dup@example.com", password: "password123",
    });
    const res = await request(app).post("/api/auth/register").send({
      name: "Test Farmer 2", email: "dup@example.com", password: "password456",
    });
    expect(res.statusCode).toBe(400);
  });

  test("logs in with correct credentials", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Test Farmer", email: "login@example.com", password: "password123",
    });
    const res = await request(app).post("/api/auth/login").send({
      email: "login@example.com", password: "password123",
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test("rejects login with wrong password", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Test Farmer", email: "wrongpass@example.com", password: "password123",
    });
    const res = await request(app).post("/api/auth/login").send({
      email: "wrongpass@example.com", password: "wrongpassword",
    });
    expect(res.statusCode).toBe(401);
  });
});