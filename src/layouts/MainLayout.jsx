import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] text-stone-900 dark:text-slate-100 transition-colors duration-300">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;