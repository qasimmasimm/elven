import ProductCard from "../productcard";

export default function Featured() {
  return (
    <section className="py-5 mx-2">
      <div className="d-flex align-items-center gap-3 px-2 mb-3">
        <span className="flex-grow-1 border-top" />
        <h2
          className="m-0 text-uppercase fw-normal"
          style={{ fontSize: "1.15rem", letterSpacing: "0.22em" }}
        >
          Featured Collection
        </h2>
        <span className="flex-grow-1 border-top" />
      </div>{" "}
      <ProductCard />
    </section>
  );
}
