import { Outlet } from "react-router";
import Navbar from "~/components/navbar";

export default function MainLayout() {
  return (
    <div className="px-4 sm:px-7 lg:px-32">
      <Navbar />
      <main className="">
        <Outlet />
      </main>
    </div>
  );
}
