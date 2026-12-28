import { Link, useParams } from "react-router-dom";
import { categories, normalproducts } from "../data/productsdatanormal";
import ProductCard from "../components/productcard";

export default function Category() {
  const { cat } = useParams();
  const normalizedCat = (cat || "").toLowerCase();

  const filteredProducts =
    normalizedCat === "all"
      ? normalproducts
      : normalproducts.filter(
          (item) => item.category.toLowerCase() === normalizedCat,
        );

  return (
    <section className="container-fluid px-3 px-md-5 py-4 py-lg-5">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 border-bottom pb-3 mb-4">
        <div>
          <h1
            className="text-uppercase fw-normal m-0"
            style={{ fontSize: "1.5rem", letterSpacing: "0.1em" }}
          >
            {normalizedCat || "Collection"}
          </h1>
          <div className="small text-secondary mt-1">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"}
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link
            to="/shop/all"
            className={`btn btn-sm rounded-0 text-uppercase px-3 ${
              normalizedCat === "all" ? "btn-dark" : "btn-outline-dark"
            }`}
          >
            All
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              to={`/shop/${category}`}
              className={`btn btn-sm rounded-0 text-uppercase px-3 ${
                normalizedCat === category ? "btn-dark" : "btn-outline-dark"
              }`}
            >
              {category}
            </Link>
          ))}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <ProductCard products={filteredProducts} />
      ) : (
        <div className="py-5 text-center">
          <p className="text-secondary mb-3">
            No products found in &ldquo;{cat}&rdquo;.
          </p>
          <Link
            to="/shop/all"
            className="btn btn-dark rounded-0 text-uppercase px-4"
          >
            View All Products
          </Link>
        </div>
      )}
    </section>
  );
}