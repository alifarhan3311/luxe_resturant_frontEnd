import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";
import ScrollProgress from "./ScrollProgress";

const PublicLayout = () => {
  return (
    <>
      {/* Global animation overlays */}
      <CustomCursor />
      <ScrollProgress />

      <div className="min-h-screen flex flex-col cursor-none">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PublicLayout;
