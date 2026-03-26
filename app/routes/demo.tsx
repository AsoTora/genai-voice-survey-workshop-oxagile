import type { Route } from "./+types/demo";
import survey from "../data/survey.json";
import { DemoSurveyPage } from "../components/demo-survey-page";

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
  return <DemoSurveyPage survey={survey} />;
}
