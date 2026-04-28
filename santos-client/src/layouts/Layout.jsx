import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const Layout = () => {
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    if (pathname === "/" || pathname === "") {
      document.title = "ann.dev";
    } else if (pathname.includes("about")) {
      document.title = "About | ann.dev";
    } else if (pathname.includes("articles")) {
      document.title = "Articles | ann.dev";
    } else {
      document.title = "ann.dev";
    }
  }, [pathname]);

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900">
      <NavBar />
      <main className="pb-16 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;