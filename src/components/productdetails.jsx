import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { normalproducts } from "../data/productsdatanormal";

const SIZES = ["S", "M", "L", "XL"];

export default function ProductDetail() {
  const { id } = useParams();
  const product = normalproducts.find((item) => String(item.id) === String(id));

  const [selectedSize, setSelectedSize] = useState("M");
  const [count, setCount] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setCount(1);
    setAdded(false);
  }, [id]);

  if (!product) {
    return (
      <section className="container py-5 text-center">
        <h2 className="text-uppercase fw-normal mb-3">Product Not Found</h2>
        <Link to="/shop" className="btn btn-dark rounded-0 text-uppercase px-4">
          Back to Shop
        </Link>
      </section>
    );
  }

  const images = product.images?.length ? product.images : [];
  const hasDiscount = Number(product.discount) > 0;
  const discountedPrice = hasDiscount
    ? Math.round(product.price - (product.price * product.discount) / 100)
    : product.price;
  const maxQty = Math.max(1, Number(product.stock) || 1);

  const handleAddToCart = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="container-fluid px-3 px-md-5 py-4 py-lg-5">
      <div className="mb-3 small text-uppercase text-secondary">
        <Link to="/" className="text-secondary text-decoration-none">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="text-secondary text-decoration-none">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-dark">{product.name}</span>
      </div>
      <div className="row g-4 g-lg-5">
        <div className="col-12 col-lg-7">
          <div className="row row-cols-2 g-2">
            {images.map((image, index) => (
              <div key={`${image}-${index}`} className="col">
                <div
                  className="w-100 overflow-hidden bg-light"
                  style={{ aspectRatio: "3 / 4" }}
                >
                  <img
                    src={image}
                    alt={`${product.name} - View ${index + 1}`}
                    className="w-100 h-100 d-block"
                    style={{ objectFit: "cover", objectPosition: "50% 8%" }}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="border-bottom pb-3 mb-4">
            <h1
              className="text-uppercase fw-normal mb-2"
              style={{ fontSize: "1.5rem", letterSpacing: "0.08em" }}
            >
              {product.name}
            </h1>
            <div className="d-flex align-items-center gap-2 fw-bold">
              {hasDiscount && (
                <span className="text-decoration-line-through text-secondary">
                  PKR {product.price}
                </span>
              )}
              <span className="text-dark">PKR {discountedPrice}</span>
              {hasDiscount && (
                <span className="badge bg-dark rounded-0 fw-normal">
                  -{product.discount}%
                </span>
              )}
            </div>
          </div>
          <div className="mb-4">
            <div
              className="text-uppercase small fw-medium mb-2"
              style={{ letterSpacing: "0.12em" }}
            >
              Size: {selectedSize}
            </div>
            <div className="d-flex gap-2">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`btn btn-sm rounded-0 px-3 py-2 ${
                    selectedSize === size ? "btn-dark" : "btn-outline-dark"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="d-flex align-items-stretch gap-2 mb-3">
            <div
              className="d-inline-flex align-items-center border border-dark"
              style={{ minWidth: "120px" }}
            >
              <button
                type="button"
                className="btn btn-sm border-0 rounded-0 px-3 h-100 text-dark"
                onClick={() => setCount((c) => Math.max(1, c - 1))}
                disabled={count <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span
                className="flex-grow-1 text-center small fw-medium user-select-none"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {count}
              </span>
              <button
                type="button"
                className="btn btn-sm border-0 rounded-0 px-3 h-100 text-dark"
                onClick={() => setCount((c) => Math.min(maxQty, c + 1))}
                disabled={count >= maxQty}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={Number(product.stock) === 0}
              className="btn btn-dark rounded-0 text-uppercase flex-grow-1 py-2"
              style={{ letterSpacing: "0.16em", fontSize: "0.8rem" }}
            >
              {Number(product.stock) === 0
                ? "Out of Stock"
                : added
                  ? "Added to Bag"
                  : "Add to Cart"}
            </button>
          </div>
          <div className="small text-secondary mb-4">
            {Number(product.stock) > 0
              ? `${product.stock} units available`
              : "Currently unavailable"}
          </div>
          <div className="border-top pt-3">
            <div
              className="text-uppercase text-secondary fw-medium mb-2"
              style={{ fontSize: "0.7rem", letterSpacing: "0.18em" }}
            >
              Description
            </div>
            <p className="text-secondary mb-0" style={{ lineHeight: 1.7 }}>
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
