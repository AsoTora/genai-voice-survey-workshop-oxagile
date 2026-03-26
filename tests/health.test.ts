// @vitest-environment node

import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";

import { healthRouter } from "../server/health";

describe("healthRouter", () => {
  it("returns a healthy response payload", async () => {
    const app = express();
    app.use(healthRouter);

    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      ok: true,
      service: "voice-survey-workshop",
      status: "healthy",
    });
  });
});
