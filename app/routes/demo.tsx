import type { Route } from "./+types/demo";
import { DemoPlaceholder } from "../components/demo-placeholder";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Workshop Demo | Voice Survey Workshop" },
    {
      name: "description",
      content: "The starter /demo route for the voice survey workshop.",
    },
  ];
}

export default function DemoRoute() {
  return <DemoPlaceholder />;
}
