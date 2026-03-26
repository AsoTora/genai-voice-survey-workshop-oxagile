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
});
