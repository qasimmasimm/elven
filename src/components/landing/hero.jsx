import bannerData from "../../data/bannerdata";
import Carousel from "react-bootstrap/Carousel";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className=" overflow-hidden vh-70">
      <Carousel indicators={true} controls={true} interval={3000}>
        {bannerData.map((banner) => (
          <Carousel.Item key={banner.id}>
            <Link to="/shop">
              <img
                src={banner.src}
                alt={banner.alt}
                className="d-block w-100"
                style={{
                  height: "440px",
                  objectFit: "cover",
                }}
              />
            </Link>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}