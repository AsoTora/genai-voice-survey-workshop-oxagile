import type { RealtimeItem } from "@openai/agents/realtime";

export type TranscriptEntry = {
  id: string;
  role: "assistant" | "user";
  text: string;
};

export function transcriptEntriesFromHistory(history: RealtimeItem[]): TranscriptEntry[] {
  return history.flatMap((item) => {
    if (item.type !== "message" || (item.role !== "assistant" && item.role !== "user")) {
      return [];
    }

    const text = item.content
      .map((content) => {
        if ("transcript" in content && typeof content.transcript === "string") {
          return content.transcript;
        }

        if ("text" in content && typeof content.text === "string") {
          return content.text;
        }

        return "";
      })
      .join(" ")
      .trim();

    if (!text) {
      return [];
    }

    return [
      {
        id: item.itemId,
        role: item.role,
        text,
      },
    ];
  });
}
