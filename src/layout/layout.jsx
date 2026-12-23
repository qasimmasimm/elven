import { Outlet } from "react-router-dom";
import Navbar from "../components/common/navbat";
import Footer from "../components/common/footer";

export default function Layout() {
  return  (
    <div>
            <header>
      <Navbar />
    </header>
    <main className="min-vh-100">
      <Outlet />
    </main>
    <footer>
      <Footer />
    </footer>
    </div>
  )
}
