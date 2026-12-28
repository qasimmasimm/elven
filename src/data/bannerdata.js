const files = ["/images/banner1.png", "/images/banner2.png"];

const bannerData = files.map((file, index) => ({
  id: index + 1,
  src: file,
  alt: `ELVEN banner ${index + 1}`,
}));

export default bannerData;
