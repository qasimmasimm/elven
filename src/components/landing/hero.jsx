import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import bannerData from "../../data/bannerdata";

export default function Hero() {
  return (
    <>
      <section className="container-fluid bg-light overflow-hidden py-5">
        <div className="row justify-content-center">
          <motion.div
            className="col-12 col-lg-10 col-xl-8 px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <Swiper
              className="w-100"
              style={{
                height: 350,
                paddingBottom: 50,
                "--swiper-pagination-color": "#000",
              }}
              modules={[EffectCoverflow, Pagination]}
              effect="coverflow"
              grabCursor
              centeredSlides
              loop
              slidesPerView="auto"
              coverflowEffect={{
                rotate: 40,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
              }}
              pagination={{ clickable: true }}
            >
              {bannerData.map((image) => (
                <SwiperSlide key={image.id} style={{ width: 300 }}>
                  <img
                    className="w-100 h-100 object-fit-cover"
                    src={image.src}
                    alt={image.alt}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </section>
    </>
  );
}