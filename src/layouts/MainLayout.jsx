import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import Navbar from "../components/layout/Navbar";
import PageLoader from "../components/common/PageLoader";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] text-stone-900 dark:text-slate-100 transition-colors duration-300">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
};

export default MainLayout;