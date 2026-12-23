const base = "https://cdn.21st.dev/assets/localized/";

const files = [
  "/images/black-tee-front.png",
  "/images/jacket.png",
  "/images/shirt.png",
  "/images/jack.jfif",
  "609299a751113424116d1812f636c090f49259456793d3947c96955f6bd8b152",
  "cc419b75c885493bf18607f38d1d704171fe78924a4eb535703cf70c038f3ef8",
  "a12bfa21097bab0e1c2498a16749eec73b490305c50cfe2b438512db3cac3176",
  "d65364ceb9e4fbec5c7d5c39ff4db4d8c6391e552826259b2516d940dbc35abe",
  "5f1cbd88e71e52a781ca8fbcc5202f7f01789e178ff21ed297542969f3db46c5",
  "281e6f2f9ccac0cbea9b7e88ed643681bbbc80b377f56b561f2641e48063b4ab",
  "10d12a79d39f872640b5a0409b6a334f1a85720cce83d7c25d18808db608e189",
];

const bannerData = files.map((file, index) => ({
  id: index + 1,
  // local paths start with "/", the rest are dummy CDN files
  src: file.startsWith("/") ? file : `${base}${file}.jpg`,
  alt: file.startsWith("/") ? `Product image ${index + 1}` : `Illustration ${index + 1} by AarzooAly`,
}));

export default bannerData;