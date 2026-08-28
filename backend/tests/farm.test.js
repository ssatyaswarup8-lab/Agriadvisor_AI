import request from "supertest";
import express from "express";
import authRoutes from "../routes/authRoutes.js";
import farmRoutes from "../routes/farmRoutes.js";
import { notFound, errorHandler } from "../middleware/errorMiddleware.js";
import { connectTestDB, closeTestDB, clearTestDB } from "./setup.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/farms", farmRoutes);
app.use(notFound);
app.use(errorHandler);

let token;

beforeAll(async () => {
  process.env.JWT_SECRET = "test_secret";
  await connectTestDB();
});
afterAll(async () => await closeTestDB());

beforeEach(async () => {
  await clearTestDB();
  const res = await request(app).post("/api/auth/register").send({
    name: "Farm Owner", email: "farmowner@example.com", password: "password123",
  });
  token = res.body.token;
});

describe("Farm API", () => {
  test("creates a farm for authenticated user", async () => {
    const res = await request(app)
      .post("/api/farms")
      .set("Authorization", `Bearer ${token}`)
      .send({ farmName: "Test Farm", farmSize: 3, waterAvailability: "Medium" });

    expect(res.statusCode).toBe(201);
    expect(res.body.farmName).toBe("Test Farm");
  });

  test("rejects farm creation without auth", async () => {
    const res = await request(app)
      .post("/api/farms")
      .send({ farmName: "Test Farm", farmSize: 3, waterAvailability: "Medium" });
    expect(res.statusCode).toBe(401);
  });

  test("lists only the logged-in user's farms", async () => {
    await request(app).post("/api/farms").set("Authorization", `Bearer ${token}`)
      .send({ farmName: "Farm A", farmSize: 2, waterAvailability: "Low" });

    const res = await request(app).get("/api/farms").set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].farmName).toBe("Farm A");
  });
});