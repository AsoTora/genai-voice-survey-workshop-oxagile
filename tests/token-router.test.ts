// @vitest-environment node

import express from "express";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";

import { tokenRouter } from "../server/token";

describe("tokenRouter", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.OPENAI_API_KEY;
  });

  it("returns a clear error when OPENAI_API_KEY is missing", async () => {
    const app = express();
    app.use(express.json());
    app.use(tokenRouter);

    const response = await request(app).post("/api/token");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "OPENAI_API_KEY is required for realtime sessions.",
    });
  });

  it("returns a realtime client secret when OpenAI succeeds", async () => {
    process.env.OPENAI_API_KEY = "test-key";
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ value: "ek_test_secret" }),
    });

    vi.stubGlobal("fetch", fetchMock);

    const app = express();
    app.use(express.json());
    app.use(tokenRouter);

    const response = await request(app).post("/api/token");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ clientSecret: "ek_test_secret" });
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
