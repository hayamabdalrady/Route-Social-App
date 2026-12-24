import Navbar from "../Components/Navbar/Navbar";
import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div>
      <div>
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
}
