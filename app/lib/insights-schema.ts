import { z } from "zod";

export const InsightsSchema = z.object({
  summary: z.string(),
  themes: z.array(z.string()),
  quotes: z.array(
    z.object({
      text: z.string(),
      context: z.string(),
    }),
  ),
});

export type SurveyInsights = z.infer<typeof InsightsSchema>;
