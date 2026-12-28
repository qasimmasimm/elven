import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
export default function About() {
  return (
    <section
      className="container-fluid px-3 px-md-5 py-4 py-lg-5 bg-white text-dark d-flex align-items-center"
      style={{ minHeight: "calc(100vh - 120px)" }}
    >
      <div className="row justify-content-center w-100 mx-0">
        <div className="col-12 col-xl-10">
          <div className="border-bottom pb-3 pb-lg-4 mb-4">
            <div className="row align-items-end g-3 g-lg-4">
              <div className="col-12 col-lg-7">
                <h1
                  className="text-uppercase fw-normal m-0"
                  style={{
                    fontSize: "clamp(1.75rem, 3.4vw, 2.85rem)",
                    letterSpacing: "0.1em",
                    lineHeight: 1.05,
                  }}
                >
                  Casual by Nature. Classy by Standard.
                </h1>
              </div>
              <div className="col-12 col-lg-5">
                <div className="border-start border-dark ps-3 ps-md-4">
                  <img
                    src="/images/elven-navbar.webp"
                    alt="Elven Mens Wear"
                    className="d-block mb-2"
                    style={{ width: "148px", height: "auto" }}
                  />
                  <p className="small text-secondary mb-0">
                    Accessible, refined menswear for Pakistan and worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-12 col-lg-7">
              <article
                className="d-flex flex-column gap-3 text-secondary"
                style={{ lineHeight: 1.7, fontSize: "0.95rem" }}
              >
                <p className="text-dark fw-normal mb-0">
                  Elven is a menswear label built around casual silhouettes with
                  clean, classy tailoring.
                </p>
                <p className="mb-0">
                  We design everyday staples, layering pieces, and structured
                  essentials that stay easy to wear from daytime errands to
                  evening plans.
                </p>
                <p className="mb-0">
                  Our motive is simple: keep dependable, elevated fashion within
                  reach for men across Pakistan and worldwide.
                </p>
              </article>
              <div className="d-flex flex-wrap align-items-center gap-4 gap-md-5 mt-4">
                <Link
                  to="/shop/all"
                  className="d-inline-flex align-items-center gap-2 text-uppercase text-dark text-decoration-none border-bottom border-dark pb-2 fw-medium"
                  style={{ fontSize: "0.78rem", letterSpacing: "0.18em" }}
                >
                  <span>Explore Collection</span>
                  <ArrowRight size={18} strokeWidth={1.6} />
                </Link>

                <Link
                  to="/contact"
                  className="d-inline-flex align-items-center gap-2 text-uppercase text-dark text-decoration-none border-bottom border-dark-subtle pb-2 fw-medium"
                  style={{ fontSize: "0.78rem", letterSpacing: "0.18em" }}
                >
                  <span>Get in Touch</span>
                  <ArrowRight size={18} strokeWidth={1.6} />
                </Link>
              </div>
            </div>
            <div className="col-12 col-lg-5">
              <div className="p-3 p-lg-4">
                <div className="border-bottom pb-2 pb-lg-3 mb-2 mb-lg-3">
                  <div className="text-uppercase fw-medium small mb-1">
                    Everyday Standard
                  </div>
                  <p className="small text-secondary mb-0">
                    Clean basics, balanced proportions, and zero visual noise.
                  </p>
                </div>
                <div className="border-bottom pb-2 pb-lg-3 mb-2 mb-lg-3">
                  <div className="text-uppercase fw-medium small mb-1">
                    Casual Yet Composed
                  </div>
                  <p className="small text-secondary mb-0">
                    Relaxed comfort paired with sharp finishes across every
                    category.
                  </p>
                </div>
                <div>
                  <div className="text-uppercase fw-medium small mb-1">
                    Pakistan and Worldwide
                  </div>
                  <p className="small text-secondary mb-0">
                    Consistent fits and honest pricing available locally and
                    abroad.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
