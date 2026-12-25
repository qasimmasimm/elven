import { Search, UserRound, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <section className="text-center fw-light bg-black text-light py-1">
        <small>Free nationwide delivery on orders over Rs. 4,000.</small>
      </section>
      <header className="container-fluid px-3 px-md-5 py-3">
        <div className="row align-items-center">
          <div className="col-4">
            <img
              src="/images/elven-navbar.webp"
              alt="Elven Mens Wear Navbar"
              style={{ width: "150px", height: "auto" }}
            />
          </div>
          <div className="col-4 d-none d-md-block">
            <div className="position-relative">
              <input
                type="search"
                className="form-control rounded-2 pe-5"
                placeholder="Search products..."
              />

              <button
                type="submit"
                className="btn position-absolute top-50 end-0 translate-middle-y border-0"
                aria-label="Search"
              >
                <Search size={19} />
              </button>
            </div>
          </div>
          <div className="col-8 col-md-4 d-flex justify-content-end gap-3">
            <button className="btn p-0">
              <UserRound size={25} />
            </button>
            <button className="btn p-0">
              <ShoppingBag size={25} />
            </button>
          </div>
          <div className="col-12 d-md-none mt-3">
            <input
              type="search"
              className="form-control rounded-pill"
              placeholder="Search products..."
            />
          </div>
        </div>
      </header>
      <nav className="border-top border-bottom py-3">
        <div className="d-flex justify-content-center gap-4">
          <Link to={"/"} className="text-dark text-decoration-none nav-links">
            Home
          </Link>
          <Link to={"/shop"} className="text-dark text-decoration-none">
            Shop
          </Link>
          <Link to={"/about"} className="text-dark text-decoration-none">
            About
          </Link>
          <Link to={"/contact"} className="text-dark text-decoration-none">
            Contact
          </Link>
        </div>
      </nav>
    </>
  );
}
