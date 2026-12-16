import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <h1>Welcome to MyStore</h1>
      <p>Discover our latest products.</p>
      <Link to="/products" className="button">
        Shop Now
      </Link>
    </section>
  );
}