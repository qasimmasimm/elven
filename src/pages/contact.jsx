export default function Contact() {
  return (
    <section
      className="container-fluid px-3 px-md-5 py-4 py-lg-5 bg-white text-dark d-flex align-items-center"
      style={{ minHeight: "calc(100vh - 120px)" }}
    >
      <div className="row justify-content-center w-100 mx-0">
        <div className="col-12 col-xl-10">
          {/* Top Editorial Header */}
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
                  Direct Client Care.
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
                    Sizing help, order updates, and international inquiries across
                    Pakistan and worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ul className="list-unstyled m-0 text-start">
            <li className="border-bottom py-3">
              <div className="text-uppercase small fw-medium mb-1">
                WhatsApp &amp; Phone
              </div>
              <div className="d-flex flex-column gap-1 small">
                <a
                  href="https://wa.me/923124362267"
                  target="_blank"
                  rel="noreferrer"
                  className="text-secondary text-decoration-none"
                >
                  +92 312 4362267
                </a>
                <a
                  href="https://wa.me/923234361717"
                  target="_blank"
                  rel="noreferrer"
                  className="text-secondary text-decoration-none"
                >
                  +92 323 4361717
                </a>
              </div>
            </li>

            <li className="border-bottom py-3">
              <div className="text-uppercase small fw-medium mb-1">
                Instagram
              </div>
              <div>
                <a
                  href="https://www.instagram.com/elven.menswear/"
                  target="_blank"
                  rel="noreferrer"
                  className="small text-secondary text-decoration-none"
                >
                  @elven.menswear
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}