import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import survey from "../app/data/survey.json";
import { DemoSurveyPage } from "../app/components/demo-survey-page";

describe("DemoSurveyPage", () => {
  it("renders the workshop survey scaffold from local JSON", () => {
    render(<DemoSurveyPage survey={survey} />);

    expect(
      screen.getByRole("heading", { name: /employee experience pulse/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /talk to interviewer/i }),
    ).toBeDisabled();
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  it("can render an enabled talk control with a live status label", () => {
    render(
      <DemoSurveyPage
        survey={survey}
        statusLabel="Ready for microphone"
        talkDisabled={false}
      />,
    );

    expect(
      screen.getByRole("button", { name: /talk to interviewer/i }),
    ).toBeEnabled();
    expect(screen.getByText(/ready for microphone/i)).toBeInTheDocument();
  });

  it("renders transcript turns when the interview is live", () => {
    render(
      <DemoSurveyPage
        survey={survey}
        statusLabel="Connected"
        talkDisabled
        transcriptEntries={[
          { id: "assistant-1", role: "assistant", text: "Welcome to the survey." },
          { id: "user-1", role: "user", text: "Thanks, let's do it." },
        ]}
      />,
    );

    expect(screen.getByText(/welcome to the survey/i)).toBeInTheDocument();
    expect(screen.getByText(/thanks, let's do it/i)).toBeInTheDocument();
  });

  it("renders structured insights after completion", () => {
    render(
      <DemoSurveyPage
        insights={{
          summary: "The participant feels positive about the team but needs more focus time.",
          themes: ["team support", "focus time", "meeting load"],
          quotes: [
            {
              text: "I do my best work when I get an uninterrupted afternoon.",
              context: "What, if anything, makes it harder to do your best work consistently?",
            },
          ],
        }}
        statusLabel="Interview complete"
        survey={survey}
        talkDisabled
      />,
    );

    expect(screen.getByText(/structured insights/i)).toBeInTheDocument();
    expect(screen.getByText(/team support/i)).toBeInTheDocument();
    expect(
      screen.getByText(/i do my best work when i get an uninterrupted afternoon/i),
    ).toBeInTheDocument();
  });
});
