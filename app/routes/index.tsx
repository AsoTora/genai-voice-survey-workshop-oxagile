import type { Route } from "./+types/index";
import { WorkshopShell } from "../components/workshop-shell";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Voice Survey Workshop" },
    {
      name: "description",
      content: "Workshop starter repo for a branch-by-branch OpenAI Realtime demo.",
    },
  ];
}

export default function Index() {
  return <WorkshopShell />;
}
