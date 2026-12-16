import api from "./axios";

export async function getAllProducts(page = 1, limit = 12) {
  const response = await api.get("/products", {
    params: { page, limit },
  });

  return {
    products: response.data.data,
    pagination: response.data.pagination,
  };
}

export async function getProductById(id) {
  const response = await api.get(`/products/${id}`);

  return response.data.product;
}