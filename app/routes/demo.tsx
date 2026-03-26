import type { Route } from "./+types/demo";
import { useEffect, useRef, useState } from "react";
import survey from "../data/survey.json";
import { DemoSurveyPage } from "../components/demo-survey-page";
import { buildInterviewerInstructions } from "../lib/interviewer-prompt";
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
  const sessionRef = useRef<{ close?: () => void } | null>(null);

  useEffect(() => {
    return () => {
      sessionRef.current?.close?.();
      sessionRef.current = null;
    };
  }, []);

  async function handleTalk() {
    try {
      setErrorMessage(null);
      setIsConnecting(true);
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

      const { RealtimeAgent, RealtimeSession } = await import("@openai/agents/realtime");

      const agent = new RealtimeAgent({
        name: "Survey Interviewer",
        voice: WORKSHOP_REALTIME_VOICE,
        instructions: buildInterviewerInstructions(survey),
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
      talkDisabled={isConnecting || status === "Interview live"}
      transcriptEntries={transcriptEntries}
    />
  );
}
