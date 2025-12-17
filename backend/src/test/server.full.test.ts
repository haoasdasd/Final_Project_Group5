// src/test/server.full.test.ts
import request from "supertest";
import app from "../app";

describe("Auth & Task API", () => {
  let adminToken: string;
  let userToken: string;
  let taskId: string;

  // ------------------------
  // Register Users
  // ------------------------
  it("register admin", async () => {
    const res = await request(app)
      .post("/api/register")
      .send({ email: "admin@test.com", password: "123456", role: "admin" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("token");
    expect(res.body.user).toHaveProperty("email", "admin@test.com");
    adminToken = res.body.token;
  });

  it("register user", async () => {
    const res = await request(app)
      .post("/api/register")
      .send({ email: "user@test.com", password: "123456", role: "user" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("token");
    expect(res.body.user).toHaveProperty("email", "user@test.com");
    userToken = res.body.token;
  });

  // ------------------------
  // Login Users
  // ------------------------
  it("admin login", async () => {
    const res = await request(app)
      .post("/api/login")
      .send({ email: "admin@test.com", password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
    adminToken = res.body.token;
  });

  it("user login", async () => {
    const res = await request(app)
      .post("/api/login")
      .send({ email: "user@test.com", password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
    userToken = res.body.token;
  });

  // ------------------------
  // Task CRUD
  // ------------------------
  it("admin creates task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ title: "Admin Task", description: "Task created by admin" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Admin Task");
    taskId = res.body.id;
  });

  it("user cannot create task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ title: "User Task" });

    expect(res.status).toBe(403);
  });

  it("user can view tasks", async () => {
    const res = await request(app)
      .get("/api/tasks")
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("admin updates task", async () => {
    const res = await request(app)
      .put(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ title: "Updated Admin Task" });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe("Updated Admin Task");
  });

  it("user cannot delete admin task", async () => {
    const res = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.status).toBe(403);
  });

  it("admin deletes task", async () => {
    const res = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Task deleted");
  });
});
