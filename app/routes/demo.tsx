import type { Route } from "./+types/demo";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import survey from "../data/survey.json";
import { DemoSurveyPage } from "../components/demo-survey-page";
import { buildInterviewerInstructions } from "../lib/interviewer-prompt";
import type { SurveyInsights } from "../lib/insights-schema";
import {
  transcriptEntriesFromHistory,
  type TranscriptEntry,
} from "../lib/transcript-utils";
import {
  WORKSHOP_REALTIME_MODEL,
  WORKSHOP_REALTIME_VOICE,
} from "../lib/workshop-config";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Workshop Demo | Voice Survey Workshop" },
    {
      name: "description",
      content: "Survey scaffold for the voice survey workshop.",
    },
  ];
}

export default function DemoRoute() {
  const [status, setStatus] = useState("Ready for microphone");
  const [isConnecting, setIsConnecting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcriptEntries, setTranscriptEntries] = useState<TranscriptEntry[]>([]);
  const [insights, setInsights] = useState<SurveyInsights | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const completionTriggeredRef = useRef(false);
  const sessionRef = useRef<{ close?: () => void } | null>(null);
  const transcriptEntriesRef = useRef<TranscriptEntry[]>([]);

  useEffect(() => {
    transcriptEntriesRef.current = transcriptEntries;
  }, [transcriptEntries]);

  useEffect(() => {
    return () => {
      sessionRef.current?.close?.();
      sessionRef.current = null;
    };
  }, []);

  async function requestInsights(summaryFallback?: string) {
    const transcriptText =
      transcriptEntriesRef.current.length > 0
        ? transcriptEntriesRef.current
            .map((entry) => `${entry.role.toUpperCase()}: ${entry.text}`)
            .join("\n\n")
        : summaryFallback || "Interview completed.";

    setInsightsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          transcript: transcriptText,
          surveyTitle: survey.title,
          questions: survey.questions,
        }),
      });

      const payload = (await response.json()) as SurveyInsights & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || "Could not generate insights.");
      }

      setInsights(payload);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not generate insights.");
    } finally {
      setInsightsLoading(false);
    }
  }

  async function handleTalk() {
    try {
      setErrorMessage(null);
      setIsConnecting(true);
      setInsights(null);
      setTranscriptEntries([]);
      transcriptEntriesRef.current = [];
      completionTriggeredRef.current = false;
      setStatus("Requesting session");

      const tokenResponse = await fetch("/api/token", {
        method: "POST",
      });

      const tokenPayload = (await tokenResponse.json()) as {
        clientSecret?: string;
        error?: string;
      };

      if (!tokenResponse.ok || !tokenPayload.clientSecret) {
        throw new Error(tokenPayload.error || "Could not create a realtime session.");
      }

      setStatus("Opening voice channel");

      const { RealtimeAgent, RealtimeSession, tool } = await import("@openai/agents/realtime");

      const surveyCompleteTool = tool({
        name: "survey_complete",
        description:
          "Call this when all five survey questions have been answered and the interview is complete.",
        parameters: z.object({
          answeredQuestions: z.number(),
          summary: z.string(),
        }),
        execute: async ({ summary }) => {
          if (completionTriggeredRef.current) {
            return "Survey completion already recorded.";
          }

          completionTriggeredRef.current = true;
          setStatus("Interview complete");
          void requestInsights(summary);
          return "Survey marked complete. Generating insights.";
        },
      });

      const agent = new RealtimeAgent({
        name: "Survey Interviewer",
        voice: WORKSHOP_REALTIME_VOICE,
        instructions: buildInterviewerInstructions(survey),
        tools: [surveyCompleteTool],
      });

      const session = new RealtimeSession(agent, {
        transport: "webrtc",
      });

      session.on("error", ({ error }) => {
        setStatus("Connection failed");
        setErrorMessage(error instanceof Error ? error.message : "Realtime connection failed.");
        setIsConnecting(false);
      });

      session.on("history_updated", (history) => {
        setTranscriptEntries(transcriptEntriesFromHistory(history));
      });

      await session.connect({
        apiKey: tokenPayload.clientSecret,
        model: WORKSHOP_REALTIME_MODEL,
      });

      sessionRef.current = session;
      setStatus("Interview live");
      session.transport.requestResponse?.();
    } catch (error) {
      setStatus("Connection failed");
      setErrorMessage(error instanceof Error ? error.message : "Could not connect.");
    } finally {
      setIsConnecting(false);
    }
  }

  return (
    <DemoSurveyPage
      errorMessage={errorMessage}
      onTalk={handleTalk}
      statusLabel={status}
      survey={survey}
      talkDisabled={
        isConnecting ||
        status === "Interview live" ||
        status === "Interview complete" ||
        insightsLoading
      }
      transcriptEntries={transcriptEntries}
      insights={insights}
      insightsLoading={insightsLoading}
    />
  );
}
