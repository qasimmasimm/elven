import { Button } from "react-bootstrap";
import Wardrobe from "./wardrobe";
import { products } from "../../data/productsdata";

const items = products.filter((p) => p.image);

export default function Wardrobesection() {
  return (
    <Wardrobe
      items={items}
eyebrow="Best Sellers"
heading="Our Most Loved Styles"
      autoplay
    />
  );
}
