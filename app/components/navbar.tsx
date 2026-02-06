import { Link } from "react-router";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between py-4">
      <Link to="/">
        <h1 className="text-3xl font-extrabold">Frontend.</h1>
      </Link>
    </header>
  );
}
