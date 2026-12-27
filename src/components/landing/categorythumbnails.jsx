import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    title: "Bottom Wear",
    image: "/images/bottom-wear.webp",
    link: "/shop/trousers",
  },
  {
    id: 2,
    title: "Jackets & Outerwear",
    image: "/images/jackets-outerwear.webp",
    link: "/shop/jackets",
  },
  {
    id: 3,
    title: "Shirts & Tops",
    image: "/images/shirts-tops.webp",
    link: "/shop/quarter-zips",
  },
  {
    id: 4,
    title: "Accessories",
    image: "/images/accessories-cap.webp",
    link: "/shop/accessories",
  },
];

export default function CatThumbnail() {
  return (
    <section className="container-fluid px-3 px-lg-5 py-4 py-lg-5">
      <div className="row g-3 g-lg-4">
        {categories.map((category) => (
          <div className="col-6 col-lg-3" key={category.id}>
            <Link
              to={category.link}
              className="text-decoration-none text-dark d-block"
            >
              <div
                className="overflow-hidden"
                style={{ aspectRatio: "2 / 2.5", backgroundColor: "#F8F8F8" }}
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-100 h-100 object-fit-contain"
                  loading="lazy"
                />
              </div>
              <div className="d-flex justify-content-between align-items-center pt-3">
                <h6 className="mb-0 fw-semibold">{category.title}</h6>
                <ArrowRight
                  size={19}
                  strokeWidth={1.5}
                  className="flex-shrink-0 text-secondary"
                />
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
