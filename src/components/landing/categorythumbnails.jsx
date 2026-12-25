import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    title: "Bottom Wear",
    image: "/images/jack.jfif",
    link: "/shop/bottom-wear",
  },
  {
    id: 2,
    title: "Jackets & Outerwear",
    image: "/images/black-tee-front.png",
    link: "/shop/jackets",
  },
  {
    id: 3,
    title: "Shirts & Tops",
    image: "/images/jacket.png",
    link: "/shop/shirts",
  },
  {
    id: 4,
    title: "Accessories",
    image: "/images/shirt.png",
    link: "/shop/accessories",
  },
];

export default function CatThumbnail() {
  return (
    <section className="container-fluid px-3 px-lg-5 py-5">
      <div className="row g-4 align-items-start">
        {categories.map((category, index) => (
          <div
            className={`col-6 col-lg-3 ${
              index === 1 || index === 3 ? "mt-5" : ""
            }`}
            key={category.id}
          >
            <Link to={category.link} className="text-decoration-none text-dark">
              <div className="position-relative overflow-hidden bg-dark">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-100 d-block"
                  style={{
                    height: index === 1 || index === 3 ? "460px" : "390px",
                    objectFit: "cover",
                  }}
                />

                <div
                  className="position-absolute bottom-0 start-0 w-100 p-4 text-white"
                  style={{
                    background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                  }}
                >
                  <h4 className="mb-0 fw-semibold">{category.title}</h4>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
