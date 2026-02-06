import type { Route } from "../+types/root";
import Carousel from "~/components/carousel";
import Card from "~/components/card";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Test Layout" },
    { name: "description", content: "Test Layout Page" },
  ];
}

export default function LayoutTest() {
  return (
    <>
      <Carousel />
      <Card />
    </>
  );
}
