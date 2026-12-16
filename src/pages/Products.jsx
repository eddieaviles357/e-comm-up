import { useEffect, useState } from "react";
import { getAllProducts } from "../api/products";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const data = await getAllProducts();
        if (active) {
          setProducts(data.products ?? data);
        }
      } catch {
        if (active) {
          setError("Failed to load products.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <section>
      <h1>Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <h2>{product.productName}</h2>
            <p>{product.productDescription}</p>
            <p>${Number(product.price).toFixed(2)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}