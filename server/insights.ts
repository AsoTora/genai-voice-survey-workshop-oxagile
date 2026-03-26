import { Router } from "express";
import OpenAI from "openai";
import { zodResponseFormat } from "openai/helpers/zod";
import { z } from "zod";

import { InsightsSchema } from "../app/lib/insights-schema";

const InsightsRequestSchema = z.object({
  transcript: z.string().min(1),
  surveyTitle: z.string().min(1),
  questions: z.array(z.string()).min(1),
});

type InsightsInput = z.infer<typeof InsightsRequestSchema>;
type InsightsOutput = z.infer<typeof InsightsSchema>;
type InsightsGenerator = (input: InsightsInput) => Promise<InsightsOutput>;

async function generateInsights(input: InsightsInput): Promise<InsightsOutput> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is required for insights.");
  }

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const completion = await client.chat.completions.parse({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: `Analyze a completed voice survey transcript.

Return:
- a concise summary
- 3 to 5 themes
- 2 to 3 notable quotes with context

Survey title: ${input.surveyTitle}
Questions:
${input.questions.map((question, index) => `${index + 1}. ${question}`).join("\n")}`,
      },
      {
        role: "user",
        content: input.transcript,
      },
    ],
    response_format: zodResponseFormat(InsightsSchema, "survey_insights"),
  });

  const parsed = completion.choices[0]?.message.parsed;

  if (!parsed) {
    throw new Error("OpenAI did not return parsed insights.");
  }

  return parsed;
}

export function createInsightsRouter(
  generate: InsightsGenerator = generateInsights,
) {
  const router = Router();

  router.post("/api/insights", async (req, res) => {
    const parsedRequest = InsightsRequestSchema.safeParse(req.body);

    if (!parsedRequest.success) {
      res.status(400).json({
        error: "Transcript, surveyTitle, and questions are required.",
      });
      return;
    }

    try {
      const result = await generate(parsedRequest.data);
      const parsedInsights = InsightsSchema.safeParse(result);

      if (!parsedInsights.success) {
        res.status(502).json({
          error: "Insights response did not match the expected schema.",
        });
        return;
      }

      res.json(parsedInsights.data);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : "Failed to generate insights.",
      });
    }
  });

  return router;
}

export const insightsRouter = createInsightsRouter();
