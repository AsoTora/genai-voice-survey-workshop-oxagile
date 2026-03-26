import { describe, expect, it } from "vitest";

import { transcriptEntriesFromHistory } from "../app/lib/transcript-utils";

describe("transcriptEntriesFromHistory", () => {
  it("extracts completed user and assistant transcript turns", () => {
    const entries = transcriptEntriesFromHistory([
      {
        itemId: "user-1",
        type: "message",
        role: "user",
        status: "completed",
        content: [{ type: "input_audio", transcript: "I feel pretty supported." }],
      },
      {
        itemId: "assistant-1",
        type: "message",
        role: "assistant",
        status: "completed",
        content: [{ type: "output_audio", transcript: "Thanks. What gives you the most energy?" }],
      },
    ]);

    expect(entries).toEqual([
      { id: "user-1", role: "user", text: "I feel pretty supported." },
      {
        id: "assistant-1",
        role: "assistant",
        text: "Thanks. What gives you the most energy?",
      },
    ]);
  });
});
