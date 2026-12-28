import { Search, UserRound, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <section className="text-center fw-light bg-black text-light py-1">
        <small style={{ letterSpacing: "0.08em" }}>
          Free nationwide delivery on orders over Rs. 4,000.
        </small>
      </section>

      <header className="container-fluid px-3 px-md-5 py-3 bg-white">
        <div className="row align-items-center g-2">
          <div className="col-4">
            <Link to="/" className="d-inline-block">
              <img
                src="/images/elven-navbar.webp"
                alt="Elven Mens Wear"
                style={{ width: "140px", height: "auto" }}
                className="d-block"
              />
            </Link>
          </div>

          <div className="col-4 d-none d-md-block">
            <form
              className="position-relative"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="search"
                className="form-control rounded-0 pe-5 border-dark-subtle"
                placeholder="Search products..."
                aria-label="Search products"
              />
              <button
                type="submit"
                className="btn position-absolute top-50 end-0 translate-middle-y border-0 text-dark"
                aria-label="Search"
              >
                <Search size={17} strokeWidth={1.6} />
              </button>
            </form>
          </div>

          <div className="col-8 col-md-4 d-flex justify-content-end align-items-center gap-3">
            <Link
              to="/account"
              className="text-dark p-1 d-inline-flex align-items-center"
              aria-label="Account"
            >
              <UserRound size={20} strokeWidth={1.6} />
            </Link>
            <Link
              to="/cart"
              className="text-dark p-1 d-inline-flex align-items-center position-relative"
              aria-label="Shopping bag"
            >
              <ShoppingBag size={20} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="col-12 d-md-none mt-2">
            <form
              className="position-relative"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="search"
                className="form-control rounded-0 pe-5 border-dark-subtle"
                placeholder="Search products..."
                aria-label="Search products"
              />
              <button
                type="submit"
                className="btn position-absolute top-50 end-0 translate-middle-y border-0 text-dark"
                aria-label="Search"
              >
                <Search size={17} strokeWidth={1.6} />
              </button>
            </form>
          </div>
        </div>
      </header>

      <nav className="border-top border-bottom py-3 bg-white sticky-top">
        <div className="d-flex justify-content-center flex-wrap gap-3 gap-md-4 px-3">
          {[
            { to: "/", label: "Home" },
            { to: "/shop/all", label: "Our Collection" },
            { to: "/shop/new-arrivals", label: "New Arrivals" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-dark text-decoration-none text-uppercase"
              style={{ fontSize: "0.75rem", letterSpacing: "0.14em" }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
