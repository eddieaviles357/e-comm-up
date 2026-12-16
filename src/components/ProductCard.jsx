import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const {
    id,
    productName,
    productDescription,
    price,
    imageURL,
    stock,
  } = product;

  return (
    <article className="product-card">
      <Link to={`/products/${id}`}>
        <img
          src={imageURL || "/placeholder.svg"}
          alt={productName}
          className="product-image"
        />

        <h2>{productName}</h2>
      </Link>

      <p>{productDescription}</p>

      <p className="product-price">
        ${Number(price).toFixed(2)}
      </p>

      <p>{stock > 0 ? "In Stock" : "Out of Stock"}</p>

      <Link to={`/products/${id}`} className="button">
        View Product
      </Link>
    </article>
  );
}