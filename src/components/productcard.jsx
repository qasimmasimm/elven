import { Link } from "react-router-dom";
import { normalproducts } from "../data/productsdatanormal";

export default function ProductCard() {
  const items = normalproducts.slice(0, 8);
  return (
    <div className="container-fluid" style={{ paddingInline: "5px" }}>
      <div
        className="row row-cols-2 row-cols-md-4"
        style={{ "--bs-gutter-x": "10px", "--bs-gutter-y": "16px" }}
      >
        {items.map((product) => {
          const hasDiscount = Number(product.discount) > 0;
          const discountedPrice = hasDiscount
            ? Math.round(
                product.price - (product.price * product.discount) / 100,
              )
            : product.price;

          return (
            <div
              key={product.id}
              className="col"
              style={{ paddingInline: "5px" }}
            >
              <Link
                to={`/product/${product.id}`}
                className="text-decoration-none text-dark d-block h-100"
              >
                <div className="card h-100 rounded-0 border-0 bg-transparent text-dark">
                  <div
                    className="w-100 overflow-hidden"
                    style={{
                      aspectRatio: "3 / 4.7",
                      backgroundColor: "#eef0f3",
                    }}
                  >
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-100 h-100 d-block"
                      style={{
                        objectFit: "cover",
                        objectPosition: "50% 8%",
                      }}
                      loading="lazy"
                    />
                  </div>

                  <div className="card-body px-0 pt-2 pb-1 bg-transparent ps-3">
                    <div
                      className="text-uppercase text-truncate fw-medium"
                      style={{ fontSize: "12px", letterSpacing: "0.04em" }}
                    >
                      {product.name}
                    </div>
                    <div
                      className="d-flex align-items-center gap-2 mt-1 fw-bold"
                      style={{ fontSize: "11px" }}
                    >
                      {hasDiscount && (
                        <span className="text-decoration-line-through text-dark">
                          PKR {product.price}
                        </span>
                      )}
                      <span className="text-dark">PKR {discountedPrice}</span>
                      {hasDiscount && (
                        <span className="text-dark">-{product.discount}%</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}