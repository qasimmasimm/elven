import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Editorial() {
  return (
    <section className="container-fluid px-2 px-md-4 py-4 py-lg-5">
      <div className="row g-3 g-lg-4 align-items-center">
        <div className="col-12 col-lg-7">
          <div
            className="w-100 overflow-hidden bg-light"
            style={{ aspectRatio: "16 / 10" }}
          >
            <img
              src="/images/editorial.webp"
              alt="Redefine Everyday Style — ELVEN editorial campaign"
              className="w-100 h-100 d-block"
              style={{ objectFit: "cover", objectPosition: "50% 25%" }}
              loading="lazy"
            />
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="px-2 px-lg-4 py-3 py-lg-0">
            <h2
              className="text-uppercase fw-normal mb-3"
              style={{
                fontSize: "clamp(1.6rem, 2.8vw, 2.5rem)",
                letterSpacing: "0.08em",
                lineHeight: 1.12,
              }}
            >
              Redefine Everyday Style
            </h2>
            <p
              className="text-secondary mb-4"
              style={{ fontSize: "0.95rem", lineHeight: 1.7, maxWidth: "42ch" }}
            >
              Structured outerwear, heavyweight jersey staples, and relaxed
              tailoring built to move effortlessly from daylight studio hours to
              evening layers.
            </p>

            <Link
              to="/shop/all"
              className="d-inline-flex align-items-center gap-2 text-uppercase text-dark text-decoration-none border-bottom border-dark pb-2 fw-medium"
              style={{ fontSize: "0.78rem", letterSpacing: "0.18em" }}
            >
              <span>Shop Collection</span>
              <ArrowRight size={18} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-top border-bottom mt-5 py-4 py-lg-5 px-2 px-lg-4">
        <div className="row g-3 align-items-center justify-content-between">
          <div className="col-12 col-lg-7">
            <h3
              className="text-uppercase fw-normal m-0"
              style={{
                fontSize: "clamp(1.15rem, 2vw, 1.65rem)",
                letterSpacing: "0.1em",
              }}
            >
              Build Your Capsule Before Drops Sell Out
            </h3>
          </div>
          <div className="col-12 col-lg-auto d-flex flex-wrap align-items-center gap-4 gap-md-5">
            <Link
              to="/shop/all"
              className="d-inline-flex align-items-center gap-2 text-uppercase text-dark text-decoration-none border-bottom border-dark pb-2 fw-medium"
              style={{ fontSize: "0.75rem", letterSpacing: "0.16em" }}
            >
              <span>Explore Collection</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>

            <Link
              to="/wardrobe"
              className="d-inline-flex align-items-center gap-2 text-uppercase text-dark text-decoration-none border-bottom border-dark-subtle pb-2 fw-medium"
              style={{ fontSize: "0.75rem", letterSpacing: "0.16em" }}
            >
              <span>View Wardrobe</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
