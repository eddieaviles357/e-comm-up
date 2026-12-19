import api from "./axios";

export async function getCategories(page = 1, limit = 10) {
  const { data } = await api.get("/categories", {
    params: { page, limit },
  });

  return {
    categories: data.data,
    pagination: data.pagination,
  };
}

export async function getProductsByCategories(
  categoryIds,
  page = 1,
  limit = 12
) {
  const { data } = await api.get(
    "/categories/products/filter",
    {
      params: {
        ids: categoryIds.join(","),
        page,
        limit,
      },
    }
  );

  return {
    products: data.categoryProducts.data,
    pagination: data.categoryProducts.pagination,
  };
}
