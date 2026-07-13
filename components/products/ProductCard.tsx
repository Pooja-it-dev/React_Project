import { useNavigate } from "react-router-dom";
import type { Product } from "../../context/CartContext";
import { useCart } from "../../context/CartContext";
import "./ProductCard.css";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/checkout");
  };

  return <article className="product-card">
    <img src={product.image} alt={product.name} />
    <div className="product-card__content">
      <p className="product-card__label">NEW SEASON</p>
      <h3>{product.name}</h3>
      <strong>Rs.{product.price.toLocaleString("en-IN")}</strong>
      <div className="product-card__actions">
        <button type="button" onClick={() => addToCart(product)}>
          ADD TO CART
        </button>
        <button type="button" className="product-card__buy" onClick={handleBuyNow}>
          BUY NOW
        </button>
      </div>
    </div>
  </article>;
}
