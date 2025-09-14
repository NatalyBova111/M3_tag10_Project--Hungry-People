import { Outlet } from "react-router-dom";
import Footer from "../footer/Footer";      
import "./Layout.css";

export default function Layout() {
  return (
    <>
      <main className="layout__main">
        <Outlet />                           {/* страницы сами управляют своей шириной */}
      </main>

      <Footer />                             {/* общий футер на всех страницах */}
    </>
  );
}
