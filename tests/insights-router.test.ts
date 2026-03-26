// @vitest-environment node

import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";

import { createInsightsRouter } from "../server/insights";

describe("createInsightsRouter", () => {
  it("returns summary, themes, and quotes from a valid generator", async () => {
    const app = express();
    app.use(express.json());
    app.use(
      createInsightsRouter(async () => ({
        summary: "The participant feels supported but wants fewer meetings.",
        themes: ["manager support", "meeting load", "focus time"],
        quotes: [
          {
            text: "I lose momentum when my day gets chopped up.",
            context: "What makes it harder to do your best work consistently?",
          },
        ],
      })),
    );

    const response = await request(app).post("/api/insights").send({
      transcript: "Example transcript",
      surveyTitle: "Employee Experience Pulse",
      questions: ["Question 1", "Question 2"],
    });

    expect(response.status).toBe(200);
    expect(response.body.summary).toContain("supported");
    expect(response.body.themes).toHaveLength(3);
    expect(response.body.quotes).toHaveLength(1);
  });

  it("rejects malformed generator output through schema validation", async () => {
    const app = express();
    app.use(express.json());
    app.use(
      createInsightsRouter(async () => ({ summary: "Only a summary" } as never)),
    );

    const response = await request(app).post("/api/insights").send({
      transcript: "Example transcript",
      surveyTitle: "Employee Experience Pulse",
      questions: ["Question 1", "Question 2"],
    });

    expect(response.status).toBe(502);
    expect(response.body).toEqual({
      error: "Insights response did not match the expected schema.",
    });
  });
});
