import { describe, expect, it } from "vitest";

import survey from "../app/data/survey.json";
import { buildInterviewerInstructions } from "../app/lib/interviewer-prompt";

describe("buildInterviewerInstructions", () => {
  it("includes the workshop survey questions and flow constraints", () => {
    const instructions = buildInterviewerInstructions(survey);

    expect(instructions).toContain("Ask each question one at a time, in order.");
    expect(instructions).toContain("After all questions are answered, thank the participant");
    expect(instructions).toContain("Call the survey_complete tool");
    expect(instructions).toContain(survey.questions[0]);
    expect(instructions).toContain(survey.questions[4]);
  });
});
