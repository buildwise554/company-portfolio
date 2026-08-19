import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Nav from "./Nav";

export default function Layout() {
  return (
    <div className="shell">
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
