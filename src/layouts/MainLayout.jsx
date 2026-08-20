import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 py-">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;