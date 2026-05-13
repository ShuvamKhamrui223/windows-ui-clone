import type { Route } from "./+types/home";

import { Welcome } from "~/components/screens/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Windows ui clone" },
    {
      name: "description",
      content:
        "A windows os ui clone with few apps and options, developed in react js with reactr-router v7",
    },
  ];
}

export default function Home() {
  return <Welcome />;
}
