import bannerData from "../../data/bannerdata";
import Carousel from "react-bootstrap/Carousel";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-light">
      <Carousel indicators controls interval={3000} pause="hover">
        {bannerData.map((banner) => (
          <Carousel.Item key={banner.id}>
            <Link to="/shop/all" className="d-block">
              <img
                src={banner.src}
                alt={banner.alt}
                className="d-block w-100"
                style={{
                  height: "clamp(300px, 52vw, 540px)",
                  objectFit: "cover",
                  objectPosition: "50% 20%",
                }}
              />
            </Link>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}
