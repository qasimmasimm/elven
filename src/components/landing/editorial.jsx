import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How do ELVEN boxy tees and outerwear fit?",
    a: "Most silhouettes are cut with a relaxed, structured drape—true to size for a modern look. Size down only if you prefer a closer fit.",
  },
  {
    q: "Are discounts applied automatically at checkout?",
    a: "Yes. Marked-down prices shown on product cards reflect the active promotion, and any eligible bundle pricing updates in your bag.",
  },
  {
    q: "What is your exchange and return window?",
    a: "Unworn items with original tags can be exchanged for another size or returned within 14 days of delivery.",
  },
  {
    q: "How should I care for heavyweight cotton and knitwear?",
    a: "Wash cold inside-out on a gentle cycle and dry flat or hang away from direct heat to preserve fabric weight and seams.",
  },
];

export default function Editorial() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="container-fluid px-2 px-md-4 py-4 py-lg-5">
      {/* Split Editorial Spotlight */}
      <div className="row g-3 g-lg-4 align-items-center">
        {/* Clean editorial campaign image (no overlaid text) */}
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

        {/* Editorial copy column */}
        <div className="col-12 col-lg-5">
          <div className="px-2 px-lg-4 py-3 py-lg-0">
            <div className="d-flex align-items-center gap-3 mb-3">
              <span
                className="text-uppercase text-secondary fw-semibold"
                style={{ fontSize: "0.7rem", letterSpacing: "0.22em" }}
              >
                Style Spotlight
              </span>
              <span className="flex-grow-1 border-top" />
            </div>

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
              to="/shop"
              className="d-inline-flex align-items-center gap-2 text-uppercase text-dark text-decoration-none border-bottom border-dark pb-2 fw-medium"
              style={{ fontSize: "0.78rem", letterSpacing: "0.18em" }}
            >
              <span>Shop Collection</span>
              <ArrowRight size={18} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}