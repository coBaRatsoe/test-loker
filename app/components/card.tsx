import CardItem from "./card-item";

export default function Card() {
  const listCard = [
    {
      title: "Frontend",
      description:
        "Some quick example text to build on the card title and make up the bulk of the card's content.",
      createdAt: "Last updated 5 mins ago",
    },
    {
      title: "Mockup",
      description:
        "Some quick example text to build on the card title and make up the bulk of the card's content.",
      createdAt: "Last updated 5 mins ago",
    },
    {
      title: "Design",
      description:
        "Some quick example text to build on the card title and make up the bulk of the card's content.",
      createdAt: "Last updated 5 mins ago",
    },
    {
      title: "Test",
      description:
        "Some quick example text to build on the card title and make up the bulk of the card's content.",
      createdAt: "Last updated 5 mins ago",
    },
  ];
  return (
    <section className="md:my-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <CardItem dataList={listCard} theme="light" />
      </div>
    </section>
  );
}
