import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Mail, MapPin, Phone } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    url: "https://instagram.com/",
    icon: "https://cdn.simpleicons.org/instagram/FFFFFF",
  },
  {
    name: "Facebook",
    url: "https://facebook.com/",
    icon: "https://cdn.simpleicons.org/facebook/FFFFFF",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/923XXXXXXXXX",
    icon: "https://cdn.simpleicons.org/whatsapp/FFFFFF",
  },
];

const footerLinks = {
  menu: [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Our Collections", path: "/shop" },
  ],
  shop: [
    { name: "Quarter Zips", path: "/shop/quarter-zips" },
    { name: "Trousers", path: "/shop/trousers" },
    { name: "Jackets", path: "/shop/jackets" },
    { name: "Accessories", path: "/shop/accessories" },
  ],
  support: [
    { name: "FAQs", path: "/faq" },
    { name: "Shipping", path: "/shipping" },
    { name: "Privacy Policy", path: "/privacy" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-black text-white px-3 px-lg-5 pt-5 overflow-hidden">
      <div className="container-">
        <div className="row g-5 pb-5">
          <div className="col-lg-5">
            <Link to="/" className="text-white text-decoration-none">
              <span className="mb-4">
                <img
                  src="/images/footer-small-logo.webp"
                  alt="Elven small brand name"
                  style={{ minWidth: "190px", width: "190px" }}
                />
              </span>
            </Link>
            <p className="text-white-50 mb-4" style={{ maxWidth: "350px" }}>
              Refined essentials. Timeless design. Made for the modern wardrobe.
            </p>
          </div>
          <div className="col-4 col-lg-2">
            <h6 className="text-uppercase mb-4 fw-semibold">Menu</h6>
            <div className="d-flex flex-column gap-3">
              {footerLinks.menu.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-white-50 text-decoration-none"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="col-4 col-lg-2">
            <h6 className="text-uppercase mb-4 fw-semibold">Shop</h6>
            <div className="d-flex flex-column gap-3">
              {footerLinks.shop.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-white-50 text-decoration-none"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="col-4 col-lg-3">
            <h6 className="text-uppercase mb-4 fw-semibold">Support</h6>
            <div className="d-flex flex-column gap-3">
              {footerLinks.support.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-white-50 text-decoration-none"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 py-4 border-top border-secondary">
          <p className="text-light small mb-0">
            &copy; {new Date().getFullYear()} ELVEN. Designed & Develop by{" "}
            <b>Muhammad Qasim</b>.
          </p>
          <div className="d-flex gap-4">
            <Link
              to="/terms"
              className="text-white-50 text-decoration-none small"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/privacy"
              className="text-white-50 text-decoration-none small"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
        <div className="text-center overflow-hidden pt-3">
          <div className="">
            <img
              src="/images/footer-logo.webp"
              alt="Elven mens wear brand name"
              className="w-100"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
