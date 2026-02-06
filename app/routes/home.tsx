import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Test Frontend" },
    { name: "description", content: "Test Frontend Loker.id" },
  ];
}

export default function Home() {
  return <Welcome />;
}
