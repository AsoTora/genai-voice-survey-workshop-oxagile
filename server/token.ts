import { Router } from "express";

import { WORKSHOP_REALTIME_MODEL, WORKSHOP_REALTIME_VOICE } from "../app/lib/workshop-config";

export const tokenRouter = Router();

tokenRouter.post("/api/token", async (_req, res) => {
  if (!process.env.OPENAI_API_KEY) {
    res.status(500).json({
      error: "OPENAI_API_KEY is required for realtime sessions.",
    });
    return;
  }

  const response = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      session: {
        type: "realtime",
        model: WORKSHOP_REALTIME_MODEL,
        audio: {
          output: {
            voice: WORKSHOP_REALTIME_VOICE,
          },
        },
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    res.status(502).json({
      error: "Failed to create realtime client secret.",
      details: errorText,
    });
    return;
  }

  const data = (await response.json()) as { value?: string };

  if (!data.value) {
    res.status(502).json({
      error: "OpenAI did not return a realtime client secret.",
    });
    return;
  }

  res.json({ clientSecret: data.value });
});
