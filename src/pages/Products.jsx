import { useSearchParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";

import useProducts from "../hooks/useProducts";
import useCategories from "../hooks/useCategories";

const PAGE_SIZE = 12;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedPage = Number(searchParams.get("page"));

  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const selectedCategories = [
    ...new Set(
      (searchParams.get("ids") || "")
        .split(",")
        .map(Number)
        .filter((id) => Number.isSafeInteger(id) && id > 0)
    ),
  ];

  const {
    categories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useCategories();

  const {
    products,
    pagination,
    loading,
    error,
  } = useProducts(page, PAGE_SIZE, selectedCategories);

  function updateFilters(categoryIds) {
    const params = new URLSearchParams(searchParams);

    if (categoryIds.length > 0) {
      params.set("ids", categoryIds.join(","));
    } else {
      params.delete("ids");
    }

    params.set("page", "1");

    setSearchParams(params);
  }

  function handleCategoryChange(categoryId) {
    const updatedCategories = selectedCategories.includes(
      categoryId
    )
      ? selectedCategories.filter((id) => id !== categoryId)
      : [...selectedCategories, categoryId];

    updateFilters(updatedCategories);
  }

  function handleClearFilters() {
    updateFilters([]);
  }

  function handlePageChange(newPage) {
    const params = new URLSearchParams(searchParams);

    params.set("page", String(newPage));

    setSearchParams(params);
  }

  return (
    <section className="products-page">
      <h1>Shop Products</h1>

      <div className="catalog-layout">
        <CategoryFilter
          categories={categories.filter(
            (item) => item.category.toLowerCase() !== "none"
          )}
          selectedCategories={selectedCategories}
          onCategoryChange={handleCategoryChange}
          onClear={handleClearFilters}
          loading={categoriesLoading}
          error={categoriesError}
        />

        <div className="catalog-content">
          {loading && <p>Loading products...</p>}

          {!loading && error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && (
            <>
              <p className="product-count">
                {pagination?.total ?? products.length} products
                found
              </p>

              {products.length === 0 ? (
                <p>No products found.</p>
              ) : (
                <div className="product-grid">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              )}

              <Pagination
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
