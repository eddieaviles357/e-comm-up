import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  console.log("Product ID:", id); // Log the product ID to the console
  return <h1>Product Details: {id}</h1>;
}