import { products } from "../../data/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  return <section className="container-xxl section-space">
    <div className="section-heading">
      <div>
        <p className="eyebrow">SHOP THE EDIT</p>
        <h2>New favourites</h2>
      </div>
    </div>
    <div className="row g-3">
      {products.map((product) => <div className="col-6 col-md-4 col-lg-3" key={product.id}>
        <ProductCard product={product} />
      </div>)}
    </div>
  </section>;
}
